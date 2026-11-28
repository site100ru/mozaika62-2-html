/**
 * Скрипты страниц Cucina (cucina.html, archive-kitchen-cat.html)
 * Видео салона: запуск по кнопке, кнопка прячется во время воспроизведения.
 */
document.addEventListener("DOMContentLoaded", function () {
	document.querySelectorAll(".nd-cvideo").forEach(function (box) {
		var video = box.querySelector("video");
		var play = box.querySelector(".nd-cvideo__play");

		play.addEventListener("click", function () {
			video.controls = true;
			video.play();
		});

		video.addEventListener("play", function () {
			box.classList.add("is-playing");
		});

		video.addEventListener("pause", function () {
			box.classList.remove("is-playing");
		});
	});
});

/**
 * Фото в каруселях «О фабрике»: лупа при наведении, по клику — модалка во весь экран
 * со всеми фото этой карусели, начиная с текущего.
 */
document.addEventListener("DOMContentLoaded", function () {
	var lightbox = document.getElementById("nd-lightbox");
	if (!lightbox || !window.bootstrap) return;

	var inner = lightbox.querySelector(".carousel-inner");
	var slider = lightbox.querySelector(".carousel");
	var indicators = lightbox.querySelector(".carousel-indicators");

	document.querySelectorAll(".nd-cabout__slider").forEach(function (gallery) {
		var images = gallery.querySelectorAll(".carousel-item img");

		images.forEach(function (img, index) {
			img.addEventListener("click", function () {
				inner.innerHTML = "";
				indicators.innerHTML = "";
				images.forEach(function (source, i) {
					var item = document.createElement("div");
					item.className = "carousel-item h-100" + (i === index ? " active" : "");
					var big = document.createElement("img");
					big.src = source.src;
					big.alt = source.alt;
					big.className = "nd-lightbox__img";
					item.appendChild(big);
					inner.appendChild(item);

					var dot = document.createElement("button");
					dot.type = "button";
					dot.setAttribute("data-bs-target", "#nd-lightbox-slides");
					dot.setAttribute("data-bs-slide-to", i);
					dot.setAttribute("aria-label", "Фото " + (i + 1));
					if (i === index) dot.className = "active";
					indicators.appendChild(dot);
				});
				bootstrap.Carousel.getOrCreateInstance(slider, { interval: false });
				bootstrap.Modal.getOrCreateInstance(lightbox).show();
			});
		});
	});
});
