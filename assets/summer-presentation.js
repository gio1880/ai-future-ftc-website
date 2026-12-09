(function () {
    var deck = document.querySelector('.summer-deck');
    var slides = Array.from(deck.querySelectorAll('.summer-slide'));
    var controls = deck.querySelector('.summer-controls');
    var previous = document.getElementById('slide-previous');
    var next = document.getElementById('slide-next');
    var fullscreen = document.getElementById('present-fullscreen');
    var picker = document.getElementById('slide-picker');
    var current = 0;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Moving balls: <circle class="ball" data-path="#id" data-at="s" data-dur="s"> follows a path once per play.
    function place(ball, path, t) {
        var p = path.getPointAtLength(path.getTotalLength() * t);
        ball.setAttribute('cx', p.x); ball.setAttribute('cy', p.y);
    }
    function play(slide) {
        slide.classList.remove('play'); void slide.offsetWidth; slide.classList.add('play');
        var token = (slide._token || 0) + 1; slide._token = token;
        slide.querySelectorAll('.ball').forEach(function (ball) {
            var path = slide.querySelector(ball.dataset.path);
            if (!path || !path.getTotalLength()) return;
            if (reduce) { place(ball, path, 1); return; }
            var at = parseFloat(ball.dataset.at || 0) * 1000, dur = parseFloat(ball.dataset.dur || 2) * 1000, start = null;
            place(ball, path, 0);
            function step(now) {
                if (slide._token !== token) return;
                if (start === null) start = now + at;
                var t = Math.max(0, Math.min(1, (now - start) / dur));
                place(ball, path, t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
                if (t < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        });
    }
    slides.forEach(function (slide) {
        slide.querySelectorAll('.beat-anim, .beat-steps, .chips').forEach(function (el) {
            el.addEventListener('click', function () { play(slide); });
        });
    });
    function show(index) {
        current = Math.max(0, Math.min(index, slides.length - 1));
        slides.forEach(function (slide, i) { slide.hidden = i !== current; });
        slides.forEach(function (slide, i) {
            slide.querySelectorAll('video').forEach(function (v) {
                if (i === current && !reduce) { v.play().catch(function () {}); } else { v.pause(); }
            });
        });
        play(slides[current]);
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
