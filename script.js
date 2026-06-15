document.addEventListener('DOMContentLoaded', () => {
    initStickyNav();
    initTopicCards();
    initPrincipleTabs();
    initTrackingExperiment();
    initReactionTest();
    initFittsTest();
    initScrollAnimations();
});

function initStickyNav() {
    const nav = document.querySelector('.sticky-nav');
    const links = document.querySelectorAll('.sticky-nav a');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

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
    });
}

function initPrincipleTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.principle-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-principle');

            tabBtns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
}

function initTrackingExperiment() {
    const area = document.getElementById('trackingArea');
    const point = document.getElementById('trackingPoint');
    const typeSpan = document.getElementById('inputType');
    const countSpan = document.getElementById('positionCount');
    let count = 0;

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
        typeSpan.textContent = type;
        count++;
        countSpan.textContent = count;
    }
}

function initReactionTest() {
    const box = document.getElementById('reactionBox');
    const text = document.getElementById('reactionText');
    const timeSpan = document.getElementById('reactionTime');
    const avgSpan = document.getElementById('avgTime');
    let startTime = null;
    let timeout = null;
    let times = [];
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
        text.textContent = 'Wait for green...';
        const delay = 1500 + Math.random() * 3000;
        timeout = setTimeout(() => {
            box.classList.add('active');
            text.textContent = 'CLICK NOW!';
            startTime = performance.now();
        }, delay);
    }

    function finishTest(time) {
        clearTimeout(timeout);
        times.push(time);
        timeSpan.textContent = Math.round(time);
        avgSpan.textContent = Math.round(times.reduce((a, b) => a + b) / times.length);
        running = false;
        box.classList.remove('active');
        text.textContent = 'Click to try again';
    }
}

function initFittsTest() {
    const area = document.getElementById('fittsArea');
    const target = document.getElementById('fittsTarget');
    const clicksSpan = document.getElementById('fittsClicks');
    const totalSpan = document.getElementById('fittsTotal');
    let clicks = 0;
    let startTime = null;
    let totalTime = 0;

    function moveTarget() {
        const maxX = area.clientWidth - 80;
        const maxY = area.clientHeight - 40;
        const x = 20 + Math.random() * Math.max(0, maxX - 20);
        const y = 10 + Math.random() * Math.max(0, maxY - 10);
        const size = 70 + Math.random() * 40;
        target.style.left = x + 'px';
        target.style.top = y + 'px';
        target.style.width = size + 'px';
        target.style.height = size + 'px';
    }

    target.addEventListener('click', () => {
        clicks++;
        const now = performance.now();

        if (startTime) {
            totalTime += now - startTime;
            totalSpan.textContent = (totalTime / 1000).toFixed(2);
        }

        startTime = now;
        clicksSpan.textContent = clicks;
        moveTarget();
    });
}

function resetFitts() {
    document.getElementById('fittsClicks').textContent = '0';
    document.getElementById('fittsTotal').textContent = '0.0';
    document.getElementById('fittsTarget').style.left = '50%';
    document.getElementById('fittsTarget').style.top = '50%';
    document.getElementById('fittsTarget').style.transform = 'translate(-50%, -50%)';
}

function simulateProgress() {
    const fill = document.querySelector('.progress-fill');
    const text = document.querySelector('.progress-text');
    fill.style.width = '0%';
    let w = 0;
    const interval = setInterval(() => {
        w += Math.random() * 15 + 5;
        if (w >= 100) {
            w = 100;
            clearInterval(interval);
        }
        fill.style.width = w + '%';
        text.textContent = Math.round(w) + '%';
    }, 300);
}

function demoUndo() {
    const msg = document.getElementById('undo-message');
    msg.textContent = '✓ Action performed';
    msg.style.color = '#10b981';
    setTimeout(() => {
        msg.textContent = '↩ Action undone!';
        msg.style.color = '#6b7280';
    }, 1500);
}

function demoDelete() {
    const box = document.getElementById('delete-confirm');
    if (box.style.display === 'block') {
        box.style.display = 'none';
        box.textContent = '';
        box.className = 'confirm-box';
    } else {
        box.style.display = 'block';
        box.textContent = '⚠️ This action cannot be undone. Are you sure?';
        box.className = 'confirm-box confirm-visible';
    }
}

function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(
        '.info-card, .topic-card, .experiment-card, .resource-card, .principle-panel'
    ).forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}
