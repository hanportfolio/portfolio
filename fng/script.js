const items = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

items.forEach(function (item) {
  observer.observe(item);
});

const header = document.querySelector('.header');

function checkScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}

window.addEventListener('scroll', checkScroll);
checkScroll();

const menuBtn = document.querySelector('.menu-btn');

if (menuBtn) {
  menuBtn.addEventListener('click', function () {
    const isOpen = header.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      header.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', false);
    });
  });
}

if (location.hash.indexOf('#pro') === 0) {
  const pick = document.querySelector(location.hash);
  const prosPage = document.querySelector('.pros-page');
  if (pick && prosPage) {
    pick.checked = true;
    prosPage.scrollIntoView();
  }
}
