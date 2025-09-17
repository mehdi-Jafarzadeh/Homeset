// document.getElementById('mobile-toggler').style.display="none";
const mobileNavToggle = () => {

    // alert(document.getElementById('header-mobile-open').height)

    document.documentElement.getAttribute('mobileNavStatus') === 'open' ? closeMobileNav() : openMobileNav();

    // alert('Mobile')

}

const openMobileNav = () => {

    document.documentElement.setAttribute('mobileNavStatus', 'open');
    document.getElementById('header-mobile-open').style.transform="translateY(3rem)";
    document.getElementById('mobile-open-place-holder').style.height="68vh";
    document.getElementById('mobile-toggler').src="files/img/default/icons/x btn.svg"
    
    
}
const closeMobileNav = () => {
    
    document.documentElement.setAttribute('mobileNavStatus', 'closed');
    document.getElementById('header-mobile-open').style.transform="translateY(-153vh)";
    document.getElementById('mobile-open-place-holder').style.height="2vh";
    document.getElementById('mobile-toggler').src="files/img/default/icons/sandwich-menu.svg"

}
