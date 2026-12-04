// Mobile menu, scroll reveal, filters and form validation.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.nav-links');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  // Reveal is a one-shot CSS animation, so content is visible even without JS.
  document.querySelectorAll('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.parentElement;
      group.querySelectorAll('[data-filter]').forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      var cat = btn.getAttribute('data-filter');
      document.querySelectorAll('[data-cat]').forEach(function (item) {
        var show = cat === 'all' || item.getAttribute('data-cat') === cat;
        item.style.display = show ? '' : 'none';
      });
    });
  });
  document.querySelectorAll('form[data-sample-form]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        var good = field.value.trim() !== '';
        if (field.type === 'email') { good = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value); }
        field.classList.toggle('bad', !good);
        if (!good) { ok = false; }
      });
      var note = form.querySelector('.form-note');
      if (note) { note.textContent = ok ? 'Thanks. Your message has been sent.' : 'Please fill in the highlighted fields.'; }
      if (ok) { form.reset(); }
    });
  });
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
})();
