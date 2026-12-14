/* =========================================================
   스크롤 모션 (모든 페이지 공통)
   class="reveal" 이 붙은 요소가 화면에 들어오면
   class="show" 를 붙여서 아래에서 위로 나타나게 해요.
   ========================================================= */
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


/* =========================================================
   헤더 배경 (모든 페이지 공통)
   맨 위에선 투명, 스크롤을 조금이라도 내리면 class="scrolled" 를 붙여 배경이 생겨요.
   ========================================================= */
const header = document.querySelector('.header');

function checkScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}

window.addEventListener('scroll', checkScroll);
checkScroll();


/* =========================================================
   모바일 메뉴 (☰ 버튼)
   버튼을 누르면 header 에 class="open" 을 붙였다 뗐다 해요.
   메뉴 글자를 누르면 메뉴가 닫혀요.
   ========================================================= */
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


/* =========================================================
   Professionals 페이지
   메인에서 사진을 누르면 주소 끝에 #pro1~#pro5 가 붙어서 와요.
   그 번호의 사람을 골라 놓고, 프로필 위치로 내려가요.
   ========================================================= */
if (location.hash.indexOf('#pro') === 0) {
  const pick = document.querySelector(location.hash);
  const prosPage = document.querySelector('.pros-page');
  if (pick && prosPage) {
    pick.checked = true;
    prosPage.scrollIntoView();
  }
}
