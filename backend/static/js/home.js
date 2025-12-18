
function safeGet(id) {
  return document.getElementById(id) || null;
}

document.getElementById('logo').addEventListener('click', () => {
  window.location.href = '/';   // корень сайта = главная
});

(function () {
  // Если на странице нет #slideImage — пропускаем всю секцию
  const slideImage = document.getElementById('slideImage');
  const captionEl = document.querySelector('.slider__caption');

  if (!slideImage) return;

  const slides = [
    { img: "/static/media/Rectangle 20.png", caption: "Книга ручной работы “Глаз солнца”" },
    { img: "/static/media/вов 1.png", caption: "World of Warcraft: Dragonblight”" }
  
  ];

  let current = 0;

  function updateSlide() {
    const s = slides[current];
    if (!s) return;
    slideImage.src = s.img;
    if (captionEl) captionEl.textContent = s.caption;
  }


  window.nextSlide = function () {
    current = (current + 1) % slides.length;
    updateSlide();
  };

  window.prevSlide = function () {
    current = (current - 1 + slides.length) % slides.length;
    updateSlide();
  };

  // начальное состояние
  updateSlide();
})();


(function () {
  const track = safeGet('worksTrack');
  if (!track) return;

  let position = 0;
  const step = 330; 

  window.nextWork = function () {
    // ширина контента и окна
    const trackWidth = track.scrollWidth;
    const windowWidth = track.parentElement ? track.parentElement.clientWidth : 0;
    // ограничение: не уйти дальше правого края
    const maxTranslate = Math.min(0, windowWidth - trackWidth);
    position = Math.max(position - step, maxTranslate);
    track.style.transform = `translateX(${position}px)`;
  };

  window.prevWork = function () {
    position = Math.min(position + step, 0);
    track.style.transform = `translateX(${position}px)`;
  };
})();


(function () {

  const positions = {};

  window.nextSlide = function (id) {
    const el = safeGet(id);
    if (!el) return;
    if (positions[id] === undefined) positions[id] = 0;

    const step = 350;
    const trackWidth = el.scrollWidth;
    const windowWidth = el.parentElement ? el.parentElement.clientWidth : 0;
    const maxTranslate = Math.min(0, windowWidth - trackWidth);

    positions[id] = Math.max(positions[id] - step, maxTranslate);
    el.style.transform = `translateX(${positions[id]}px)`;
  };

  window.prevSlide = function (id) {
    const el = safeGet(id);
    if (!el) return;
    if (positions[id] === undefined) positions[id] = 0;

    const step = 350;
    positions[id] = Math.min(positions[id] + step, 0);
    el.style.transform = `translateX(${positions[id]}px)`;
  };
})();

document.addEventListener('DOMContentLoaded', function () {

});
