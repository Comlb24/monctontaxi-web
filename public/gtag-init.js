window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'G-9L6S4YBB0P');

// Count taps on call, text and booking links. GA adds the page address itself.
// A tap is not proof of a call, a sent text or a finished booking.
document.addEventListener('click', function (e) {
  var link = e.target instanceof Element && e.target.closest('a[href]');
  if (!link) return;

  var name =
    link.protocol === 'tel:' ? 'call_tap' :
    link.protocol === 'sms:' ? 'text_tap' :
    link.hostname === 'book.monctontaxi.com' ? 'book_tap' : null;
  if (!name) return;

  // Links outside header, main and footer are in the phone-only bar at the bottom.
  var area = link.closest('header, main, footer');
  gtag('event', name, { link_area: area ? area.tagName.toLowerCase() : 'mobile_bar' });
});
