/**
 * Скрипты новой главной (шаблон template-home.php)
 * Файл: js/home.js
 * Подключается в functions.php только на этом шаблоне.
 * Табы, аккордеоны, меню и модалки работают на Bootstrap (data-bs-*), здесь — только то, чего в Bootstrap нет.
 */
document.addEventListener("DOMContentLoaded", function () {
	// Мобильные слайдеры (работы, отзывы, шаги): стрелки прокручивают ленту на одну карточку
	document.querySelectorAll(".scroll-slider").forEach(function (slider) {
		var track = slider.querySelector(".scroll-slider-track");
		var prev = slider.querySelector(".scroll-slider-prev");
		var next = slider.querySelector(".scroll-slider-next");

		// Шаг прокрутки = ширина карточки + промежуток между карточками
		var step = function () {
			var item = track.children[0];
			return item ? item.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
		};

		prev.addEventListener("click", function () {
			track.scrollBy({ left: -step(), behavior: "smooth" });
		});
		next.addEventListener("click", function () {
			track.scrollBy({ left: step(), behavior: "smooth" });
		});
	});

	// Квиз: текст кнопки «Далее» → «Дальше», как в макете (разметка квиза общая с другими страницами)
	document.querySelectorAll('.quiz-section-new input[value="Далее"]').forEach(function (button) {
		button.value = "Дальше";
	});

	// Кнопки «Рассчитать стоимость» (.js-calc): на мобильном открывают квиз поверх страницы, на десктопе — плавно прокручивают к нему
	var quiz = document.querySelector(".nd-quiz");

	// На страницах без квиза (каталог) дальше делать нечего
	if (!quiz) return;

	document.querySelectorAll(".js-calc").forEach(function (link) {
		link.addEventListener("click", function (event) {
			event.preventDefault();
			if (window.matchMedia("(max-width: 991.98px)").matches) {
				quiz.classList.add("is-open");
			} else {
				quiz.scrollIntoView({ behavior: "smooth" });
			}
		});
	});

	// Крестик закрывает квиз, открытый поверх страницы на мобильном
	quiz.querySelector(".nd-quiz-close").addEventListener("click", function () {
		quiz.classList.remove("is-open");
	});
});
