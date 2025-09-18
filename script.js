// Smooth scrolling for navigation
document.querySelectorAll('.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
        // Close mobile menu if open
        if (window.innerWidth <= 768) {
            document.querySelector('.nav-list').classList.remove('active');
        }
    });
});

// Intersection Observer for section animations
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    observer.observe(section);
});

// Add scrolled class to header on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Toggle mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');

menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
});

// Image click to enlarge functionality for all sections
const modal = document.getElementById('image-modal');
const modalGallery = document.querySelector('.modal-gallery');
const closeModal = document.getElementsByClassName('close')[0];

document.querySelectorAll('.clickable-image').forEach(image => {
    image.addEventListener('click', function(e) {
        e.stopPropagation();
        modalGallery.innerHTML = '';
        const img = document.createElement('img');
        img.src = this.src;
        img.alt = this.alt;
        img.onload = () => console.log(`Image loaded: ${this.src}`);
        img.onerror = () => console.error(`Failed to load image: ${this.src}`);
        modalGallery.appendChild(img);
        modal.style.display = 'block';
    });
});

document.querySelectorAll('.research-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (!e.target.classList.contains('clickable-image')) {
            const images = card.querySelectorAll('.research-images img');
            modalGallery.innerHTML = '';
            images.forEach(img => {
                const newImg = document.createElement('img');
                newImg.src = img.src;
                newImg.alt = img.alt;
                newImg.onload = () => console.log(`Image loaded: ${img.src}`);
                newImg.onerror = () => console.error(`Failed to load image: ${img.src}`);
                modalGallery.appendChild(newImg);
            });
            modal.style.display = 'block';
        }
    });
});

closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});