(function () {
  'use strict';

  // Form endpoint. api/test-drive.php keeps the API key on the server.
  var TEST_DRIVE_ENDPOINT = 'api/test-drive.php';
  var CONTACT_HREF = 'tel:1800123090909';
  // Set to false if the dealer does not offer home test drives.
  var OFFERS_HOME_TEST_DRIVE = true;

  var reasons = [
    { title: 'Distinctive Design', image: 'distinctive-design.png', width: 1004, height: 1004, cutout: false, text: 'Elegant proportions, sculpted lines and a confident road presence.' },
    { title: 'TSI Performance', image: 'engine.png', width: 502, height: 502, cutout: true, text: 'Dynamic performance meets refined everyday driving.' },
    { title: 'Smart Technology', image: 'smart-technology.png', width: 1004, height: 1004, cutout: false, text: 'Intuitive connectivity and technology designed around the driver.' },
    { title: 'Advanced Safety', image: 'advanced-safety.png', width: 1004, height: 1004, cutout: false, text: 'Thoughtful safety features for greater confidence on every journey.' },
    { title: 'Premium Comfort', image: 'premium-comfort.png', width: 1004, height: 1004, cutout: false, text: 'A welcoming cabin and comfort for every journey.' }
  ];
  var views = ['Front three-quarter view', 'Side profile', 'Alternate front view'];
  var shades = [
    { title: 'Green-white', prefix: 'green-white', value: '#a9c9c8' },
    { title: 'White', prefix: 'white', value: '#ffffff' },
    { title: 'Black', prefix: 'black', value: '#161718' },
    { title: 'Red', prefix: 'red', value: '#aa1529' },
    { title: 'Blue', prefix: 'blue', value: '#124a86' },
    { title: 'Steel-grey', prefix: 'steel-grey', value: '#686e73' }
  ];
  var trustPoints = ['Authorised dealer', '5-Star safety'].concat(OFFERS_HOME_TEST_DRIVE ? ['Home test drive in Raipur'] : []);

  // ---------- CTA blocks ----------
  document.querySelectorAll('[data-actions]').forEach(function (slot) {
    var extra = slot.getAttribute('data-actions');
    var row = document.createElement('div');
    row.className = ('flex flex-wrap items-center gap-4 ' + extra).trim();
    row.innerHTML = '<button class="pill pill-primary" data-open-test-drive>Book a Test Drive</button><a class="pill pill-dark" href="' + CONTACT_HREF + '">Contact</a>';
    var list = document.createElement('ul');
    list.className = 'trust-strip' + (extra.indexOf('justify-center') > -1 ? ' justify-center' : '');
    list.setAttribute('aria-label', 'Why book with us');
    trustPoints.forEach(function (p) { var li = document.createElement('li'); li.textContent = p; list.appendChild(li); });
    slot.replaceWith(row, list);
  });

  // ---------- Reasons ----------
  var reasonMenu = document.getElementById('reason-menu');
  var reasonVisual = document.getElementById('reason-visual');
  var reasonCaption = document.getElementById('reason-caption');
  function setReason(i) {
    var r = reasons[i];
    var img = document.createElement('img');
    img.src = 'images/' + r.image; img.alt = r.title; img.width = r.width; img.height = r.height; img.className = 'reason-img';
    // Re-create the node so the entry animation replays.
    var fresh = reasonVisual.cloneNode(false);
    fresh.className = 'reason-visual' + (r.cutout ? '' : ' reason-photo');
    fresh.appendChild(img);
    reasonVisual.replaceWith(fresh); reasonVisual = fresh;
    reasonCaption.textContent = r.text;
    reasonMenu.querySelectorAll('button').forEach(function (b, j) {
      b.setAttribute('aria-pressed', String(i === j));
      b.className = i === j ? 'reason-option active' : 'reason-option';
    });
  }
  reasons.forEach(function (r, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<span>' + String(i + 1).padStart(2, '0') + ' _</span> ' + r.title;
    b.addEventListener('click', function () { setReason(i); });
    reasonMenu.appendChild(b);
  });
  setReason(1);

  // ---------- Colour / view gallery ----------
  var view = 0, shade = 0;
  var swatchBox = document.getElementById('swatches');
  var galleryCar = document.getElementById('gallery-car');
  var galleryStatus = document.getElementById('gallery-status');
  function renderGallery(direction) {
    var s = shades[shade];
    var fresh = galleryCar.cloneNode(false);
    fresh.setAttribute('data-direction', String(direction));
    var img = document.createElement('img');
    img.src = 'images/' + s.prefix + '-' + (view + 1) + '.png';
    img.alt = s.title + ' Škoda Slavia, ' + views[view].toLowerCase();
    img.width = 861; img.height = 361; img.className = 'object-contain';
    fresh.appendChild(img);
    galleryCar.replaceWith(fresh); galleryCar = fresh;
    galleryStatus.textContent = s.title + '. ' + views[view] + '.';
    swatchBox.querySelectorAll('button').forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === shade)); });
  }
  shades.forEach(function (s, i) {
    var b = document.createElement('button');
    b.className = 'swatch'; b.title = s.title;
    b.setAttribute('aria-label', s.title + ' color preview');
    b.setAttribute('aria-pressed', String(i === 0));
    b.innerHTML = '<span style="background-color:' + s.value + '"></span>';
    b.addEventListener('click', function () { shade = i; renderGallery(0); });
    swatchBox.appendChild(b);
  });
  document.querySelectorAll('[data-view]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = Number(b.getAttribute('data-view'));
      view = (view + d + views.length) % views.length;
      renderGallery(d);
    });
  });
  // Preload colour/view images for snappy switching.
  window.addEventListener('load', function () {
    shades.forEach(function (s) { for (var v = 1; v <= 3; v++) { new Image().src = 'images/' + s.prefix + '-' + v + '.png'; } });
  });

  // ---------- Photo carousel ----------
  var photo = 0;
  var track = document.getElementById('photo-track');
  var slides = track.querySelectorAll('.photo-slide');
  var tabs = document.querySelectorAll('#photo-progress button');
  function setPhoto(i) {
    photo = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + photo * 100 + '%)';
    slides.forEach(function (s, j) { if (j === photo) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
    tabs.forEach(function (t, j) { t.classList.toggle('active', j === photo); t.setAttribute('aria-selected', String(j === photo)); });
  }
  document.querySelectorAll('[data-photo]').forEach(function (b) {
    b.addEventListener('click', function () { setPhoto(photo + Number(b.getAttribute('data-photo'))); });
  });
  tabs.forEach(function (t, j) { t.addEventListener('click', function () { setPhoto(j); }); });

  // ---------- Scroll reveal ----------
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute('data-revealed', 'true');
        observer.unobserve(entry.target);
      });
    });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { observer.observe(el); });
  }

  // ---------- Test drive dialog ----------
  var dialog = document.getElementById('test-drive-dialog');
  var form = document.getElementById('test-drive-form');
  var errorBox = document.getElementById('test-drive-error');
  var submitBtn = document.getElementById('test-drive-submit');
  var submitHTML = submitBtn.innerHTML;
  var lastFocus = null;
  var submitting = false;

  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  document.getElementById('test-drive-date').min = today;

  function showError(msg) { errorBox.textContent = msg; errorBox.hidden = !msg; }
  function openDialog() {
    lastFocus = document.activeElement;
    showError('');
    if (!dialog.open) dialog.showModal();
  }
  function closeDialog() {
    dialog.close();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-test-drive]')) openDialog();
  });
  dialog.querySelector('[data-close-dialog]').addEventListener('click', closeDialog);
  dialog.addEventListener('cancel', function (e) { e.preventDefault(); closeDialog(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) closeDialog(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting) return;
    submitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending request...';
    showError('');

    var data = new FormData(form);
    var payload = {};
    data.forEach(function (v, k) { payload[k] = v; });
    payload.offers = data.get('offers') === 'on';

    fetch(TEST_DRIVE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (result) {
          if (!res.ok) throw new Error(result.message || result.detail || result.error || 'Unable to send your request.');
          dialog.close();
          window.location.href = 'thank-you.html';
        });
      })
      .catch(function (err) {
        showError(err && err.message ? err.message : 'Unable to send your request. Please try again.');
        submitting = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitHTML;
      });
  });
})();
