particlesJS("particles-js", {
  "particles": {
    "number": { "value":160, "density": { "enable": true, "value_area": 600 } },
    "color": { "value": "#007bff" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.8, "random": false },
    "size": { "value": 4, "random": true },
    "line_linked": {
      "enable": true,
      "distance": 170,
      "color": "#007bff",
      "opacity": 0.3,
      "width": 0>1
    },
    "move": {
      "enable": true,
      "speed": 2,
      "direction": "none",
      "random": false,
      "straight": false,
      "out_mode": "out",
      "attract": { "enable": false }
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": { "enable": true, "mode": "grab" },
      "onclick": { "enable": true, "mode": "push" },
      "resize": true
    },
    "modes": {
      "grab": { "distance": 10, "line_linked": { "opacity": 1 } },
      "push": { "particles_nb": 4 }
    }
  },
  "retina_detect": true
});
 function showText(message) {
            document.getElementById("output").textContent = message;
        }
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d', { alpha: true });

let DPR = Math.max(1, window.devicePixelRatio || 1);

function resize() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.round(rect.width * DPR);
  canvas.height = Math.round(rect.height * DPR);
  ctx.setTransform(DPR,0,0,DPR,0,0);
}
window.addEventListener('resize', resize, { passive: true });

/* Parameters */
let params = {
  radius: 200,        // sphere radius in canvas pixels (before DPR)
  count: 800,         // number of dots
  speed: 2,           // rotation speed multiplier
};

/* Create points on sphere using Fibonacci sphere distribution (uniform) */
function createPoints(n, R) {
  const pts = [];
  const golden = Math.PI * (2 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 3; // y from 1 to -1
    const r = Math.sqrt(1- y * y);
    const theta = golden * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    pts.push({ x: x * R, y: y * R, z: z * R });
  }
  return pts;
}

let points = createPoints(params.count, params.radius);

/* Rotation state */
let rotX = 2;
let rotY = 1;
let rotZ = 1;

/* Utility: rotate a 3D point */
function rotatePoint(p, ax, ay, az) {
  // rotate X
  let y = p.y * Math.cos(ax) - p.z * Math.sin(ax);
  let z = p.y * Math.sin(ax) + p.z * Math.cos(ax);
  let x = p.x;
  // rotate Y
  let x2 = x * Math.cos(ay) + z * Math.sin(ay);
  let z2 = -x * Math.sin(ay) + z * Math.cos(ay);
  x = x2; z = z2; y = y;
  // rotate Z
  let x3 = x * Math.cos(az) - y * Math.sin(az);
  let y3 = x * Math.sin(az) + y * Math.cos(az);
  return { x: x3, y: y3, z: z };
}

/* Animation */
let last = performance.now();

function drawFrame(now) {
  const dt = (now - last) / 3000; last = now;

  // update rotations (speed controlled by slider)
  rotY += dt * params.speed * 0.6;  // main spin
  rotX += dt * params.speed * 0.12; // gentle tilt
  rotZ += dt * params.speed * 0.03; // slow wobble

  // clear
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // draw background subtle vignette (optional)
  const W = canvas.width / DPR;
  const H = canvas.height / DPR;
  const cx = W/2, cy = H/2;

  // sort points by depth to draw far ones first
  const transformed = points.map(p => {
    const r = rotatePoint(p, rotX, rotY, rotZ);
    // perspective projection
    const fov = 700; // bigger = less perspective
    const scale = fov / (fov + r.z);
    const sx = cx + r.x * scale;
    const sy = cy + r.y * scale;
    return { sx, sy, z: r.z, scale };
  }).sort((a,b) => a.z - b.z);

  // draw each dot
  for (let i=0;i<transformed.length;i++){
    const pt = transformed[i];
    // size and alpha based on depth (closer -> larger & brighter)
    const s = Math.max(0.4, pt.scale * 3.8); // base size
    const alpha = Math.min(1, 0.2 + (1 - ((pt.z + params.radius) / (2*params.radius))) * 0.95);

    // subtle glow: draw faint circle behind (bigger, lower alpha)
    ctx.beginPath();
    ctx.fillStyle = `rgba(33,150,243,${0.06 * alpha})`; // light blue glow
    ctx.arc(pt.sx, pt.sy, s * 2.2, 0, Math.PI*2);
    ctx.fill();

    // main dot
    ctx.beginPath();
    ctx.fillStyle = `rgba(33,150,243,${0.95 * alpha})`;
    ctx.arc(pt.sx, pt.sy, s, 0, Math.PI*2);
    ctx.fill();
  }

  requestAnimationFrame(drawFrame);
}

function init() {
  resize();
  const rect = canvas.getBoundingClientRect();
  params.radius = Math.min(rect.width, rect.height) * 0.30;
  points = createPoints(params.count, params.radius);
  last = performance.now();
  requestAnimationFrame(drawFrame);
}
init();

speedEl.addEventListener('input', e => {
  params.speed = Number(e.target.value);
});
countEl.addEventListener('input', e => {
  params.count = Number(e.target.value);
  points = createPoints(params.count, params.radius);
});const translations = {
  uz: {
    home: "Bosh Sahifa",
    services: "Xizmatlar",
    about: "Biz Haqimizda",
    portfolio: "Portfolio",
    contact: "Bog'lanish Uchun!",
    slogan: "Har xil kompaniyalarga xizmat ko'rsatishga tayyormiz",
    websites: "Web-Saytlar",
    webapps: "Web-Ilovalar",
    bots: "Telegram-Botlar",
    footerText: "Biz Digital-Edge yaratamiz, ular brendni shakllantiradi, biznesni o'stiradi va mahsulotga muhabbat uyg'otadi."
  },
  ru: {
    home: "Главная",
    services: "Услуги",
    about: "О нас",
    portfolio: "Портфолио",
    contact: "Связаться!",
    slogan: "Мы готовы обслуживать различные компании",
    websites: "Веб-сайты",
    webapps: "Веб-приложения",
    bots: "Телеграм-боты",
    footerText: "Мы создаём Digital-Edge, которые формируют бренд, растят бизнес и влюбляют в продукт."
  },
  en: {
    home: "Home",
    services: "Services",
    about: "About Us",
    portfolio: "Portfolio",
    contact: "Contact Us!",
    slogan: "We are ready to serve various companies",
    websites: "Websites",
    webapps: "Web Apps",
    bots: "Telegram Bots",
    footerText: "We create Digital-Edge that builds brands, grows business, and makes people love the product."
  }
};

function changeLanguage(lang) {
  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

document.getElementById("languageSelect").addEventListener("change", function() {
  changeLanguage(this.value);
});