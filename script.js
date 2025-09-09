// تاریخ شروع رابطه (مثال: 1 فروردین 1403)
const startDate = new Date('2024-03-20');

// تایمر
function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30) % 12);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24) % 30);
    const hours = Math.floor(diff / (1000 * 60 * 60) % 24);
    const minutes = Math.floor(diff / (1000 * 60) % 60);
    const seconds = Math.floor(diff / 1000 % 60);

    document.getElementById('timer').innerHTML = 
        `${years} سال, ${months} ماه, ${days} روز, ${hours} ساعت, ${minutes} دقیقه, ${seconds} ثانیه`;
}

setInterval(updateTimer, 1000);

// حالت روز/شب
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// متن‌های عاشقانه
const texts = [
    "عشق تو مانند یک melody زیباست که در قلبم نواخته می‌شود...",
    "تو بهترین چیزیه که در این دنیا برام اتفاق افتاده...",
    "هر ثانیه با تو یک لحظه magical است...",
    "دلم برات تنگ شده، حتی وقتی کنارم هستی...",
    "عشق من به تو همیشه در حال رشد است...",
];
let textIndex = 0;

function changeText() {
    document.getElementById('random-text').textContent = texts[textIndex];
    textIndex = (textIndex + 1) % texts.length;
}
setInterval(changeText, 10000);

// آپلود آهنگ
const musicUpload = document.getElementById('music-upload');
const audio = document.getElementById('audio');
const deleteMusic = document.getElementById('delete-music');

musicUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const objectURL = URL.createObjectURL(file);
        audio.src = objectURL;
        audio.play();
    }
});

deleteMusic.addEventListener('click', () => {
    audio.src = '';
    musicUpload.value = '';
});

// گالری عکس
const imageUpload = document.getElementById('image-upload');
const galleryContainer = document.getElementById('gallery-container');
const deleteImages = document.getElementById('delete-images');

imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = document.createElement('img');
            img.src = event.target.result;
            galleryContainer.appendChild(img);
        };
        reader.readAsDataURL(file);
    }
});

deleteImages.addEventListener('click', () => {
    galleryContainer.innerHTML = '';
});updateRibbon() {
  const segments = points.length;

  for (let i = 0; i < segments - 1; i++) {
    const current = points[i];
    const next = points[i + 1];

    const dx = next.position.x - current.position.x;
    const dy = next.position.y - current.position.y;
    const angle = Math.atan2(dy, dx);

    const segmentLength = Math.sqrt(dx * dx + dy * dy);
    gsap.set(ribbon, {
      height: segmentLength,
      rotation: angle * (180 / Math.PI),
      x: current.position.x - startX,
      y: current.position.y - startY
    });

    // Update plug position and rotation
    if (i === segments - 2) {
      gsap.set(plug, {
        x: next.position.x - startX, // Center the plug
        y: next.position.y - startY - 20, // Offset to align with ribbon
        rotation: angle * (180 / Math.PI) - 90, // Fix rotation
        transformOrigin: "50% 0%"
      });
    }
  }
}

function endDrag() {
  isDragging = false;
  plug.style.cursor = "grab";
}

function openCard() {
  card.classList.add("open");

  // Shock effect (vibration)
  gsap.to(card, {
    y: "+=30",
    yoyo: true,
    repeat: 5,
    duration: 0.05,
    onComplete: () => {
      gsap.set(card, { x: 0 }); // Reset position after vibration
    }
  });

  // Confetti effect
  confetti({
    particleCount: 300,
    spread: 100,
    origin: { y: 0.6 }
  });

  // Morph plug
  gsap.to(".plug path", {
    duration: 0.5,
    attr: { d: "M30,0 L70,0 L85,30 L85,120 L15,120 L15,30 Z" },
    ease: "power2.inOut"
  });

  // Show content
  gsap.to(".card-content", {
    opacity: 1,
    duration: 0.5,
    delay: 0.3
  });

  // Show valentine text and buttons
  gsap.to(".valentine-text, .buttons", {
    display: "block",
    opacity: 1,
    duration: 0.5,
    delay: 0.5
  });

  // Hide ribbon and cord
  gsap.to([cordWrapper, ribbon], {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      cordWrapper.style.display = "none";
      ribbon.style.display = "none";
    }
  });

  const tl = new gsap.timeline();
  tl.to(".card", { rotateX: -10, duration: 0.2 })
    .to(".card", { rotateX: 0, duration: 0.1 })
    .to(".card", { rotateX: 10, duration: 0.14 })
    .to(".card", { rotateX: 0, duration: 0.05 })
    .repeat(2);

  gsap.to(".text-intro", {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      introText.style.display = "none";
    }
  });

  // Hide Matter.js points and constraints
  points.forEach((point) => {
    point.render.visible = false;
  });
  constraints.forEach((constraint) => {
    constraint.render.visible = false;
  });
}

