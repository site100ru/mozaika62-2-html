document.addEventListener("DOMContentLoaded", function () {
	const popup = document.getElementById("cucinaPopup");
	const btnClose = document.getElementById("cucinaPopupClose");
	const btnDismiss = document.getElementById("cucinaPopupDismiss");
	const HIDE_DURATION = 12 * 60 * 60 * 1000; // 12 часов в мс

	// На страницах Cucina попапа «Мы являемся официальным представителем Cucina» нет
	if (!popup) return;

	function shouldShow() {
		const lastClosed = localStorage.getItem("cucinaPopupLastClosed");
		if (!lastClosed) return true;
		return Date.now() - parseInt(lastClosed) > HIDE_DURATION;
	}

	function closePopup() {
		popup.classList.remove("active");
		localStorage.setItem("cucinaPopupLastClosed", Date.now().toString());
	}

	// Показываем через 15 сек если нужно
	if (shouldShow()) {
		const isFirstVisit = !localStorage.getItem("cucinaPopupSeen");
		const delay = isFirstVisit ? 15 * 1000 : 0;

		// Фиксируем что уже был первый показ
		localStorage.setItem("cucinaPopupSeen", "1");

		setTimeout(function () {
			popup.classList.add("active");
		}, delay);
	}

	// Закрытие крестиком
	btnClose.addEventListener("click", closePopup);

	// Закрытие «Не интересует»
	btnDismiss.addEventListener("click", closePopup);
});

function callbackButtonClick() {
	let formBtn = document.getElementById("formBtn").style.top;

	if (formBtn == "0px" || formBtn == 0) {
		document.getElementById("callbackBtn").style.animation = "none";
		document.getElementById("btnIco").style.animation = "change2 linear .5s";
		document.getElementById("btnIco").style.webkitAnimation = "change2 linear .5s";
		document.getElementById("btnIco").style.webkitTransition = "transform 1s ease-in-out";

		document.getElementById("btnIco").style.webkitTransform = "rotate(180deg)";
		document.getElementById("btnIco").style.transform = "rotate(180deg)";

		document.getElementById("btnIco").style.backgroundImage = "url(img/ico/callback-button-close.png)";
		document.getElementById("btnIco").style.backgroundPosition = "center";
		document.getElementById("btnIco").style.backgroundRepeat = "no-repeat";

		document.getElementById("btnIco").style.webkitBackgroundSize = "cover";
		document.getElementById("btnIco").style.backgroundSize = "cover";

		document.getElementById("formBtn").style.top = "-60px";
		document.getElementById("formBtn").style.opacity = "1";

		document.getElementById("phoneBtn").style.top = "-120px";
		document.getElementById("phoneBtn").style.opacity = "1";

		document.getElementById("whatsappBtn").style.top = "-180px";
		document.getElementById("whatsappBtn").style.opacity = "1";

		document.getElementById("telegramBtn").style.top = "-240px";
		document.getElementById("telegramBtn").style.opacity = "1";

		document.getElementById("maxBtn").style.top = "-300px";
		document.getElementById("maxBtn").style.opacity = "1";
	} else {
		document.getElementById("callbackBtn").style.animation = "waves linear 2s infinite";
		document.getElementById("btnIco").style.animation = "change linear 16s infinite";
		document.getElementById("btnIco").style.webkitTransition = "transform 1s ease-in-out";
		document.getElementById("btnIco").style.webkitAnimation = "change linear 16s infinite";
		document.getElementById("btnIco").style.transform = "rotate(180deg)";
		document.getElementById("btnIco").style.webkitTransform = "rotate(180deg)";
		document.getElementById("btnIco").style.backgroundImage = "url(img/ico/callback-button-ico.png)";
		document.getElementById("btnIco").style.backgroundPosition = "center";
		document.getElementById("btnIco").style.backgroundRepeat = "no-repeat";

		document.getElementById("btnIco").style.webkitBackgroundSize = "cover";
		document.getElementById("btnIco").style.backgroundSize = "cover";

		document.getElementById("formBtn").style.top = "0px";
		document.getElementById("formBtn").style.opacity = "0";

		document.getElementById("phoneBtn").style.top = "0px";
		document.getElementById("phoneBtn").style.opacity = "0";

		document.getElementById("whatsappBtn").style.top = "0px";
		document.getElementById("whatsappBtn").style.opacity = "0";

		document.getElementById("telegramBtn").style.top = "0px";
		document.getElementById("telegramBtn").style.opacity = "0";

		document.getElementById("maxBtn").style.top = "0px";
		document.getElementById("maxBtn").style.opacity = "0";
	}
}

// Закрыть мобильное меню после перехода по якорю 
document.addEventListener("click", function (e) {
	var link = e.target.closest('.navbar-collapse a[href^="#"]');
	if (!link || !window.bootstrap) return;
	var menu = link.closest(".navbar-collapse.show");
	if (menu) bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
});

var telMask = document.getElementsByClassName("telMask");
var im = new Inputmask("+7 (999) 999-99-99", { showMaskOnHover: false });
im.mask(telMask);

document.addEventListener("submit", function (e) {
	e.preventDefault();
	var form = e.target;
	form.reset();
	var modal = form.closest(".modal");
	if (modal && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modal).hide();
	alert("Спасибо! Заявка отправлена.");
});
