const menuBtn = document.getElementById('menu-btn');
const sideNav = document.getElementById('side-nav');

function closeMenu() {
  sideNav.style.left = '-220px';
  document.body.classList.remove('menu-open');
}

function toggleMenu() {
  if (sideNav.style.left === '0px') {
    closeMenu();
  } else {
    sideNav.style.left = '0px';
    document.body.classList.add('menu-open');
  }
}

menuBtn.addEventListener('click', toggleMenu);

// Close menu when clicking outside of it
document.addEventListener('click', (e) => {
  if (sideNav.style.left === '0px' && !sideNav.contains(e.target) && !menuBtn.contains(e.target)) {
    closeMenu();
  }
});

let lastScroll = 0;
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > lastScroll) {
    header.style.top = '-70px';
  } else {
    header.style.top = '0';
  }
  lastScroll = currentScroll;
});

const carousel = document.getElementById('carousel');
const images = carousel.querySelectorAll('img');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const indicators = document.getElementById('indicators');
let currentIndex = 0;

function updateCarousel() {
  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
  indicators.querySelectorAll('span').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

images.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.addEventListener('click', () => {
    currentIndex = i;
    updateCarousel();
  });
  indicators.appendChild(dot);
});
updateCarousel();

prev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateCarousel();
});

next.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateCarousel();
});



// section for services
function showSection(id) {
    document.querySelectorAll('.section')
        .forEach(sec => sec.classList.remove('active'));
    
    document.getElementById(id).classList.add('active');
}


