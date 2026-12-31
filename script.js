// ===== ELEMENTS =====
const lockScreen = document.getElementById("lockScreen");
const birthdayInput = document.getElementById("birthdayInput");
const unlockBtn = document.getElementById("unlockBtn");
const lockError = document.getElementById("lockError");

const celebration = document.querySelector(".celebration");
const countdownSection = document.querySelector(".countdown-section");
const surpriseBtn = document.getElementById("surpriseBtn");
const message = document.getElementById("surpriseMessage");
const memories = document.getElementById("memories");

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const countdownMessage = document.getElementById("countdownMessage");

// ===== KEEP THE SURPRISE HIDDEN =====
celebration.style.display = "none";
surpriseBtn.style.display = "none";
message.style.display = "none";
memories.style.display = "none";

// ===== THE SURPRISE LETTER =====
const specialMessage = `
<h2>🎉 HAPPY NEW YEAR 2027! 🎉</h2>
<h3>Dear Kashan Akhtar ❤️</h3>
<p>Here we are, beginning another beautiful year! A fresh chapter, new opportunities and countless possibilities.</p>
<p>Thank you for every laugh, every conversation, and every unforgettable moment of our friendship.</p>
<h3>My wishes for you ✨</h3>
<p>🌟 Success in every goal.</p>
<p>❤️ Happiness, health and peace.</p>
<p>🚀 Courage to follow your dreams.</p>
<p>🎯 Endless opportunities.</p>
<p>May 2027 bring you beautiful memories, wonderful achievements and countless reasons to smile.</p>
<h2>🥳 Here's to another year of friendship! 🥳</h2>
<h1>🎊 HAPPY NEW YEAR 2027! 🎊</h1>
`;

// ===== FIVE SECOND COUNTDOWN =====
function startCountdown() {
  let remaining = 5;

  function showNumber() {
    days.textContent = "00";
    hours.textContent = "00";
    minutes.textContent = "00";
    seconds.textContent = "0" + remaining;
    countdownMessage.textContent = "🎆 GET READY FOR NEW YEAR 2027! 🎇⭐";
  }

  showNumber();

  const timer = setInterval(() => {
    remaining--;

    if (remaining > 0) {
      showNumber();
    } else {
      clearInterval(timer);

      days.textContent = "00";
      hours.textContent = "00";
      minutes.textContent = "00";
      seconds.textContent = "00";

      surpriseBtn.textContent = "🎆 UNLOCK THE MAGIC ✨";

      surpriseBtn.textContent = "🎁 VIEW MY SURPRISE";
      surpriseBtn.style.display = "inline-block";
      surpriseBtn.disabled = false;
      celebration.classList.add("ready");
    }
  }, 1000);
}

// ===== BIRTHDAY UNLOCK =====
unlockBtn.addEventListener("click", () => {
  if (birthdayInput.value === "2009-04-08") {
    lockError.textContent = "";
    unlockBtn.textContent = "✨ Welcome!";

    lockScreen.classList.add("unlocked");

    setTimeout(() => {
      lockScreen.style.display = "none";
      celebration.style.display = "block";
      startCountdown();
    }, 1000);

  } else {
    lockError.textContent = "❌ That's not the correct date. Try again!";
  }
});

// ===== CONFETTI =====
function launchConfetti() {
  const symbols = ["🎊", "🥳", "🎉", "✨", "🌟", "🎆", "🎇", "💛", "🪅"];

  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 2 + "s";

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 6500);
  }
}

// ===== FIREWORKS =====
const canvas = document.createElement("canvas");
canvas.id = "fireworksCanvas";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let rockets = [];
let particles = [];
let fireworksRunning = false;
let fireworksEnd = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function launchRocket() {
  rockets.push({
    x: Math.random() * canvas.width,
    y: canvas.height,
    targetY: canvas.height * (0.15 + Math.random() * 0.4),
    speed: 5 + Math.random() * 3,
    color: `hsl(${Math.random() * 360},100%,65%)`
  });
}

function explode(x, y, color) {
  for (let i = 0; i < 75; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 5;

    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      color,
      size: 2 + Math.random() * 3
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];

    r.y -= r.speed;

    ctx.fillStyle = r.color;
    ctx.beginPath();
    ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
    ctx.fill();

    if (r.y <= r.targetY) {
      explode(r.x, r.y, r.color);
      rockets.splice(i, 1);
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035;
    p.life -= 0.012;

    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) particles.splice(i, 1);
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  if (fireworksRunning && Date.now() < fireworksEnd &&
      Math.random() < 0.08) {
    launchRocket();
  }

  if (fireworksRunning || particles.length || rockets.length) {
    if (Date.now() >= fireworksEnd &&
        particles.length === 0 && rockets.length === 0) {
      fireworksRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    requestAnimationFrame(animateFireworks);
  }
}

function startFireworks() {
  fireworksRunning = true;
  fireworksEnd = Date.now() + 12000;

  for (let i = 0; i < 5; i++) launchRocket();

  animateFireworks();
}

// ===== VIEW MY SURPRISE =====
surpriseBtn.addEventListener("click", () => {
  surpriseBtn.disabled = true;
  surpriseBtn.textContent = "🥳 LET THE CELEBRATION BEGIN! 🎇";

  message.innerHTML = specialMessage;
  message.style.display = "block";

  memories.style.display = "block";

  celebration.classList.add("revealed");

  launchConfetti();
  startFireworks();

  // Start the photo slideshow
  const slides = document.querySelectorAll(".slide");
  let currentSlide = 0;

  if (slides.length > 1) {
    setInterval(() => {
      slides[currentSlide].classList.remove("active");

      currentSlide = (currentSlide + 1) % slides.length;

      slides[currentSlide].classList.add("active");
    }, 3000);
  }
});
