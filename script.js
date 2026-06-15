(function () {
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    // --- Theme Toggle ---
    const themeToggle = $('#themeToggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('hmi-theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const isDark = body.getAttribute('data-theme') === 'dark';
        body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        localStorage.setItem('hmi-theme', isDark ? 'light' : 'dark');
    });

    // --- Hamburger Menu ---
    const hamburger = $('#hamburger');
    const navList = $('#navList');
    hamburger.addEventListener('click', () => {
        navList.classList.toggle('open');
        hamburger.classList.toggle('active');
    });

    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('open');
            hamburger.classList.remove('active');
        });
    });

    // --- Sticky Nav Scroll Spy ---
    const sections = $$('main section[id]');
    const navLinks = $$('.sticky-nav a');
    function updateActiveLink() {
        let current = '';
        sections.forEach(s => {
            const top = s.offsetTop - 100;
            if (window.scrollY >= top) current = s.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
        });
    }
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // --- Topic Cards Accordion ---
    const topicCards = $$('.topic-card');
    topicCards.forEach(card => {
        card.addEventListener('click', () => {
            const wasExpanded = card.classList.contains('expanded');
            topicCards.forEach(c => c.classList.remove('expanded'));
            if (!wasExpanded) card.classList.add('expanded');
        });
    });

    // --- Design Principle Tabs ---
    const tabBtns = $$('.tab-btn');
    const panels = $$('.principle-panel');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.principle;
            tabBtns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const panel = $(`#${target}`);
            if (panel) panel.classList.add('active');
        });
    });

    // --- Progress Bar Demo ---
    window.simulateProgress = function () {
        const fill = $('#progressFill');
        const text = $('#progressText');
        let val = 0;
        clearInterval(window._progressInterval);
        fill.style.width = '0%';
        text.textContent = '0%';
        window._progressInterval = setInterval(() => {
            val += 5;
            if (val > 100) {
                clearInterval(window._progressInterval);
                text.textContent = '✓';
                return;
            }
            fill.style.width = val + '%';
            text.textContent = val + '%';
        }, 120);
    };

    // --- Undo / Delete Demos ---
    window.demoAction = function () {
        const msg = $('#undo-message');
        msg.textContent = 'Action performed';
        msg.style.color = 'var(--info)';
        msg.style.display = 'inline';
        setTimeout(() => { msg.style.display = 'none'; }, 2000);
    };

    window.demoUndo = function () {
        const msg = $('#undo-message');
        msg.textContent = 'Action undone!';
        msg.style.color = 'var(--success)';
        msg.style.display = 'inline';
        setTimeout(() => { msg.style.display = 'none'; }, 2500);
    };

    window.demoDelete = function () {
        const box = $('#delete-confirm');
        box.style.display = 'block';
        box.innerHTML = '<strong>⚠️ Warning:</strong> This action cannot be undone. Are you sure? <button class="demo-btn small" onclick="dismissDelete()" style="margin-left:8px">Cancel</button>';
    };

    window.dismissDelete = function () {
        const box = $('#delete-confirm');
        box.style.display = 'none';
        box.innerHTML = '';
    };

    // --- Mouse/Touch Tracking ---
    const trackingArea = $('#trackingArea');
    const trackingPoint = $('#trackingPoint');
    const inputTypeEl = $('#inputType');
    const positionCountEl = $('#positionCount');
    let posCount = 0;

    function updateTracking(e, type) {
        const rect = trackingArea.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        trackingPoint.style.left = x + 'px';
        trackingPoint.style.top = y + 'px';
        trackingPoint.style.display = 'block';
        inputTypeEl.textContent = type;
        posCount++;
        positionCountEl.textContent = posCount;
    }

    trackingArea.addEventListener('mousemove', (e) => updateTracking(e, 'Mouse'));
    trackingArea.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const t = e.touches[0];
        updateTracking(t, 'Touch');
    }, { passive: false });

    // --- Reaction Time Test ---
    const reactionBox = $('#reactionBox');
    const reactionText = $('#reactionText');
    const reactionTimeEl = $('#reactionTime');
    const avgTimeEl = $('#avgTime');
    const bestTimeEl = $('#bestTime');
    let reactionState = 'idle';
    let reactionStart = 0;
    let timeoutId = null;
    let reactionTimes = JSON.parse(localStorage.getItem('hmi-reaction') || '[]');
    let bestTime = Infinity;

    function updateReactionUI() {
        avgTimeEl.textContent = reactionTimes.length
            ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
            : '-';
        bestTimeEl.textContent = bestTime === Infinity ? '-' : bestTime;
    }
    updateReactionUI();

    reactionBox.addEventListener('click', () => {
        if (reactionState === 'idle' || reactionState === 'done') {
            reactionState = 'waiting';
            reactionBox.classList.remove('active');
            reactionText.textContent = 'Wait for green...';
            const delay = 1500 + Math.random() * 3000;
            timeoutId = setTimeout(() => {
                reactionState = 'ready';
                reactionStart = performance.now();
                reactionBox.classList.add('active');
                reactionText.textContent = 'CLICK NOW!';
            }, delay);
        } else if (reactionState === 'waiting') {
            clearTimeout(timeoutId);
            reactionState = 'idle';
            reactionBox.classList.remove('active');
            reactionText.textContent = 'Too early! Click to try again.';
            reactionTimeEl.textContent = '-';
        } else if (reactionState === 'ready') {
            const rt = Math.round(performance.now() - reactionStart);
            reactionTimes.push(rt);
            if (rt < bestTime) bestTime = rt;
            localStorage.setItem('hmi-reaction', JSON.stringify(reactionTimes));
            reactionTimeEl.textContent = rt;
            updateReactionUI();
            reactionState = 'done';
            reactionBox.classList.remove('active');
            reactionText.textContent = 'Click to retry';
        }
    });

    // --- Fitts' Law Test ---
    const fittsArea = $('#fittsArea');
    const fittsTarget = $('#fittsTarget');
    const fittsClicksEl = $('#fittsClicks');
    const fittsTotalEl = $('#fittsTotal');
    let fittsClicks = 0;
    let fittsStart = 0;
    let fittsTotalTime = 0;
    const fittsHistory = JSON.parse(localStorage.getItem('hmi-fitts') || '[]');

    function randomizeFittsTarget() {
        const rect = fittsArea.getBoundingClientRect();
        const maxW = rect.width - fittsTarget.offsetWidth - 10;
        const maxH = rect.height - fittsTarget.offsetHeight - 10;
        const sizes = [50, 60, 70, 80, 100];
        const size = sizes[Math.floor(Math.random() * sizes.length)];
        fittsTarget.style.width = size + 'px';
        fittsTarget.style.height = size + 'px';
        fittsTarget.style.left = (5 + Math.random() * Math.max(0, maxW)) + 'px';
        fittsTarget.style.top = (5 + Math.random() * Math.max(0, maxH)) + 'px';
    }

    fittsTarget.addEventListener('click', () => {
        if (fittsStart === 0) fittsStart = performance.now();
        fittsClicks++;
        fittsTotalTime += (performance.now() - fittsStart) / 1000;
        fittsStart = performance.now();
        fittsClicksEl.textContent = fittsClicks;
        fittsTotalEl.textContent = fittsTotalTime.toFixed(1);
        fittsHistory.push({
            clicks: fittsClicks,
            time: fittsTotalTime.toFixed(1),
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('hmi-fitts', JSON.stringify(fittsHistory.slice(-50)));
        randomizeFittsTarget();
        updateChart();
    });

    window.resetFitts = function () {
        fittsClicks = 0;
        fittsTotalTime = 0;
        fittsStart = 0;
        fittsClicksEl.textContent = '0';
        fittsTotalEl.textContent = '0.0';
        fittsTarget.style.left = '50%';
        fittsTarget.style.top = '50%';
        fittsTarget.style.width = 'auto';
        fittsTarget.style.height = 'auto';
        localStorage.removeItem('hmi-fitts');
        updateChart();
    };

    // --- Chart ---
    function updateChart() {
        const data = JSON.parse(localStorage.getItem('hmi-fitts') || '[]');
        const line = $('#chartLine');
        const wrapper = $('#chartWrapper');
        const placeholder = $('#chartPlaceholder');

        if (!data.length) {
            line.setAttribute('points', '');
            placeholder.style.display = 'block';
            return;
        }
        placeholder.style.display = 'none';

        const width = 300;
        const height = 140;
        const padX = 30;
        const padY = 20;
        const innerW = width - padX * 2;
        const innerH = height - padY * 2;

        const maxTime = Math.max(...data.map(d => parseFloat(d.time))) || 1;
        const maxClicks = Math.max(...data.map(d => d.clicks), 1);

        const points = data.map((d, i) => {
            const x = padX + (d.clicks / maxClicks) * innerW;
            const y = (height - padY) - (d.time / maxTime) * innerH;
            return `${x},${y}`;
        }).join(' ');

        line.setAttribute('points', points);
    }

    window.resetChart = function () {
        localStorage.removeItem('hmi-fitts');
        updateChart();
    };

    // --- Cognitive Load Test ---
    const cogGrid = $('#cogGrid');
    const cogLevelEl = $('#cogLevel');
    const cogScoreEl = $('#cogScore');
    const cogStartBtn = $('#cogStartBtn');
    let cogLevel = 1;
    let cogScore = 0;
    let cogSequence = [];
    let cogIndex = 0;
    let cogHighlighting = false;
    let cogLocked = false;
    const cogScores = JSON.parse(localStorage.getItem('hmi-cog') || '[]');

    function buildGrid(size) {
        cogGrid.style.gridTemplateColumns = `repeat(${Math.ceil(Math.sqrt(size))}, 1fr)`;
        cogGrid.innerHTML = '';
        for (let i = 0; i < size; i++) {
            const cell = document.createElement('div');
            cell.className = 'cog-cell';
            cell.dataset.index = i;
            cell.addEventListener('click', () => onCogCellClick(i, cell));
            cogGrid.appendChild(cell);
        }
    }

    function startCogRound() {
        if (cogLocked) return;
        cogLocked = true;
        cogIndex = 0;
        cogSequence = [];
        const size = Math.min(cogLevel + 2, 9);
        buildGrid(size);
        const indices = Array.from({ length: size }, (_, i) => i);
        const seqLen = Math.min(cogLevel + 1, 6);
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        cogSequence = indices.slice(0, seqLen);
        cogStartBtn.disabled = true;
        cogStartBtn.textContent = 'Watch...';

        let i = 0;
        const interval = setInterval(() => {
            clearCells();
            if (i < cogSequence.length) {
                const cell = cogGrid.children[cogSequence[i]];
                if (cell) cell.classList.add('highlight');
                i++;
            } else {
                clearInterval(interval);
                cogStartBtn.textContent = 'Your turn';
                cogStartBtn.disabled = false;
                cogLocked = false;
            }
        }, 700);
    }

    function clearCells() {
        Array.from(cogGrid.children).forEach(c => {
            c.classList.remove('highlight', 'reveal', 'user-choice', 'wrong');
        });
    }

    function onCogCellClick(idx, cell) {
        if (cogLocked) return;
        if (cogIndex >= cogSequence.length) return;
        const expected = cogSequence[cogIndex];
        if (idx === expected) {
            cell.classList.add('user-choice');
            cogIndex++;
            if (cogIndex >= cogSequence.length) {
                cogScore += cogLevel * 10;
                cogScoreEl.textContent = cogScore;
                cogStartBtn.textContent = 'Next Level';
                cogStartBtn.disabled = true;
                cogScores.push({ level: cogLevel, score: cogScore, time: new Date().toLocaleTimeString() });
                localStorage.setItem('hmi-cog', JSON.stringify(cogScores.slice(-20)));
            }
        } else {
            cell.classList.add('wrong');
            cogLocked = true;
            cogStartBtn.textContent = 'Wrong! Click to Restart';
            cogStartBtn.disabled = false;
            cogStartBtn.onclick = () => {
                cogLevel = 1;
                cogScore = 0;
                cogLevelEl.textContent = cogLevel;
                cogScoreEl.textContent = cogScore;
                cogStartBtn.onclick = null;
                cogStartBtn.textContent = 'Start Game';
                startCogRound();
            };
        }
    }

    cogStartBtn.addEventListener('click', () => {
        if (cogStartBtn.textContent === 'Next Level') {
            cogLevel++;
            cogLevelEl.textContent = cogLevel;
            cogStartBtn.textContent = 'Start Game';
            startCogRound();
        } else if (cogStartBtn.textContent.includes('Wrong')) {
            return;
        } else {
            startCogRound();
        }
    });

    buildGrid(4);

    // --- Color Blindness Simulation Helpers ---
    let colorBlindMode = 0;
    window.cycleColorBlindness = function () {
        colorBlindMode = (colorBlindMode + 1) % 4;
        const panels = $$('.cbsim-panel');
        const normalColor = '#2563eb';
        const redReduced = '#8b5a5a';
        const greenReduced = '#5a7d8b';
        const blueYellow = '#5a8b5a';

        let c1, c2, c3;
        if (colorBlindMode === 1) {
            c1 = normalColor; c2 = redReduced; c3 = greenReduced;
        } else if (colorBlindMode === 2) {
            c1 = redReduced; c2 = normalColor; c3 = greenReduced;
        } else if (colorBlindMode === 3) {
            c1 = blueYellow; c2 = normalColor; c3 = redReduced;
        } else {
            c1 = normalColor; c2 = normalColor; c3 = normalColor;
        }

        panels[0].querySelector('.cbsim-swatch').style.background = c1;
        panels[1].querySelector('.cbsim-swatch').style.background = c2;
        panels[2].querySelector('.cbsim-swatch').style.background = c3;
        panels[3].querySelector('.cbsim-swatch').style.background = c1;
    };

    // --- FAQ Accordion ---
    const faqItems = $$('.faq-item');
    faqItems.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const wasOpen = item.classList.contains('open');
            faqItems.forEach(i => i.classList.remove('open'));
            if (!wasOpen) item.classList.add('open');
        });
    });

    // --- Scroll Reveal ---
    const revealEls = $$('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealEls.forEach(el => observer.observe(el));

    // --- History Table ---
    function renderHistory() {
        const body = $('#historyBody');
        const allHistory = [];
        const reaction = JSON.parse(localStorage.getItem('hmi-reaction') || '[]');
        reaction.forEach((t, i) => {
            allHistory.push({ experiment: 'Reaction Time', date: new Date().toLocaleDateString(), detail: `${t} ms`, idx: i });
        });
        const fitts = JSON.parse(localStorage.getItem('hmi-fitts') || '[]');
        fitts.forEach((d, i) => {
            allHistory.push({ experiment: 'Fitts\' Law', date: new Date().toLocaleDateString(), detail: `Click ${d.clicks}, ${d.time}s`, idx: reaction.length + i });
        });
        const cog = JSON.parse(localStorage.getItem('hmi-cog') || '[]');
        cog.forEach((d, i) => {
            allHistory.push({ experiment: 'Cognitive Load', date: new Date().toLocaleDateString(), detail: `Lvl ${d.level}`, idx: reaction.length + fitts.length + i });
        });

        if (!allHistory.length) {
            body.innerHTML = '<tr><td colspan="4" class="no-data">No experiments recorded yet.</td></tr>';
            return;
        }
        body.innerHTML = allHistory.slice(-15).reverse().map(h => `
            <tr>
                <td>${h.experiment}</td>
                <td>${h.date}</td>
                <td><strong>${h.detail}</strong></td>
                <td>Entry #${h.idx + 1}</td>
            </tr>
        `).join('');
    }
    renderHistory();
})();
