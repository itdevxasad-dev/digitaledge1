document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card1");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, i * 300); // har birini 0.4s farq bilan chiqaradi
      } else {
        entry.target.classList.remove("show"); // qayta scroll qilganda yana chiqadi
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
});