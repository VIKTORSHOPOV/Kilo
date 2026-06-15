document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initCursorGlow();
    initStickyNav();
    initTopicCards();
    initPrincipleTabs();
    initCounterAnimation();
    initTrackingExperiment();
    initReactionTest();
    initFittsTest();
    initScrollAnimations();
    initThemeToggle();
    initSmoothScroll();
    initMagneticButtons();
});

function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.pulseSpeed = Math.random() * 0.02 + 0.01;
            this.pulseOffset = Math.random() * Math.PI * 2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity = Math.sin(Date.now() * this.pulseSpeed + this.pulseOffset) * 0.3 + 0.4;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = '#6366f1';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        ctx.strokeStyle = 'rgba(99, 102, 241, 0.08)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
    }

    animateGlow();
}

function initStickyNav() {
    const nav = document.querySelector('.sticky-nav');
    const links = document.querySelectorAll('.sticky-nav a');
    const sections = document.querySelectorAll('section[id]');
    const progressBar = document.getElementById('navProgressBar');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollY / docHeight) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }

        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

function initTopicCards() {
    const cards = document.querySelectorAll('.topic-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const wasExpanded = card.classList.contains('expanded');
            cards.forEach(c => c.classList.remove('expanded'));
            if (!wasExpanded) {
                card.classList.add('expanded');
            }
        });

        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('expanded')) {
                card.style.transform = 'translateY(0)';
            }
        });
    });
}

function initPrincipleTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.principle-panel');

    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-principle');

            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.style.animation = 'none';
                setTimeout(() => b.style.animation = '', 10);
            });
            panels.forEach(p => p.classList.remove('active'));

            btn.style.animation = `fadeInUp 0.3s ease ${index * 0.05}s`;
            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
}

function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-count');
                const increment = target / speed;

                const updateCount = () => {
                    const count = +counter.innerText;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCount, 30);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function initTrackingExperiment() {
    const area = document.getElementById('trackingArea');
    const point = document.getElementById('trackingPoint');
    const point2 = document.getElementById('trackingPoint2');
    const typeSpan = document.getElementById('inputType');
    const countSpan = document.getElementById('positionCount');
    const smoothnessSpan = document.getElementById('smoothness');
    let count = 0;
    let positions = [];

    area.addEventListener('mousemove', (e) => {
        const rect = area.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        movePoint(x, y, 'Mouse');
    });

    area.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const rect = area.getBoundingClientRect();
        const touch = e.touches[0];
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        movePoint(x, y, 'Touch');
    }, { passive: false });

    function movePoint(x, y, type) {
        point.style.display = 'block';
        point.style.left = x + 'px';
        point.style.top = y + 'px';

        if (positions.length > 5) {
            points.shift();
        }
        positions.push({ x, y, time: Date.now() });

        if (positions.length > 1) {
            let totalDist = 0;
            for (let i = 1; i < positions.length; i++) {
                const dx = positions[i].x - positions[i-1].x;
                const dy = positions[i].y - positions[i-1].y;
                totalDist += Math.sqrt(dx*dx + dy*dy);
            }
            smoothnessSpan.textContent = Math.min(100, Math.round(100 - totalDist)) + '%';
        }

        typeSpan.textContent = type;
        count++;
        countSpan.textContent = count;
    }
}

function initReactionTest() {
    const box = document.getElementById('reactionBox');
    const text = document.getElementById('reactionText');
    const timeSpan = document.getElementById('reactionTime');
    const bestSpan = document.getElementById('bestTime');
    const avgSpan = document.getElementById('avgTime');
    let startTime = null;
    let timeout = null;
    let times = [];
    let best = Infinity;
    let running = false;

    box.addEventListener('click', () => {
        if (!running) {
            startWaiting();
        } else {
            finishTest(performance.now() - startTime);
        }
    });

    function startWaiting() {
        running = true;
        box.classList.remove('active');
        text.textContent = '⏳ Wait for green...';
        
        const delay = 1500 + Math.random() * 3000;
        timeout = setTimeout(() => {
            box.classList.add('active');
            text.textContent = '⚡ CLICK NOW!';
            startTime = performance.now();
            
            setTimeout(() => {
                if (running) {
                    finishTest(2000);
                    text.textContent = '⏰ Too slow!';
                }
            }, 1500);
        }, delay);
    }

    function finishTest(time) {
        clearTimeout(timeout);
        
        if (time < 2000) {
            times.push(time);
            if (time < best) {
                best = time;
                bestSpan.textContent = Math.round(best);
                bestSpan.style.color = 'var(--success)';
            }
            timeSpan.textContent = Math.round(time);
            avgSpan.textContent = Math.round(times.reduce((a, b) => a + b) / times.length);
            text.textContent = '✅ Great!';
        }
        
        running = false;
        box.classList.remove('active');
        setTimeout(() => {
            text.textContent = '🔄 Try again';
        }, 1500);
    }
}

