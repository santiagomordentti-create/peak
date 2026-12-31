/* Firma del footer: "la pieza que viaja".
   Al llegar al final de la página, una pieza de la marca baja sola y se ubica en la firma.
   Corre una vez por carga. Sin JS o con movimiento reducido, la firma ya se ve terminada. */
(function () {
  function iniciar(firma) {
    var pieza = document.getElementById('firma-pieza');
    var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (quieto.matches || !pieza.animate || !('IntersectionObserver' in window)) return;
    var anim = null;
    firma.classList.add('espera');
    function terminar() {
      io.disconnect();
      if (anim) { anim.onfinish = null; anim.cancel(); anim = null; }
      firma.classList.remove('espera', 'viaja');
      var punto = document.getElementById('cta-punto');
      if (punto) { punto.style.transition = 'opacity .8s ease 1s'; punto.style.opacity = 1; }
    }
    var io = new IntersectionObserver(function (es) {
      if (!es[es.length - 1].isIntersecting) return;
      io.disconnect();
      var p = pieza.getBoundingClientRect(), W = document.documentElement.clientWidth;
      // Distancia desde un punto de la pantalla hasta el lugar final. Si el título ya no se ve, entra desde arriba.
      function desde(x, y) { return { x: x - (p.left + p.width / 2), y: Math.max(y, -40) - (p.top + p.height / 2) }; }
      firma.classList.add('viaja');
      // El punto verde del título cae, rebota y queda como punto final del nombre
      var punto = document.getElementById('cta-punto'), r = punto.getBoundingClientRect(), lado = p.width;
      var tam = r.height * 0.13, o = desde(r.left + r.width / 2, r.bottom - r.height * 0.2);
      var m = function (x, y, k, g) { return 'translate(' + x + 'px,' + y + 'px) rotate(' + g + 'deg) scale(' + k + ')'; };
      var k0 = Math.max(tam / lado, 1.6), cae = 'cubic-bezier(.5,0,.9,.6)', sube = 'cubic-bezier(.1,.6,.5,1)';
      punto.style.transition = 'none'; punto.style.opacity = 0;
      anim = pieza.animate([
        { transform: m(o.x, o.y, k0, 0), easing: cae },
        { transform: m(o.x * 0.55, -6, Math.max(k0 * 0.8, 1.6), 180), offset: 0.36, easing: sube },
        { transform: m(o.x * 0.32, -120, Math.max(k0 * 0.6, 1.5), 300), offset: 0.55, easing: cae },
        { transform: m(o.x * 0.14, -3, 1.4, 450), offset: 0.73, easing: sube },
        { transform: m(o.x * 0.05, -34, 1.2, 540), offset: 0.86, easing: cae },
        { transform: m(0, 0, 1, 720) }
      ], { duration: 2000 });
      anim.onfinish = terminar;
    }, { threshold: 0.7 });
    io.observe(firma);
    if (quieto.addEventListener) quieto.addEventListener('change', function () { if (quieto.matches) terminar(); });
  }
  // La página la arma support.js, así que el footer puede aparecer después de este script
  function buscar() {
    var f = document.getElementById('firma');
    if (!f || f.closest('x-dc') || !document.getElementById('cta-punto')) return false; // <x-dc> es la plantilla, todavía no la página
    iniciar(f);
    return true;
  }
  if (!buscar()) {
    var mo = new MutationObserver(function () { if (buscar()) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
