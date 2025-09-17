document.addEventListener('scroll', () => {
    if (window.scrollY < 500 )
        document.getElementById('back-to-top-container').style.transform = "translateY(15vh)";
        else
        document.getElementById('back-to-top-container').style.transform = "translateY(0vh)";

});