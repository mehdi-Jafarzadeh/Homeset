const topHeader = document.getElementById("header-top");
const header = document.getElementById("header-default");

document.addEventListener('scroll', () => {
    if (window.scrollY < 100) {
        header.style.transform = "translateY(-10vw)";
        topHeader.style.transform = "translateY(0vw)";
    }
    if (window.scrollY > 100) {
        header.style.transform = "translateY(0vw)";
        topHeader.style.transform = "translateY(-10vw)";
    }
})

