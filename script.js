/* BURGER MENU */
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');

burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    mobileMenu.style.display =
        mobileMenu.classList.contains('open') ? 'flex' : 'none';
});

/* HEADER BG CHANGE */
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const block = document.querySelector(link.getAttribute('href'));
        block.scrollIntoView({ behavior: "smooth" });
        mobileMenu.style.display = "none";
    });
});

/* ANIMATION ON SCROLL */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('show');
    });
});
document.querySelectorAll('.anim').forEach(el => observer.observe(el));

/* MODAL */
const modal = document.querySelector('.modal');
const openBtns = document.querySelectorAll('.openModal');
const closeBtn = document.querySelector('.modalClose');

openBtns.forEach(btn => {
    btn.onclick = () => modal.style.display = 'flex';
});

closeBtn.onclick = () => modal.style.display = 'none';

window.onclick = e => {
    if (e.target === modal) modal.style.display = 'none';
};

/* SLIDER */
let index = 0;
const slides = document.querySelectorAll('.slide');
const slidesContainer = document.querySelector('.slides');

function showSlide(i) {
    if (i >= slides.length) index = 0;
    if (i < 0) index = slides.length - 1;

    slidesContainer.style.transform = `translateX(-${index * 100}%)`;

    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
}

document.querySelector('.next').onclick = () => {
    index++;
    showSlide(index);
};
document.querySelector('.prev').onclick = () => {
    index--;
    showSlide(index);
};

/* AUTO SLIDE */
setInterval(() => {
    index++;
    showSlide(index);
}, 4000);