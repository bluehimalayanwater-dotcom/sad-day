// ============================================
//  3D Love Website — Full Featured App
// ============================================

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

// ─── Content Data ────────────────────────────
const MESSAGES = [
    "Tum hamari duniya ho babu 🌍",
    "Tumhara saath hai toh kuch aur nahi chahiye ❤️",
    "Tumse milke zindagi khoobsurat ho gayi ✨",
    "Bas tumhara chehra dekhna hai, sab theek ho jaata hai 💫",
    "Tumhari hasi se hamari duniya roshan hai 🌸",
    "Har pal tumhare saath bitaana chahte hai 💖",
    "Tum naraz mat ho babu, ham hai na 🥺",
    "Tumse pyaar karna sabse achhi baat hai jo hamne ki 💕",
    "Smriti babu tum kyun pareshan hojati ho, ham toh tumhare saath hai nah 🤗",
    "Ek deep breath lo jaanu… ham tumse bohot pyaar karte hai 💗",
];

const TIMELINE = [
    { date: "25 June", emoji: "💘", title: "Pehli Nazar",
      text: "School khulne ke kuch din baad... tumhari ek jhalak ne sab badal diya. Usi din pyaar ho gaya tha babu." },
    { date: "5 July", emoji: "📱", title: "Pehla Message",
      text: "WhatsApp par tumhe ping kiya. Dil dhadak raha tha send button dabate waqt... lekin kar diya!" },
    { date: "4 August", emoji: "💍", title: "Dil Ki Baat",
      text: "Tumhe propose kiya. Tumne samjhaya kyun nahi ho sakta... dil toota tha lekin pyaar nahi." },
    { date: "17 October", emoji: "🥰", title: "Phir Se Ek Saath!",
      text: "Aakhir ham dono saath aa gaye! Woh din hamari zindagi ka sabse khubsurat din tha. 💖" },
];

const MEMORIES = [
    { icon: "💗", title: "Tumhari Care",
      text: "Jab tum care karti thi... aise jaise tum duniya ki sabse caring insaan ho. Aur sach mein ho babu." },
    { icon: "🫣", title: "Chupaaye Jazbaat",
      text: "Situationship mein jab tum apne feelings chupaane ki koshish karti thi... hamein sab dikh raha tha. Woh chupana bhi kitna pyaara tha." },
    { icon: "🥹", title: "Woh Expressions",
      text: "Jab tum emotions hide karti ho na... tumhari aankhein sab bol deti hai. Tum chhupa nahi sakti babu, ham tumhe padh lete hai." },
    { icon: "✨", title: "Woh Ehsaas",
      text: "Har woh pal jab tumne dikhaya nahi lekin mehsoos karaya... woh sab hamein yaad hai. Har ek." },
];

const REASONS = [
    { emoji: "😊", text: "Tumhari hasi duniya ki sabse pyaari cheez hai babu" },
    { emoji: "💪", text: "Tum kitni strong ho — ye tumhe pata bhi nahi" },
    { emoji: "🌸", text: "Tumhari caring nature se sab khush rehte hai" },
    { emoji: "✨", text: "Tum bina koshish kiye sabko special feel karaati ho" },
    { emoji: "🤗", text: "Tumhare hugs se saari mushkilein gayab ho jaati hai" },
    { emoji: "🦋", text: "Tum jo bhi karti ho, usme ek alag si khoobsurti hai" },
    { emoji: "💫", text: "Tumhari patience aur samajhdaari ka koi muqaabla nahi" },
    { emoji: "🌟", text: "Tum hamari zindagi ka sabse bright taara ho" },
    { emoji: "💗", text: "Tumhare bina hamari duniya adhoori hai" },
];

const PROMISES = [
    { icon: "🤝", text: "Hamesha tumhara saath denge, chaahey jo bhi ho" },
    { icon: "🛡️", text: "Tumhe kabhi akela mehsoos nahi hone denge babu" },
    { icon: "👂", text: "Tumhari har baat sunenge, bina judge kiye" },
    { icon: "🌈", text: "Bure dinon mein tumhara chehra zaroor hasaayenge" },
    { icon: "💪", text: "Tumhari har mushkil mein tumhare saath khade rahenge" },
    { icon: "❤️", text: "Tumse pyaar karna kabhi nahi chodenge" },
];

