var typed = new Typed("#auto-type", {
    strings: ["معتمدة", "اونلاين", "مجانية", "مدفوعة"],
    typeSpeed: 100,
    backSpeed: 100,
    loop: true,
});


// #Button
const toTopBtn = document.getElementById("toTopBtn");

// إظهار أو إخفاء الزر حسب المسافة
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        toTopBtn.style.display = "block";
    } else {
        toTopBtn.style.display = "none";
    }
});

// عند الضغط عليه يرجع للأعلى بسلاسة
toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
// #Button
