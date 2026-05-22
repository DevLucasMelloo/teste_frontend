// MENU MOBILE

const menuBtn = document.querySelector('.menu-mobile');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});


// SLIDER SPLIDE

new Splide('.splide', {
    type: 'loop',
    autoplay: true,
    interval: 3000,
}).mount();