const MOOD_RESPONSES = {
    'btn-hug': "Hamne tumhe abhi virtual hug bheja hai babu… feel hua? 🤗💕",
    'btn-kiss': "Hawaon mein ek kiss bhej rahe hai jaanu… 😘💋✨",
    'btn-hearts': "Dekho kitna pyaar hai tumhare liye… infinity se bhi zyada! 💖💖💖",
    'btn-stars': "Tum hamari favourite star ho babu — sabse zyada chamakne wali! 🌟⭐",
};

const WHEEL_PRIZES = [
    "Ek free hug coupon 🤗",
    "Aaj raat long call 📞",
    "Tumhare liye ek poem likhenge ✍️",
    "Ice cream date pakka! 🍦",
    "Good morning message with voice note 🌅",
    "Tumhare liye surprise gift 🎁",
    "Movie night tumhari choice 🎬",
    "Infinite 'I love you' for today ❤️",
];

const HEART_MESSAGES = [
    "Tum hamari jaan ho 💕",
    "Tumse zyada koi pyaara nahi 🥰",
    "Bas tum hamari raho 🤗",
    "Tumhare bina adhura hai sab 💗",
    "Tum best ho babu ✨",
    "Hamara dil sirf tumhara hai 💖",
    "Tum hamari duniya ho 🌍",
];

const SHAKE_MESSAGES = [
    "SURPRISE! 🎉 Ham tumse bohot bohot bohot pyaar karte hai babu!",
    "Hey Smriti! 💖 Tum jaanti ho tum kitni special ho?",
    "Ek virtual kiss tumhare liye! 😘💕",
    "Tum muskurao na... hamari favourite cheez hai woh 😊",
    "Koi baat nahi babu, ham hai na tumhare saath! 🤗",
];

const TOTAL_SECTIONS = 9;

// ─── State ───────────────────────────────────
let scene, camera, renderer, composer;
let hearts = [], rings = [], particles;
let mouseX = 0, mouseY = 0;
let clock = new THREE.Clock();
let currentSection = 0;
let msgIdx = 0, musicOn = false;
let wheelAngle = 0, wheelSpinning = false;
let raycaster, mouse;

// ─── Init ────────────────────────────────────
init();
animate();
setupUI();
setupWheel();
setupShake();
setupPopHearts();

function init() {
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050008, 0.02);

    camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 16);

    const canvas = document.getElementById('love-canvas');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    scene.add(new THREE.AmbientLight(0x180818, 1.2));
    const l1 = new THREE.PointLight(0xff5e99, 2.5, 40); l1.position.set(8, 6, 4); scene.add(l1);
    const l2 = new THREE.PointLight(0xb050a0, 2, 35); l2.position.set(-8, -5, 3); scene.add(l2);
    const l3 = new THREE.PointLight(0x6030a0, 1.2, 25); l3.position.set(0, 6, -6); scene.add(l3);

    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.0, 0.8, 0.35));

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    createHearts();
    createRings();
    createParticles();
    createStars();

    // Events
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', e => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    });
    window.addEventListener('touchmove', e => {
        if (e.touches.length) {
            mouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
            mouseY = -(e.touches[0].clientY / window.innerHeight - 0.5) * 2;
        }
    }, { passive: true });

    let scrollLock = false;
    window.addEventListener('wheel', e => {
        e.preventDefault();
        if (scrollLock) return;
        scrollLock = true;
        setTimeout(() => scrollLock = false, 900);
        goTo(currentSection + (e.deltaY > 0 ? 1 : -1));
    }, { passive: false });

    let touchY = 0;
    document.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
    document.addEventListener('touchend', e => {
        const d = touchY - e.changedTouches[0].clientY;
        if (Math.abs(d) > 50) goTo(currentSection + (d > 0 ? 1 : -1));
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') goTo(currentSection + 1);
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') goTo(currentSection - 1);
    });
}

