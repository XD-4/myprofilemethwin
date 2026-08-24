// ==========================================
// 1. CYBER PARTICLES BACKGROUND (IoT MESH)
// ==========================================
const initCyberCanvas = () => {
    const canvas = document.getElementById('cyberCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const numParticles = Math.min(Math.floor(width / 18), 70);

    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            size: Math.random() * 2 + 1,
            color: Math.random() > 0.4 ? '#00f3ff' : '#ff0055'
        });
    }

    let mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    const animate = () => {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Connect nearby nodes
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    ctx.strokeStyle = `rgba(0, 243, 255, ${0.2 * (1 - dist / 130)})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }

            // Mouse proximity connection
            if (mouse.x !== null) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    ctx.strokeStyle = `rgba(255, 0, 85, ${0.4 * (1 - dist / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    };
    animate();
};

// ==========================================
// 2. DYNAMIC LOOPING TYPEWRITER
// ==========================================
const initTypewriter = () => {
    const el = document.getElementById('typewriter');
    if (!el) return;

    const phrases = [
        "Game Developer & Mechanics Builder",
        "IoT & Embedded System Innovator",
        "C++ / C# / Arduino Enthusiast",
        "World Robot Olympiad 2025 Medalist",
        "National Software Contest 2026 Leader"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            el.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            el.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = 1800; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }

        setTimeout(type, speed);
    };

    type();
};

// ==========================================
// 3. INTERACTIVE CYBER CLI TERMINAL
// ==========================================
const initTerminal = () => {
    const cliOutput = document.getElementById('cliOutput');
    const cliInput = document.getElementById('cliInput');
    const cliSubmitBtn = document.getElementById('cliSubmitBtn');
    const chips = document.querySelectorAll('.chip');

    if (!cliOutput || !cliInput) return;

    const commands = {
        help: `Available commands:
  - <span class="highlight-cyan">about</span>: ดูข้อมูลส่วนตัว
  - <span class="highlight-cyan">skills</span>: ดูทักษะการเขียนโปรแกรม &amp; IoT
  - <span class="highlight-cyan">games</span>: ลิงก์เล่นเกมบน Itch.io
  - <span class="highlight-cyan">awards</span>: บันทึกรางวัล &amp; การแข่งขัน
  - <span class="highlight-cyan">contact</span>: ช่องทางการติดต่อ
  - <span class="highlight-cyan">clear</span>: ล้างหน้าจอ Terminal`,
        about: `[PROFILE DATA]
  - Name: เมธาวินทร์ ไตรทิพย์ (เอ็กซ์)
  - Age: 16 ปี | Born: 09 ก.พ. 2553
  - School: รร.ชิโนรสวิทยาลัย (ม.ปลาย)
  - Focus: Game Development &amp; Embedded IoT Systems`,
        skills: `[TECH ARSENAL]
  - Programming: C++ (Advanced), C# (Game Logic), HTML5
  - IoT & Hardware: Arduino Architecture, Circuit & Sensor Integration
  - Soft Skills: Leadership, Game Design, Troubleshooting`,
        games: `[PORTFOLIO LINK]
  - Itch.io: <a href="https://soukix.itch.io" target="_blank" style="color:var(--neon-pink);text-decoration:underline;">https://soukix.itch.io</a>
  - Status: Playable Games Available!`,
        awards: `[MISSION LOGS & AWARDS]
  - 2026: National Software Contest (NSC) - Team Leader (เข้ารอบระดับภูมิภาค)
  - 2025: World Robot Olympiad (WRO) - Bronze Medal (เหรียญทองแดงระดับประเทศ)
  - 2023: โครงการ Idektep ม.เกษตรศาสตร์ - First IoT & Solo Project`,
        contact: `[TRANSMISSION FREQUENCIES]
  - Tel: 090-961-1617
  - Email: methwin185@gmail.com
  - Social / Line: soukix_2553`
    };

    const handleCommand = (cmd) => {
        const cleanCmd = cmd.trim().toLowerCase();
        if (!cleanCmd) return;

        // Print user entered command
        const userLine = document.createElement('div');
        userLine.className = 'cli-line';
        userLine.innerHTML = `<span class="cli-prompt">visitor@mt-system:~$</span> ${cmd}`;
        cliOutput.appendChild(userLine);

        if (cleanCmd === 'clear') {
            cliOutput.innerHTML = `
                <div class="cli-line intro">MT_OS v2.6.0 (x86_64-iot-gamedev)</div>
                <div class="cli-line intro">Type <span class="cmd-highlight">'help'</span> or click the quick commands below.</div>
            `;
            cliInput.value = '';
            return;
        }

        const respLine = document.createElement('div');
        respLine.className = 'cli-line';

        if (commands[cleanCmd]) {
            respLine.innerHTML = commands[cleanCmd].replace(/\n/g, '<br>');
        } else {
            respLine.innerHTML = `<span style="color:#ff5f56;">Command not found: '${cleanCmd}'. Type <span class="cmd-highlight">'help'</span> for a list of commands.</span>`;
        }

        cliOutput.appendChild(respLine);
        cliOutput.scrollTop = cliOutput.scrollHeight;
        cliInput.value = '';
    };

    cliInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleCommand(cliInput.value);
            playCyberBeep(600, 0.05);
        }
    });

    if (cliSubmitBtn) {
        cliSubmitBtn.addEventListener('click', () => {
            handleCommand(cliInput.value);
            playCyberBeep(600, 0.05);
        });
    }

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            handleCommand(cmd);
            playCyberBeep(800, 0.04);
        });
    });
};

// ==========================================
// 4. SYNTHESIZED CYBER SOUND EFFECTS (WEB AUDIO)
// ==========================================
let audioEnabled = true;
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

const playCyberBeep = (freq = 440, duration = 0.06, type = 'sine') => {
    if (!audioEnabled || !audioCtx) return;
    try {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        // Audio error silent fallback
    }
};

const initAudioToggle = () => {
    const btn = document.getElementById('soundToggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
        audioEnabled = !audioEnabled;
        if (audioEnabled) {
            btn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            btn.style.color = 'var(--primary-cyan)';
            playCyberBeep(880, 0.1);
        } else {
            btn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            btn.style.color = 'var(--text-secondary)';
        }
    });

    // Add beep to all interactive buttons
    document.querySelectorAll('.btn, .nav-links a, .comm-card').forEach(el => {
        el.addEventListener('mouseenter', () => playCyberBeep(520, 0.03, 'triangle'));
        el.addEventListener('click', () => playCyberBeep(750, 0.06, 'square'));
    });
};

// ==========================================
// 5. NAVIGATION & SMOOTH SCROLL
// ==========================================
const initNav = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                if (nav && nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    if (burger) burger.classList.remove('toggle');
                }
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
};

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initCyberCanvas();
    initTypewriter();
    initTerminal();
    initAudioToggle();
    initNav();
});
