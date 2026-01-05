
document.addEventListener('DOMContentLoaded', function () {

    function $(id) { return document.getElementById(id); }
    function escapeHtml(s) {
      return String(s)
        .replace(/&/g,'&amp;')
        .replace(/</g,'&lt;')
        .replace(/>/g,'&gt;');
    }

    const title = $('site-title') || $('site-title-login');
    const hidden = $('hidden-text');
    if (title && hidden) {
      hidden.style.display = 'none';
      function toggleHidden() {
        hidden.style.display = (hidden.style.display === 'block') ? 'none' : 'block';
      }
      title.addEventListener('click', toggleHidden);
      title.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleHidden(); }
      });
    }
  
    const loginForm = $('login-form');
    const loginResult = $('login-result');
    if (loginForm && loginResult) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const user = $('user') ? $('user').value.trim() : '';
        loginResult.textContent = 'Simulované přihlášení pro ' + (user || '(bez jména)') + '.';
      });
    }

    const form = $('application-form');
    if (!form) return;
  
    const range = $('quadratic-range');
    const rangeValue = $('range-value');
    const email = $('email');
    const email2 = $('email2');
    const emailWarning = $('email-warning');
    const result = $('result');
  
    if (range && rangeValue) {
      rangeValue.textContent = range.value;
      range.addEventListener('input', function () {
        rangeValue.textContent = range.value;
      });
    }
  
    function checkEmails() {
      if (!email || !email2 || !emailWarning) return true;
      if (!email.value || !email2.value) {
        emailWarning.hidden = true;
        return true;
      }
      const ok = email.value.trim().toLowerCase() === email2.value.trim().toLowerCase();
      emailWarning.hidden = ok;
      return ok;
    }
    if (email) email.addEventListener('input', checkEmails);
    if (email2) email2.addEventListener('input', checkEmails);
 
    form.addEventListener('submit', function (e) {
      e.preventDefault();
  
      if (!form.reportValidity()) {
        if (result) result.textContent = 'Formulář obsahuje chyby, oprav je prosím.';
        return;
      }
      if (!checkEmails()) {
        if (result) result.textContent = 'E‑maily se neshodují — opravit před odesláním.';
        return;
      }
  
      try {
        const action = (form.getAttribute('action') || '').toLowerCase();
        if (action.includes('formsubmit.co')) {
          if (result) result.textContent = 'Odesílám přihlášku na formsubmit.co…';
 
          form.submit();
          return;
        }
      } catch (err) {

      }
  
      const fd = new FormData(form);
      const entries = [];
      for (const [k, v] of fd.entries()) {
        if (k === 'testImage' && v && v.name) {
          entries.push(`${k}: ${v.name} (obr. nahrán)`);
        } else {
          entries.push(`${k}: ${v}`);
        }
      }
      const grouped = {};
      for (const line of entries) {
        const idx = line.indexOf(':');
        const key = line.slice(0, idx);
        const val = line.slice(idx + 2);
        grouped[key] = grouped[key] ? grouped[key] + ', ' + val : val;
      }
      const summaryLines = Object.keys(grouped).map(k => `${k}: ${grouped[k]}`);
      const bodyText = summaryLines.join('\n');
  
      const recip = (email && email.value) ? email.value.trim() : '';
      const subject = 'Přihláška do Klubu pokročilé akademické reflexe';
      const mailto = `mailto:${encodeURIComponent(recip)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  
    });
  });