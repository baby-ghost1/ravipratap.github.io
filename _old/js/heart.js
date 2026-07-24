


document.addEventListener("DOMContentLoaded", () => {
  const heart = document.querySelector(".heart-icon");
  if (!heart) return;

  heart.addEventListener("click", () => {
    // 🔹 Jump effect
    heart.classList.remove("jump"); // reset if fast clicks
    void heart.offsetWidth;         // reflow trick
    heart.classList.add("jump");

    // 🔹 Particle burst
    const rect = heart.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 50; i++) {
      createParticle(x, y);
    }
  });

  function createParticle(x, y) {
    const particle = document.createElement("span");
    particle.className = "heart-particle";

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 40 + 20;

    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 800);
  }
});