// ─── Hearts ──────────────────────────────────
function createHeartShape() {
    const s = new THREE.Shape();
    s.moveTo(0, 0.5);
    s.bezierCurveTo(0, 0.5, -0.5, 0, -0.5, 0);
    s.bezierCurveTo(-0.5, -0.35, 0, -0.7, 0, -0.95);
    s.bezierCurveTo(0, -0.7, 0.5, -0.35, 0.5, 0);
    s.bezierCurveTo(0.5, 0, 0, 0.5, 0, 0.5);
    return s;
}

function createHearts() {
    const geo = new THREE.ExtrudeGeometry(createHeartShape(), {
        depth: 0.4, bevelEnabled: true, bevelSegments: 12, steps: 2, bevelSize: 0.15, bevelThickness: 0.15,
    });
    geo.center();

    const P = [
        { pos: [-7, 3, -4], sc: 1.3, c: 0xff4488, e: 0xff2266 },
        { pos: [7, -2, -5], sc: 1.1, c: 0xff6b9d, e: 0xff4477 },
        { pos: [-5, -4, -6], sc: 0.8, c: 0xcc44aa, e: 0xaa2288 },
        { pos: [6, 4, -7], sc: 0.85, c: 0xee5599, e: 0xcc3377 },
        { pos: [0, -6, -5], sc: 0.65, c: 0xff88bb, e: 0xff6699 },
        { pos: [-8, -1, -8], sc: 0.55, c: 0xdd55aa, e: 0xbb3388 },
        { pos: [8, 1, -9], sc: 0.5, c: 0xff99cc, e: 0xff77aa },
    ];

    P.forEach(cfg => {
        const mat = new THREE.MeshPhysicalMaterial({
            color: cfg.c, emissive: cfg.e, emissiveIntensity: 0.5,
            metalness: 0.25, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08,
            transparent: true, opacity: 0.88,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(...cfg.pos);
        mesh.scale.setScalar(cfg.sc);
        mesh.rotation.y = Math.random() * Math.PI * 2;
        scene.add(mesh);
        hearts.push({
            mesh, baseScale: cfg.sc, baseY: cfg.pos[1],
            phase: Math.random() * Math.PI * 2,
            floatSpd: 0.2 + Math.random() * 0.3,
            rotSpd: 0.06 + Math.random() * 0.12,
        });
    });
}

function createRings() {
    const geo = new THREE.TorusGeometry(0.5, 0.06, 12, 48);
    [{ pos: [-3, 3, -5], c: 0xffd700 }, { pos: [4, -2, -6], c: 0xffb3d9 }, { pos: [-5, -3, -8], c: 0xc9a0ff }]
    .forEach(cfg => {
        const mat = new THREE.MeshPhysicalMaterial({
            color: cfg.c, emissive: cfg.c, emissiveIntensity: 0.3,
            metalness: 0.9, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.7,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(...cfg.pos);
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        scene.add(mesh);
        rings.push({ mesh, phase: Math.random() * Math.PI * 2, baseY: cfg.pos[1], rotSpd: 0.2 + Math.random() * 0.3 });
    });
}

function createParticles() {
    const N = 400, geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
        const i3 = i * 3;
        pos[i3] = (Math.random() - 0.5) * 40;
        pos[i3 + 1] = (Math.random() - 0.5) * 40;
        pos[i3 + 2] = (Math.random() - 0.5) * 30;
        const c = new THREE.Color().setHSL(0.9 + Math.random() * 0.1, 0.5 + Math.random() * 0.3, 0.5 + Math.random() * 0.3);
        col[i3] = c.r; col[i3 + 1] = c.g; col[i3 + 2] = c.b;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    particles = new THREE.Points(geo, new THREE.PointsMaterial({
        size: 0.05, vertexColors: true, transparent: true, opacity: 0.6,
        blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    scene.add(particles);
}

function createStars() {
    const N = 350, geo = new THREE.BufferGeometry(), pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 80;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
        pos[i * 3 + 2] = -15 - Math.random() * 25;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({
        size: 0.03, color: 0xffffff, transparent: true, opacity: 0.4,
        blending: THREE.AdditiveBlending, depthWrite: false,
    })));
}

// ─── Animate ─────────────────────────────────
function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    hearts.forEach(h => {
        const beat = Math.sin(t * 3 + h.phase);
        h.mesh.scale.setScalar(h.baseScale * (1 + Math.pow(Math.abs(beat), 0.5) * Math.sign(beat) * 0.04));
        h.mesh.position.y = h.baseY + Math.sin(t * h.floatSpd + h.phase) * 0.5;
        h.mesh.rotation.y += h.rotSpd * 0.003;
    });

    rings.forEach(r => {
        r.mesh.rotation.x += r.rotSpd * 0.006;
        r.mesh.rotation.z += r.rotSpd * 0.004;
        r.mesh.position.y = r.baseY + Math.sin(t * 0.4 + r.phase) * 0.4;
    });

    if (particles) {
        const p = particles.geometry.attributes.position.array;
        for (let i = 0; i < p.length; i += 3) { p[i + 1] += 0.002; if (p[i + 1] > 20) p[i + 1] = -20; }
        particles.geometry.attributes.position.needsUpdate = true;
        particles.rotation.y = t * 0.008;
    }

    camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.015;
    camera.position.y += (mouseY * 0.4 - camera.position.y) * 0.015;
    camera.lookAt(0, 0, 0);

    composer.render();
}

// ─── Navigation ──────────────────────────────
function goTo(idx) {
    if (idx < 0 || idx >= TOTAL_SECTIONS || idx === currentSection) return;
    document.querySelectorAll('.page')[currentSection].classList.remove('active');
    document.querySelectorAll('.nav-dot')[currentSection].classList.remove('active');
    currentSection = idx;
    document.querySelectorAll('.page')[currentSection].classList.add('active');
    document.querySelectorAll('.nav-dot')[currentSection].classList.add('active');
}

// ─── UI Setup ────────────────────────────────
function setupUI() {
    // Generate nav dots
    const nav = document.getElementById('nav-dots');
    for (let i = 0; i < TOTAL_SECTIONS; i++) {
        const dot = document.createElement('button');
        dot.className = 'nav-dot' + (i === 0 ? ' active' : '');
        dot.dataset.section = i;
        dot.innerHTML = '<span></span>';
        dot.addEventListener('click', () => goTo(i));
        nav.appendChild(dot);
    }

    // Explore
    document.getElementById('explore-btn').addEventListener('click', () => goTo(1));

    // Hero messages
    const msgEl = document.getElementById('msg');
    msgEl.textContent = MESSAGES[0];
    setInterval(() => {
        msgEl.classList.add('fade-out');
        setTimeout(() => {
            msgIdx = (msgIdx + 1) % MESSAGES.length;
            msgEl.textContent = MESSAGES[msgIdx];
            msgEl.classList.remove('fade-out');
        }, 500);
    }, 4000);

    // Timeline
    const tl = document.getElementById('timeline');
    TIMELINE.forEach((item, i) => {
        const el = document.createElement('div');
        el.className = 'tl-item';
        el.style.animationDelay = `${i * 0.15}s`;
        el.innerHTML = `<div class="tl-date">${item.date}</div><span class="tl-emoji">${item.emoji}</span><div class="tl-text"><strong>${item.title}</strong><br>${item.text}</div>`;
        tl.appendChild(el);
    });

    // Memories
    const memContainer = document.getElementById('memory-cards');
    MEMORIES.forEach((m, i) => {
        const card = document.createElement('div');
        card.className = 'mem-card';
        card.style.animationDelay = `${i * 0.1}s`;
        card.innerHTML = `<span class="mem-icon">${m.icon}</span><div class="mem-title">${m.title}</div><p class="mem-text">${m.text}</p>`;
        memContainer.appendChild(card);
    });

    // Reasons
    const rGrid = document.getElementById('reasons-grid');
    REASONS.forEach(r => {
        const card = document.createElement('div');
        card.className = 'reason-card';
        card.innerHTML = `<span class="r-emoji">${r.emoji}</span><p class="r-text">${r.text}</p>`;
        rGrid.appendChild(card);
    });

    // Promises
    const pList = document.getElementById('promise-list');
    PROMISES.forEach(p => {
        const item = document.createElement('div');
        item.className = 'p-item';
        item.innerHTML = `<span class="p-icon">${p.icon}</span><p class="p-text">${p.text}</p>`;
        pList.appendChild(item);
    });

    // Mood buttons
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            triggerBurst(btn.dataset.emoji, 20);
            const resp = document.getElementById('mood-msg');
            document.getElementById('mood-text').textContent = MOOD_RESPONSES[btn.id];
            resp.classList.remove('hidden');
            setTimeout(() => resp.classList.add('hidden'), 3500);
        });
    });

    // Envelope
    document.getElementById('envelope').addEventListener('click', () => {
        document.getElementById('letter-overlay').classList.remove('hidden');
    });
    document.getElementById('close-letter').addEventListener('click', () => {
        document.getElementById('letter-overlay').classList.add('hidden');
    });
    document.getElementById('letter-overlay').addEventListener('click', e => {
        if (e.target.id === 'letter-overlay') document.getElementById('letter-overlay').classList.add('hidden');
    });

    // Music
    const audio = document.getElementById('bg-music');
    document.getElementById('music-toggle').addEventListener('click', () => {
        if (musicOn) {
            audio.pause();
            document.getElementById('music-on').classList.add('hidden');
            document.getElementById('music-off').classList.remove('hidden');
        } else {
            audio.volume = 0.3;
            audio.play().catch(() => {});
            document.getElementById('music-off').classList.add('hidden');
            document.getElementById('music-on').classList.remove('hidden');
        }
        musicOn = !musicOn;
    });

    // Show shake hint on mobile
    if ('ontouchstart' in window) {
        document.getElementById('shake-hint').classList.remove('hidden');
    }
}

