/* Pixel de Meta (Facebook / Instagram) para Fusion 222.
   PENDIENTE: pega aquí el ID de tu pixel (Administrador de eventos de Meta > Orígenes de datos).
   Mientras esté vacío, este archivo no carga nada.
   Mide: PageView en cada visita y Lead cada vez que alguien abre WhatsApp para cotizar
   (el envío de /formulario también manda un Lead desde la propia página). */
(function () {
  var PIXEL_ID = '';
  if (!PIXEL_ID) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a) fbq('track', 'Lead', { content_name: location.pathname === '/usa' ? 'whatsapp_usa' : location.pathname === '/formulario' ? 'whatsapp_formulario' : 'whatsapp_mx' });
  }, true);
})();
