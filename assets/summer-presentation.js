(function () {
    var deck = document.querySelector('.summer-deck');
    var slides = Array.from(deck.querySelectorAll('.summer-slide'));
    var controls = deck.querySelector('.summer-controls');
    var previous = document.getElementById('slide-previous');
    var next = document.getElementById('slide-next');
    var fullscreen = document.getElementById('present-fullscreen');
    var picker = document.getElementById('slide-picker');
    var current = 0;
    function show(index) {
        current = Math.max(0, Math.min(index, slides.length - 1));
        slides.forEach(function (slide, i) { slide.hidden = i !== current; });
        picker.value = String(current);
        previous.disabled = current === 0;
        next.disabled = current === slides.length - 1;
        document.getElementById('slide-count').textContent = (current + 1) + ' / ' + slides.length;
    }
    controls.hidden = false;
    picker.addEventListener('change', function () { show(Number(picker.value)); });
    previous.addEventListener('click', function () { show(current - 1); });
    next.addEventListener('click', function () { show(current + 1); });
    document.addEventListener('keydown', function (event) {
        if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault(); show(current + (event.key === 'ArrowRight' ? 1 : -1));
        }
    });
    if (deck.requestFullscreen) {
        fullscreen.hidden = false;
        fullscreen.addEventListener('click', function () {
            var action = document.fullscreenElement ? document.exitFullscreen() : deck.requestFullscreen();
            action.catch(function () { fullscreen.textContent = 'Use browser full screen'; });
        });
        document.addEventListener('fullscreenchange', function () { fullscreen.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
    }
    show(0);
})();