// ─── Spin Wheel ──────────────────────────────
function setupWheel() {
    const canvas = document.getElementById('wheel-canvas');
    const ctx = canvas.getContext('2d');
    const segments = WHEEL_PRIZES.length;
    const arc = (Math.PI * 2) / segments;
    const colors = ['#ff4488', '#cc44aa', '#ff6b9d', '#aa3388', '#ff88bb', '#dd55aa', '#ff77aa', '#bb3388'];

    function drawWheel(angle) {
        ctx.clearRect(0, 0, 300, 300);
        ctx.save();
        ctx.translate(150, 150);
        ctx.rotate(angle);

        for (let i = 0; i < segments; i++) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 140, i * arc, (i + 1) * arc);
            ctx.fillStyle = colors[i % colors.length];
            ctx.globalAlpha = 0.6;
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.strokeStyle = 'rgba(255,140,200,0.15)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Text
            ctx.save();
            ctx.rotate(i * arc + arc / 2);
            ctx.fillStyle = '#fff';
            ctx.font = '11px Outfit';
            ctx.textAlign = 'center';
            ctx.globalAlpha = 0.85;
            const text = WHEEL_PRIZES[i].replace(/\s*[^\w\s]+$/g, '').substring(0, 18);
            ctx.fillText(text, 70, 4);
            ctx.restore();
        }

        // Center circle
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fillStyle = '#1a0a24';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,120,180,0.3)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#ff78b4';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('💖', 0, 5);

        ctx.restore();
    }

    drawWheel(0);

    document.getElementById('spin-btn').addEventListener('click', () => {
        if (wheelSpinning) return;
        wheelSpinning = true;

        const spinAmount = Math.PI * 6 + Math.random() * Math.PI * 4;
        const duration = 3000;
        const start = performance.now();
        const startAngle = wheelAngle;

        function spinAnim(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            wheelAngle = startAngle + spinAmount * ease;
            drawWheel(wheelAngle);

            if (progress < 1) {
                requestAnimationFrame(spinAnim);
            } else {
                wheelSpinning = false;
                // Determine result
                const normalizedAngle = ((wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
                const idx = Math.floor(((Math.PI * 2 - normalizedAngle + Math.PI / 2) % (Math.PI * 2)) / arc) % segments;
                const result = document.getElementById('wheel-result');
                document.getElementById('wheel-text').textContent = WHEEL_PRIZES[idx];
                result.classList.remove('hidden');
                triggerBurst('🎉', 15);
                setTimeout(() => result.classList.add('hidden'), 4000);
            }
        }
        requestAnimationFrame(spinAnim);
    });
}

// ─── Pop Hearts (click 3D hearts) ────────────
function setupPopHearts() {
    const popup = document.getElementById('heart-popup');
    const popupText = document.getElementById('heart-popup-text');

    window.addEventListener('click', (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const heartMeshes = hearts.map(h => h.mesh);
        const intersects = raycaster.intersectObjects(heartMeshes);

        if (intersects.length > 0) {
            const msg = HEART_MESSAGES[Math.floor(Math.random() * HEART_MESSAGES.length)];
            popupText.textContent = msg;
            popup.classList.remove('hidden');
            popup.style.left = e.clientX + 'px';
            popup.style.top = (e.clientY - 60) + 'px';

            // Quick scale pulse on the clicked heart
            const hitHeart = hearts.find(h => h.mesh === intersects[0].object);
            if (hitHeart) {
                const origScale = hitHeart.baseScale;
                hitHeart.baseScale = origScale * 1.3;
                setTimeout(() => { hitHeart.baseScale = origScale; }, 300);
            }

            triggerBurst('💖', 8);
            setTimeout(() => popup.classList.add('hidden'), 2500);
        }
    });
}

// ─── Shake for Surprise ──────────────────────
function setupShake() {
    let lastShake = 0;
    let lastX = 0, lastY = 0, lastZ = 0;

    window.addEventListener('devicemotion', (e) => {
        const acc = e.accelerationIncludingGravity;
        if (!acc) return;

        const dx = Math.abs(acc.x - lastX);
        const dy = Math.abs(acc.y - lastY);
        const dz = Math.abs(acc.z - lastZ);

        if (dx + dy + dz > 30 && Date.now() - lastShake > 3000) {
            lastShake = Date.now();
            showShakeSurprise();
        }

        lastX = acc.x; lastY = acc.y; lastZ = acc.z;
    });

    // Also allow double-tap on mobile or spacebar on desktop
    let lastTap = 0;
    document.addEventListener('touchend', () => {
        const now = Date.now();
        if (now - lastTap < 300 && now - lastShake > 3000) {
            lastShake = now;
            showShakeSurprise();
        }
        lastTap = now;
    });

    // Spacebar on desktop
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && Date.now() - lastShake > 3000) {
            e.preventDefault();
            lastShake = Date.now();
            showShakeSurprise();
        }
    });
}

