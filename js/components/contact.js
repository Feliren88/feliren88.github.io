(function () {
  'use strict';

  var TO_EMAIL = 'vickyfeliren@gmail.com';

  /* 1. One-click copy email button in hero */
  var copyBtn = document.getElementById('ct-copy');
  var copyStatus = document.getElementById('ct-copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || TO_EMAIL;
      if (typeof window.vfTrackSignal === 'function') {
        window.vfTrackSignal('email_copy_click', { page_path: window.location.pathname });
      }
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        copyStatus.textContent = 'Email address: ' + email;
        return;
      }
      navigator.clipboard.writeText(email).then(function () {
        copyStatus.textContent = 'Email address copied to clipboard.';
        copyBtn.textContent = 'Copied';
        window.setTimeout(function () {
          copyBtn.textContent = 'Copy email';
          copyStatus.textContent = '';
        }, 2600);
      }).catch(function () {
        copyStatus.textContent = 'Email address: ' + email;
      });
    });
  }

  /* 2. Structured opportunity enquiry composer */
  var form = document.getElementById('ct-enquiry-form');
  if (!form) return;

  var typeSelect = document.getElementById('ct-opp-type');
  var nameInput = document.getElementById('ct-name');
  var orgInput = document.getElementById('ct-org');
  var emailInput = document.getElementById('ct-email');
  var timelineInput = document.getElementById('ct-timeline');
  var budgetWrap = document.getElementById('ct-budget-wrap');
  var budgetSelect = document.getElementById('ct-budget');
  var briefInput = document.getElementById('ct-brief');
  var errorEl = document.getElementById('ct-form-error');
  var statusEl = document.getElementById('ct-form-status');
  var copyEnquiryBtn = document.getElementById('ct-copy-enquiry');

  function syncBudgetVisibility() {
    if (!budgetWrap || !typeSelect) return;
    var val = typeSelect.value;
    var showCommercial = (val === 'consulting' || val === 'venture');
    budgetWrap.hidden = !showCommercial;
  }

  /* Apply URL parameters (?type=consulting&topic=forecasting-decision-intelligence&case=...) */
  try {
    var params = new URLSearchParams(window.location.search);
    var preType = params.get('type');
    var preTopic = params.get('topic');
    var preCase = params.get('case');
    if (preType && typeSelect) {
      var matchingOpt = typeSelect.querySelector('option[value="' + preType.replace(/[^a-z0-9_-]/gi, '') + '"]');
      if (matchingOpt) typeSelect.value = matchingOpt.value;
    }
    if (briefInput && !briefInput.value) {
      if (preTopic) {
        briefInput.value = 'Enquiring regarding ' + preTopic.replace(/-/g, ' ') + '.\n\nContext: ';
      } else if (preCase) {
        briefInput.value = 'Following up after reading your "' + preCase.replace(/-/g, ' ') + '" case study.\n\nContext: ';
      }
    }
  } catch (e) {}

  syncBudgetVisibility();
  if (typeSelect) {
    typeSelect.addEventListener('change', syncBudgetVisibility);
  }

  /* Pathway buttons smoothly select the opportunity type in the composer */
  document.querySelectorAll('[data-select-opportunity]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var chosen = btn.getAttribute('data-select-opportunity');
      if (typeSelect && chosen) {
        typeSelect.value = chosen;
        syncBudgetVisibility();
      }
      var target = document.getElementById('enquiry-composer');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (nameInput) nameInput.focus();
    });
  });

  function validateForm() {
    var nameVal = (nameInput.value || '').trim();
    var briefVal = (briefInput.value || '').trim();
    var emailVal = (emailInput.value || '').trim();

    nameInput.removeAttribute('aria-invalid');
    briefInput.removeAttribute('aria-invalid');
    emailInput.removeAttribute('aria-invalid');

    if (!nameVal) {
      errorEl.textContent = 'Please enter your name so I know whom to reply to.';
      errorEl.hidden = false;
      nameInput.setAttribute('aria-invalid', 'true');
      nameInput.focus();
      return false;
    }
    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errorEl.textContent = 'Please enter a valid reply email address or leave the email field blank.';
      errorEl.hidden = false;
      emailInput.setAttribute('aria-invalid', 'true');
      emailInput.focus();
      return false;
    }
    if (!briefVal) {
      errorEl.textContent = 'Please add a short description of the role, project, or question you would like to discuss.';
      errorEl.hidden = false;
      briefInput.setAttribute('aria-invalid', 'true');
      briefInput.focus();
      return false;
    }
    errorEl.textContent = '';
    errorEl.hidden = true;
    return true;
  }

  function composeMessage() {
    var selectedOpt = typeSelect.options[typeSelect.selectedIndex];
    var oppLabel = selectedOpt ? selectedOpt.text : 'Opportunity Enquiry';
    var baseSubject = (selectedOpt && selectedOpt.getAttribute('data-subject')) || oppLabel;
    var nameVal = (nameInput.value || '').trim();
    var orgVal = (orgInput.value || '').trim();
    var emailVal = (emailInput.value || '').trim();
    var timelineVal = (timelineInput.value || '').trim();
    var budgetVal = (!budgetWrap.hidden && budgetSelect) ? (budgetSelect.value || '').trim() : '';
    var briefVal = (briefInput.value || '').trim();

    var subject = baseSubject + (orgVal ? ' — ' + orgVal : ' — ' + nameVal);
    var lines = [
      'Hi Vicky,',
      '',
      briefVal,
      '',
      '---',
      'Name: ' + nameVal
    ];
    if (orgVal) lines.push('Organisation: ' + orgVal);
    if (emailVal) lines.push('Reply email: ' + emailVal);
    lines.push('Pathway: ' + oppLabel);
    if (timelineVal) lines.push('Timeline: ' + timelineVal);
    if (budgetVal) lines.push('Scope: ' + budgetVal);

    return {
      opportunityType: typeSelect.value,
      subject: subject,
      body: lines.join('\n')
    };
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) return;
    var msg = composeMessage();
    if (typeof window.vfTrackSignal === 'function') {
      window.vfTrackSignal('opportunity_enquiry_action', {
        method: 'mailto',
        opportunity_type: msg.opportunityType
      });
    }
    var mailtoUrl = 'mailto:' + TO_EMAIL +
      '?subject=' + encodeURIComponent(msg.subject) +
      '&body=' + encodeURIComponent(msg.body);
    statusEl.textContent = 'Opening your email client addressed to ' + TO_EMAIL + '. If no mail app opens, click "Copy formatted message" to paste into webmail or LinkedIn.';
    window.location.href = mailtoUrl;
  });

  if (copyEnquiryBtn) {
    copyEnquiryBtn.addEventListener('click', function () {
      if (!validateForm()) return;
      var msg = composeMessage();
      var fullCopy = 'To: ' + TO_EMAIL + '\nSubject: ' + msg.subject + '\n\n' + msg.body;
      if (typeof window.vfTrackSignal === 'function') {
        window.vfTrackSignal('opportunity_enquiry_action', {
          method: 'copy_clipboard',
          opportunity_type: msg.opportunityType
        });
      }
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        statusEl.textContent = 'Send to ' + TO_EMAIL + ' with subject "' + msg.subject + '".';
        return;
      }
      navigator.clipboard.writeText(fullCopy).then(function () {
        statusEl.textContent = 'Formatted message and recipient (' + TO_EMAIL + ') copied to clipboard.';
      }).catch(function () {
        statusEl.textContent = 'Send to ' + TO_EMAIL + ' with subject "' + msg.subject + '".';
      });
    });
  }
}());
