/*!
 * Jocrong Mascot v4.0 - maskot ayam pixel-art interaktif (tanpa dependensi, tanpa 3D)
 * Berkedip acak + kepala punya pose sendiri: mendongak, menunduk, menoleh kiri/kanan
 * (dan diagonal) mengikuti kursor / sentuhan. Gerakan bertahap ala animasi pixel-art.
 *
 * Pasang:  <script src="jocrong-mascot.js"></script>
 * Opsi (atribut data-* pada tag script):
 *   data-size="180"              lebar maskot (px)
 *   data-position="center"       center (default) | bottom-right | bottom-left | top-right | top-left | inline
 *   data-target="#kotak"         (opsional) elemen tempat maskot dipasang (inline)
 *   data-offset="16"             jarak dari tepi layar (px)
 *   data-manual                  jangan auto-pasang (pakai JocrongMascot.mount sendiri)
 * Via JS:  var m = JocrongMascot.mount('#kotak', {size: 200}); m.blink(); m.destroy();
 */
(function (root) {
  'use strict';
  var A = {"head": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAooAAAMdCAMAAAArvqfxAAAAkFBMVEXY1tOxsK1qGR/eMDslHBvEwbyWHiVgX15DQT7DvrqCgX2Bfny/wL1APUB/gICAfoDkMUB/gH4/QD+/vsDAv8B+foC5uroIBgb78+zQJzOzHSq2IS3Hx8cWFRUuCQspKCepqKjy7OdwFBpWVVSRGiJJDBCYl5dnZmY3NjbkKTd4d3ZJSEbFHSxWEhWJiIaKFh0mL7JYAAAAMHRSTlP/////////////////////////////AP////////////////////////////////9x1S2CAAAeH0lEQVR42u3dB4OiyKJAYbVt7d256SVtkgFREdP//3ePYAAlSgEFnPPuuzt9d3amp/vbIhVVgxmRFA34EhAUiaBIUCSCIkGRCIoERSIoEhSJoEhQJIIiQZEIigRFIigSFImgSFAkgiJBkQiKRFAkKBJBkaBIBEWCIhEUCYpEUCQoEkGRoEgERYIiERQJikRQ7G66gKBI5SGudmKCIpVrZRtisndQpDKD4n4uKkeHIpWguIEiFBkVoUhQhCIUoUgJFKdQhCKXLVAkKEIRilAkKEKxNxQHUKQSQRGK3aPIAZqgCMXWt4IiFOuco51G8QhFKNbAMOsdAvcLzjNoKNZyImjHd9zc29tQhGKbLknytIciJbUs7mk7Gm2325EZ7XqGItVM8XpQYjpcoUh1U3z6+3K7/9iEItVM0VRigyJBEYpQhCJBEYpQDF+2QJGgCEUoQhGKHaDIM2iqnuLr05bbOnbLcJshFCmpcXGKVsjf7a+aW3RUtC/+4p7D4SpUxyRCsWKK522483l7fpn4oIUoWt7PWfhFf5XjUP/fzi+CDMVKKS40JX+HxBNEe+VO/56xLDzNnpO00wej93NFtSBF94QwnuIMipRe+OxtZqedCpYbFaFI93ZHO7Xl0raNchRHSRT/OYMiPfrsTT0xo+IRivTsZ25AEYoyZDdG0XAp6lCkJ8U5FKEow30cu9FzRSgSFKEIRSiSZOeKUKRZyQlgBSkmT1K0oUjlKC4W2c+g3Rlh978kUtxwX5GKU9xevSy3yUTT8khUtaBXisf9dO/lXFZQpEerZaFD8sHr63AoQdHYDWYdnZoIxVooTpRCpYyKO71XX2Eoij5AXwtT1JIozqBIJUbFghQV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", "base": "data:image/png;base64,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hKJQlFAUihKKQlFCUShKKApFCUWhKKEoFCUUhaKEolCUUBSKEooSikJRQlEoSigKRQlFoSihKBQlFIWihKJQlFAUihKKQlFCUShKKEooCkUJRaEooSgUJRSFooSiUJRQFIoSikJRQlEoSigKRQlFoSihKBQlFCUUhaKEolCUUBSKEopCUUJRKEooCkUJRaEooSgUJRSFooSiUJRQlFAUihKKQlFCUShKKApFCUWhKKEoFCUUhaKEolCUUBSKEopCUUJRQlEoSigKRQlFoSihKBQlFIWihKJQlFAUihKKQlFCUShKKApFCUUJRaEooSgUJRSFooSiUJRQFIoSikJRQlEoSigKRQlFoSihKBQlFIWihKKEolCUUBSKEopCUUJRKEooCkUJRaEooSgUJRSFooSiUKx0/X48GEatDT3fte/aDw8Pd/Pa7XYwrf32M3ed7tK/E/ablezz1xm2epPv7T/tybc3a/4Nzf86+aH90fzX/pN8BHfPmz6xVreDIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiiiiiiCKKKKKIIooooogiisdNcSJxNN7wqYat4fYtHKygGBwFxbxf5RDFnQyK43AjxaCZjIBvJaPhm79g9tNBu3l3rBS7D82gGWypueJnUCyfYhyPelsoNqes5hth1Zg4GRXD46SYf1QMUSx//9zdTHE0pRisojj7+4RiD0UUC1McDbvRNoqzQbH5ZVA8eor5jhUDFHczKvbGaSiu3iZznMdMMUCxGg1Gw3GUm+L7tkERxax1Pn9IcbJzTmqdBMVgmWJrSjEIyqd4l3zQi6G4guKg2+19NG5tC8UcFKPRcLGBUXGFxH7UylQyYv6sO8Xyz6CXP8RBB8UvFOMwy2c47ef2TXy0FG/3QvFgx46VpnidFeJLFKNYlGIPxSIUuz9//hzEcf+1nYpi62gpNlE81A46ZYMMm/g4bodYQfEZxaOguP6qc50oNlE8BoppN3H7WCkO8/6nUCxcnPrju242s1A8zqstKB4DxX62UfHzloleq0mxtzRnimKlKYbToh+pMc0ohoujTUKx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", "beak": "data:image/png;base64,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", "meta": {"w": 650, "h": 797, "eyeL": [36.923, 47.679, 4.923, 6.901], "eyeR": [61.077, 47.679, 4.769, 6.901], "beak": [45.231, 49.686, 11.692, 6.399], "neck": 63.614, "headW": 650}};
  var M = A.meta;
  var EYE = '#080606';

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function box(r, extra) {
    return 'position:absolute;left:' + r[0] + '%;top:' + r[1] + '%;width:' + r[2] + '%;height:' + r[3] + '%;' + (extra || '');
  }

  function mount(target, opts) {
    opts = opts || {};
    var size = opts.size || 180;
    var pos = opts.position || 'inline';
    var offset = opts.offset == null ? 16 : opts.offset;
    var host = typeof target === 'string' ? document.querySelector(target) : target;

    var el = document.createElement('div');
    el.className = 'jocrong-mascot';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Maskot Jocrong');
    var css = 'position:' + (pos === 'inline' ? 'relative' : 'fixed') + ';width:' + size + 'px;aspect-ratio:' + M.w + '/' + M.h +
      ';pointer-events:none;user-select:none;-webkit-user-select:none;z-index:2147483000;';
    if (pos === 'center') {
      css += 'left:50%;top:50%;transform:translate(-50%,-50%);';
    } else if (pos !== 'inline') {
      css += (pos.indexOf('bottom') > -1 ? 'bottom:' : 'top:') + offset + 'px;' + (pos.indexOf('right') > -1 ? 'right:' : 'left:') + offset + 'px;';
    }
    el.style.cssText = css;

    var fill = 'position:absolute;left:0;top:0;width:100%;height:100%;';
    var pix = 'image-rendering:crisp-edges;image-rendering:pixelated;display:block;';
    el.innerHTML =
      '<img data-k="base" alt="" draggable="false" src="' + A.base + '" style="' + fill + pix + 'will-change:transform;">' +
      '<div data-k="head" style="' + fill + 'will-change:transform;transform-origin:50% ' + M.neck + '%;">' +
        '<img alt="" draggable="false" src="' + A.head + '" style="' + fill + pix + '">' +
        '<div data-k="eyeL" style="' + box(M.eyeL, 'background:' + EYE + ';') + '"></div>' +
        '<div data-k="eyeR" style="' + box(M.eyeR, 'background:' + EYE + ';') + '"></div>' +
        '<img data-k="beak" alt="" draggable="false" src="' + A.beak + '" style="' + box(M.beak, pix) + '">' +
      '</div>';
    (host || document.body).appendChild(el);

    var q = function (k) { return el.querySelector('[data-k=' + k + ']'); };
    var base = q('base'), head = q('head'), eyeL = q('eyeL'), eyeR = q('eyeR'), beak = q('beak');

    var reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var tx = 0, ty = 0;                       // pose target (-1..1), sudah dibulatkan bertahap
    var px = 0, py = 0, vx = 0, vy = 0;       // pose sekarang + kecepatan (pegas)
    var blinkAmt = 1;                         // 1 = mata terbuka, 0.1 = tertutup
    var raf = 0, alive = true, timers = [];

    function onMove(e) {
      if (reduce) return;
      var p = e.touches ? e.touches[0] : e;
      if (!p) return;
      var r = el.getBoundingClientRect();
      var dx = p.clientX - (r.left + r.width * 0.5);
      var dy = p.clientY - (r.top + r.height * 0.45);
      var range = Math.max(140, Math.min(root.innerWidth, root.innerHeight) * 0.3);
      var x = dx / range, y = dy / range;
      var len = Math.sqrt(x * x + y * y);
      if (len > 1) { x /= len; y /= len; }
      // tahap-tahap pose (ala frame pixel-art): 0, 1/3, 2/3, 1
      var snap = function (v) { return (v < 0 ? -1 : 1) * Math.round(Math.abs(v) * 3) / 3; };
      tx = snap(x); ty = snap(y);
    }
    function onLeave() { tx = 0; ty = 0; }
    root.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('touchmove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    var s = size / M.w; // px layar per px sprite
    function frame() {
      if (!alive) return;
      // pegas: ada sedikit membal saat berganti pose
      vx = vx * 0.68 + (tx - px) * 0.22; px += vx;
      vy = vy * 0.68 + (ty - py) * 0.22; py += vy;

      var h = px;                               // + kanan
      var up = Math.max(0, -py), dn = Math.max(0, py);
      var ah = Math.abs(h);

      // KEPALA: mendongak = kepala naik & sedikit memendek (leher memanjang); menunduk = turun
      var hy = (-up * 14 + dn * 14) * s;
      var hx = h * 11 * s;
      var hsy = 1 - up * 0.09 - dn * 0.06;
      var hsx = 1 - ah * 0.05;
      var rot = h * 3 + (h * -up * 2);
      head.style.transform = 'translate(' + hx.toFixed(2) + 'px,' + hy.toFixed(2) + 'px) rotate(' + rot.toFixed(2) + 'deg) scale(' + hsx.toFixed(3) + ',' + hsy.toFixed(3) + ')';
      base.style.transform = 'translate(' + (h * 2 * s).toFixed(2) + 'px,0)';

      // WAJAH: mata & paruh bergeser lebih jauh dari kepala; ukuran mata TIDAK diubah (supaya tidak rusak)
      var ex = h * 30 * s;
      var ey = (-up * 26 + dn * 28) * s;
      // ukuran mata tidak diubah saat melirik (hanya saat berkedip), supaya tidak aneh/hilang
      var eyeT = 'translate(' + ex.toFixed(2) + 'px,' + ey.toFixed(2) + 'px) scaleY(' + blinkAmt + ')';
      eyeL.style.transform = eyeT;
      eyeR.style.transform = eyeT;
      // paruh paling dekat ke penonton: bergeser paling jauh, mendongak = naik & memipih
      var bx = h * 32 * s, bY = (-up * 32 + dn * 16) * s;
      beak.style.transform = 'translate(' + bx.toFixed(2) + 'px,' + bY.toFixed(2) + 'px) scale(' + (1 - ah * 0.12).toFixed(3) + ',' + (1 - up * 0.3).toFixed(3) + ')';
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    function blink(done) {
      blinkAmt = 0.1;
      timers.push(setTimeout(function () { blinkAmt = 1; if (done) done(); }, 110));
    }
    function loop() {
      if (!alive) return;
      timers.push(setTimeout(function () {
        blink(function () {
          if (Math.random() < 0.22) timers.push(setTimeout(function () { blink(); }, 160)); // kedip ganda
          loop();
        });
      }, rand(2200, 5800)));
    }
    loop();

    return {
      el: el,
      blink: function () { blink(); },
      destroy: function () {
        alive = false; cancelAnimationFrame(raf);
        timers.forEach(clearTimeout);
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('touchmove', onMove);
        document.removeEventListener('mouseleave', onLeave);
        el.remove();
      }
    };
  }

  root.JocrongMascot = { mount: mount };

  // Auto-pasang dari tag <script>
  var tag = document.currentScript;
  if (tag && !tag.hasAttribute('data-manual')) {
    var go = function () {
      var t = tag.getAttribute('data-target');
      mount(t || document.body, {
        size: +tag.getAttribute('data-size') || 180,
        position: t ? 'inline' : (tag.getAttribute('data-position') || 'center'),
        offset: tag.hasAttribute('data-offset') ? +tag.getAttribute('data-offset') : 16
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
})(window);