function showShakeSurprise() {
    const overlay = document.getElementById('shake-overlay');
    const msgEl = document.getElementById('shake-msg');
    msgEl.textContent = SHAKE_MESSAGES[Math.floor(Math.random() * SHAKE_MESSAGES.length)];
    overlay.classList.remove('hidden');
    triggerBurst('💖', 30);

    setTimeout(() => overlay.classList.add('hidden'), 3500);

    overlay.addEventListener('click', () => overlay.classList.add('hidden'), { once: true });
}

// ─── Emoji Burst ─────────────────────────────
function triggerBurst(emoji, count) {
    const c = document.getElementById('burst-container');
    for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'burst-emoji';
        el.textContent = emoji;
        el.style.left = window.innerWidth / 2 + 'px';
        el.style.top = window.innerHeight / 2 + 'px';
        el.style.setProperty('--tx', (Math.random() - 0.5) * 500 + 'px');
        el.style.setProperty('--ty', (Math.random() - 0.5) * 500 - 150 + 'px');
        el.style.fontSize = (1.2 + Math.random() * 1) + 'rem';
        el.style.animationDelay = Math.random() * 0.2 + 's';
        c.appendChild(el);
        setTimeout(() => el.remove(), 1800);
    }
}

// ─── Resize ──────────────────────────────────
function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
}