// Add event listeners for buttons
const yesButton = document.querySelector(".buttons .yes");
const noButton = document.querySelector(".buttons .no");

yesButton.addEventListener("click", () => {
  const tl = new gsap.timeline();
  gsap.to(".valentine-text, .buttons", {
    display: "none",
    opacity: 0,
    duration: 0.5
  });
  gsap.to(".valentine-congrats", {
    display: "block",
    opacity: 1,
    duration: 0.5,
    delay: 0.5
  });
  tl.to(".card", {
    width: window.innerWidth < 420 ? window.innerWidth : 800,
    height: 540,
    duration: 1,
    ease: "power2.in"
  }).to(".congrats, .valentine-congrats", {
    width: "100%",
    height: "100%",
    duration: 1
  });

  confetti({
    particleCount: 500,
    spread: 150,
    origin: { y: 0.6 }
  });
  setInterval(() => {
    confetti({
      particleCount: 500,
      spread: 150,
      origin: { y: 0.6 }
    });
  }, 5000);
});

noButton.addEventListener("click", () => {
  const tl = new gsap.timeline();
  gsap.to(".valentine-text, .buttons", {
    display: "none",
    opacity: 0,
    duration: 0.5
  });
  gsap.to(".valentine-sad", {
    display: "block",
    opacity: 1,
    duration: 0.5,
    delay: 0.5
  });
  tl.to(".card", {
    width: window.innerWidth < 420 ? window.innerWidth : 800,
    height: 540,
    duration: 1,
    ease: "power2.in"
  });
  tl.to(".valentine-sad", {
    width: "100%",
    height: "100%",
    duration: 0.3
  });
  tl.to(".sad", {
    width: "90%",
    height: "100%",
    duration: 0.7
  });

  // confetti({
  //     particleCount: 500,
  //     spread: 150,
  //     origin: { y: 0.6 },
  // });
  // setInterval(() => {
  //     confetti({
  //         particleCount: 500,
  //         spread: 150,
  //         origin: { y: 0.6 },
  //     });
  // }, 5000);
});

noButton.addEventListener("mouseover", () => {
  const minDisplacement = 100; // Minimum move distance
  const maxDisplacement = 500; // Maximum move distance

  const getRandomDisplacement = (min, max) => {
    let displacement = Math.random() * (max - min) + min;
    return Math.random() < 0.5 ? -displacement : displacement;
  };

  const buttonRect = noButton.getBoundingClientRect();
  const viewportWidth = window.innerWidth - buttonRect.width;
  const viewportHeight = window.innerHeight - buttonRect.height;

  let x = getRandomDisplacement(minDisplacement, maxDisplacement);
  let y = getRandomDisplacement(minDisplacement, maxDisplacement);

  // Ensure button stays within screen boundaries
  if (buttonRect.left + x < 0) x = Math.abs(x); // Prevent moving past left boundary
  if (buttonRect.right + x > viewportWidth) x = -Math.abs(x); // Prevent moving past right boundary
  if (buttonRect.top + y < 0) y = Math.abs(y); // Prevent moving past top boundary
  if (buttonRect.bottom + y > viewportHeight) y = -Math.abs(y); // Prevent moving past bottom boundary

  gsap.to(noButton, {
    x: `+=${x}`, // Move relative to current position
    y: `+=${y}`,
    duration: 0.1,
    delay: 0.2,
    ease: "power2.out"
  });
});

// Update ribbon on animation frame
function animate() {
  updateRibbon();
  requestAnimationFrame(animate);
}
animate();

// Initial card setup
gsap.set(".card", {
  rotateX: 0,
  transformPerspective: 1000
});