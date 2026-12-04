// Mobile menu + image lightbox
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () { menu.classList.add('open'); });
    menu.querySelector('.close').addEventListener('click', function () { menu.classList.remove('open'); });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll('.single-image a'))
    .concat(Array.prototype.slice.call(document.querySelectorAll('.gallery a')).sort(function (a, b) {
      return (parseInt(a.style.order) || 0) - (parseInt(b.style.order) || 0);
    }));
  if (!links.length) return;
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous">&#8249;</button>' +
    '<img alt=""><button class="lb-next" aria-label="Next">&#8250;</button>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), i = 0;
  function show(n) {
    i = (n + links.length) % links.length;
    img.src = links[i].href;
    img.alt = links[i].querySelector('img').alt;
    lb.classList.add('open');
  }
  function close() { lb.classList.remove('open'); }
  links.forEach(function (a, n) {
    a.addEventListener('click', function (e) { e.preventDefault(); show(n); });
  });
  lb.querySelector('.lb-close').onclick = close;
  lb.querySelector('.lb-prev').onclick = function (e) { e.stopPropagation(); show(i - 1); };
  lb.querySelector('.lb-next').onclick = function (e) { e.stopPropagation(); show(i + 1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
