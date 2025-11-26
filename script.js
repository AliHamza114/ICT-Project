// Product click alert
const products = document.querySelectorAll('.product-card');
products.forEach(product => {
    product.addEventListener('click', () => {
        alert(`You clicked on ${product.querySelector('h3').innerText}`);
    });
});

// Banner Slideshow
const banners = ['images/banner1.jpg','images/banner2.jpg'];
let index = 0;
setInterval(() => {
    const bannerImg = document.getElementById('banner-img');
    index = (index + 1) % banners.length;
    bannerImg.src = banners[index];
}, 3000);

// Contact form submit
const contactForm = document.getElementById('contact-form');
if(contactForm){
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent.');
        contactForm.reset();
    });
}