function initFittsTest() {
    const area = document.getElementById('fittsArea');
    const target = document.getElementById('fittsTarget');
    const clicksSpan = document.getElementById('fittsClicks');
    const totalSpan = document.getElementById('fittsTotal');
    const avgSpan = document.getElementById('fittsAvg');
    let clicks = 0;
    let startTime = null;
    let totalTime = 0;
    let lastPos = null;

    target.addEventListener('click', () => {
        const now = performance.now();
        
        if (lastPos) {
            const dx = target.offsetLeft - lastPos.x;
            const dy = target.offsetTop - lastPos.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            drawTrail(lastPos.x, lastPos.y, target.offsetLeft, target.offsetTop, dist);
        }

        if (startTime) {
            totalTime += now - startTime;
            totalSpan.textContent = (totalTime / 1000).toFixed(2);
            const avg = (totalTime / 1000) / clicks;
            avgSpan.textContent = avg.toFixed(2);
        }

        startTime = now;
        lastPos = { x: target.offsetLeft, y: target.offsetTop, w: target.offsetWidth, h: target.offsetHeight };
        clicks++;
        clicksSpan.textContent = clicks;
        moveTarget();
    });

    function moveTarget() {
        const maxX = area.clientWidth - 120;
        const maxY = area.clientHeight - 50;
        const x = 10 + Math.random() * Math.max(10, maxX - 10);
        const y = 10 + Math.random() * Math.max(10, maxY - 10);
        const size = 70 + Math.floor(Math.random() * 60);
        
        target.style.left = x + 'px';
        target.style.top = y + 'px';
        target.style.width = size + 'px';
        target.style.height = size + 'px';
        target.textContent = size < 100 ? 'Tiny!' : size < 130 ? 'Small' : 'Big';
    }

    function drawTrail(x1, y1, x2, y2, dist) {
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: absolute;
            left: ${x1 + 30}px;
            top: ${y1 + 15}px;
            width: ${Math.abs(x2 - x1)}px;
            height: 2px;
            background: linear-gradient(90deg, rgba(99,102,241,0.5), rgba(139,92,246,0.3));
            transform-origin: left center;
            transform: rotate(${Math.atan2(y2-y1, x2-x1)}rad);
            pointer-events: none;
            z-index: 1;
            animation: trailFade 1s ease-out forwards;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes trailFade {
                0% { opacity: 1; }
                100% { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        area.appendChild(trail);
        setTimeout(() => trail.remove(), 1000);
    }

    moveTarget();
}

function resetFitts() {
    document.getElementById('fittsClicks').textContent = '0';
    document.getElementById('fittsTotal').textContent = '0.0';
    document.getElementById('fittsAvg').textContent = '0.0';
    document.getElementById('fittsTarget').style.left = '50%';
    document.getElementById('fittsTarget').style.top = '50%';
    document.getElementById('fittsTarget').style.transform = 'translate(-50%, -50%)';
}

function simulateProgress() {
    const fill = document.querySelector('.progress-fill');
    const text = document.querySelector('.progress-text');
    if (!fill || !text) return;
    
    fill.style.width = '0%';
    let w = 0;
    const btn = document.querySelector('.demo-btn');
    btn.disabled = true;
    btn.style.opacity = '0.6';
    
    const interval = setInterval(() => {
        w += Math.random() * 15 + 5;
        if (w >= 100) {
            w = 100;
            clearInterval(interval);
            btn.disabled = false;
            btn.style.opacity = '1';
            text.textContent = '✓ Done!';
        }
        fill.style.width = w + '%';
        text.textContent = Math.round(w) + '%';
    }, 200);
}

function demoUndo() {
    const msg = document.getElementById('undo-message');
    if (!msg) return;
    
    msg.textContent = '✓ Action performed';
    msg.style.color = 'var(--success)';
    msg.style.fontWeight = '600';
    msg.style.animation = 'fadeInUp 0.3s ease';
    
    setTimeout(() => {
        msg.textContent = '↩ Action undone!';
        msg.style.color = 'var(--text-muted)';
    }, 1500);
    setTimeout(() => {
        msg.textContent = '';
    }, 2500);
}

function demoDelete() {
    const box = document.getElementById('delete-confirm');
    if (!box) return;
    
    if (box.style.display === 'block') {
        box.style.display = 'none';
        box.textContent = '';
    } else {
        box.style.display = 'block';
        box.textContent = '⚠️ This action cannot be undone. Are you sure?';
        box.className = 'confirm-box confirm-visible';
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll(
        '.reveal'
    ).forEach(el => {
        observer.observe(el);
    });
}

function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        setTimeout(() => {
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        }, 100);
    });

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic, .demo-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width/2;
            const y = e.clientY - rect.top - rect.height/2;
            
            this.style.transform = `translate(${x*0.2}px, ${y*0.2}px)`;
            
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
}

function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title .highlight');
    if (!heroTitle) return;
    
    const originalText = heroTitle.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let iterations = 0;
    
    const interval = setInterval(() => {
        heroTitle.textContent = originalText
            .split('')
            .map((char, index) => {
                if (index < iterations) return originalText[index];
                if (char === ' ') return ' ';
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
        
        iterations += 1/3;
        
        if (iterations >= originalText.length) {
            clearInterval(interval);
            heroTitle.textContent = originalText;
        }
    }, 30);
}

setTimeout(initTypingEffect, 500);
