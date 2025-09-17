const dark = () => {

    //! if dark make cheked on land   => toggle switch
    document.getElementById('switch').checked = true;
    document.getElementById('switch-d').checked = true;
    document.getElementById('switch-m').checked = true;

    //! set cache
    window.localStorage.setItem('theme', 'dark');

    //! set attribute
    document.documentElement.setAttribute('theme', 'dark');

    //!

    document.getElementById('mobile-header-closed-logo').src = 'files/img/default/logo/logo white text.png';
    document.getElementById('landing-top-header-img').src = 'files/img/default/logo/logo white strok.png';
    document.getElementById('landing-sec2-about-card-left-logo').src = 'files/img/default/logo/logo white text.png';
    document.getElementById('landing-sec1').style.backgroundImage = "url(\"files/img/landing/banner/ban-d.png\")";
    document.getElementById('landing-sec2').style.backgroundImage = "url(\"files/img/landing/sec1/sec 1 - bg dark.svg\")";
    document.querySelector('.landing-sec3-building-floor-img').classList.remove("landing-sec3-building-floor-img-l")
    document.getElementById('landing-contact-row-2-card-img-loc').src = 'files/img/default/icons/location logo-w.png'
    document.getElementById('landing-contact-row-2-card-img-phone').src = 'files/img/default/icons/phone logo - w.png'
    document.getElementById('landing-contact-row-2-card-img-insta').src = 'files/img/default/icons/instagram-w.png'
    document.getElementById('footer').style.backgroundImage = 'url("files/img/default/footer/footer-d.png")'

}

const light = () => {

    //! if light make cheked on land   => toggle switch
    document.getElementById('switch').checked = false;
    document.getElementById('switch-d').checked = false;
    document.getElementById('switch-m').checked = false;

    //! set cache
    window.localStorage.setItem('theme', 'light');

    //! set attribute
    document.documentElement.setAttribute('theme', 'light')

    //! actions
    document.getElementById('mobile-header-closed-logo').src = 'files/img/default/logo/logo white strok.png';
    document.getElementById('landing-top-header-img').src = 'files/img/default/logo/logo.svg';
    document.getElementById('landing-sec2-about-card-left-logo').src = 'files/img/default/logo/logo.png';
    document.getElementById('landing-sec1').style.backgroundImage = "url(\"files/img/landing/banner/ban.png\")";
    document.getElementById('landing-sec2').style.backgroundImage = "url(\"files/img/landing/sec1/sec 1 - bg.svg\")";
    document.querySelector('.landing-sec3-building-floor-img').classList.add("landing-sec3-building-floor-img-l")
    document.getElementById('landing-contact-row-2-card-img-loc').src = 'files/img/default/icons/location logo-b.png'
    document.getElementById('landing-contact-row-2-card-img-phone').src = 'files/img/default/icons/phone logo-b.png'
    document.getElementById('landing-contact-row-2-card-img-insta').src = 'files/img/default/icons/instagram-b.png'
    document.getElementById('footer').style.backgroundImage = 'url("files/img/default/footer/footer.png")'

}

const x = window.localStorage.getItem('theme') === "dark" ? dark() : light();

document.getElementById('switch').addEventListener('change', function () { this.checked ? dark() : light() })
document.getElementById('switch-d').addEventListener('change', function () { this.checked ? dark() : light() })
document.getElementById('switch-m').addEventListener('change', function () { this.checked ? dark() : light() })

//! on landing
// dark();
