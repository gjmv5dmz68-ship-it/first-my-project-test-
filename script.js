const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Мобильное меню

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    menuBtn.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";
});

// Закрытие меню после перехода

document.querySelectorAll(".links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";

        document.querySelectorAll(".links a")
            .forEach(item => item.classList.remove("active"));

        link.classList.add("active");
    });
});

// Переключение темы

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    themeBtn.textContent =
        document.body.classList.contains("light") ? "☀" : "☾";
});

// Анимация появления элементов

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});
