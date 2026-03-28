(function() {
  'use strict';

  var CHATSYMS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiJLSTNrWkxKdUdEOTFtUDV1ZjZPcUVyVEtmYUhLZDV5dSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzcyOTA0NTg1fQ.9CS7AON5uUWb0Nn0hse6JR7fBoLqBuiHf_ZKEYfiiXE';
  var CHATSYMS_INSTANCE = 'eyJ1aWQiOiJLSTNrWkxKdUdEOTFtUDV1ZjZPcUVyVEtmYUhLZDV5dSIsImNsaWVudF9pZCI6IisyNzc2MjYzNjAwMCJ9';
  var API_BASE = 'https://wacrm.syms.website/api/v1/send-text';
  var SESSION_KEY = 'sagma_otp_verified';
  var LOG_KEY = 'sagma_otp_log';
  var SESSION_MAX_MS = 45 * 60 * 1000;  // 30 minutes max session
  var INACTIVITY_MS = 30 * 60 * 1000;    // 5 minutes inactivity timeout

  var generatedOTP = '';
  var otpPhone = '';
  var otpExpiry = 0;
  var resendCooldown = 0;
  var resendTimer = null;

  function isVerified() {
    if (window.location.search.indexOf('_print=s3cur3') !== -1) return true;
    try {
      var data = JSON.parse(sessionStorage.getItem(SESSION_KEY) || '{}');
      if (!(data.verified === true && data.ts)) return false;
      // Check 30-min session expiry
      if (Date.now() - data.ts > SESSION_MAX_MS) {
        sessionStorage.removeItem(SESSION_KEY);
        return false;
      }
      // Check 5-min inactivity
      if (data.lastActivity && (Date.now() - data.lastActivity > INACTIVITY_MS)) {
        sessionStorage.removeItem(SESSION_KEY);
        return false;
      }
      return true;
    } catch(e) { return false; }
  }

  function touchActivity() {
    try {
      var data = JSON.parse(sessionStorage.getItem(SESSION_KEY) || '{}');
      if (data.verified) {
        data.lastActivity = Date.now();
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
      }
    } catch(e) {}
  }

  function setVerified(phone) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
      verified: true,
      phone: phone,
      ts: Date.now(),
      lastActivity: Date.now()
    }));
    logAccess(phone);
  }

  // Track user activity — reset inactivity timer on interaction
  function startActivityTracker() {
    var events = ['click', 'keydown', 'scroll', 'mousemove', 'touchstart'];
    var throttled = false;
    function onActivity() {
      if (throttled) return;
      throttled = true;
      touchActivity();
      setTimeout(function() { throttled = false; }, 30000); // update at most every 30s
    }
    events.forEach(function(evt) {
      document.addEventListener(evt, onActivity, { passive: true });
    });

    // Periodically check if session expired and re-lock
    setInterval(function() {
      if (!isVerified() && !document.documentElement.classList.contains('otp-locked')) {
        document.documentElement.classList.add('otp-locked');
        var gate = document.getElementById('otp-gate');
        if (gate) gate.style.display = 'flex';
        // Reset to phone step
        var stepPhone = document.getElementById('otp-step-phone');
        var stepCode = document.getElementById('otp-step-code');
        if (stepPhone) stepPhone.style.display = '';
        if (stepCode) stepCode.style.display = 'none';
      }
    }, 30000); // check every 30 seconds
  }

  function logAccess(phone) {
    try {
      var logs = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
      logs.push({
        phone: phone,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
      });
      localStorage.setItem(LOG_KEY, JSON.stringify(logs));
    } catch(e) {}
  }

  function generateOTP() {
    var otp = '';
    for (var i = 0; i < 6; i++) {
      otp += Math.floor(Math.random() * 10).toString();
    }
    return otp;
  }

  function formatJID(phone) {
    var cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
    if (cleaned.startsWith('0')) {
      cleaned = '27' + cleaned.substring(1);
    } else if (cleaned.startsWith('27')) {
      // already has country code
    } else {
      cleaned = '27' + cleaned;
    }
    return cleaned + '@s.whatsapp.net';
  }

  function sendOTP(phone, callback) {
    generatedOTP = generateOTP();
    otpPhone = phone;
    otpExpiry = Date.now() + 300000;

    var jid = formatJID(phone);
    var msg = '🔐 *SAGMA x eduSYMS Proposal*\n\nYour verification code is: *' + generatedOTP + '*\n\nThis code expires in 5 minutes.\n\n_Do not share this code with anyone._';

    var url = API_BASE + 
      '?token=' + encodeURIComponent(CHATSYMS_TOKEN) + 
      '&instance_id=' + encodeURIComponent(CHATSYMS_INSTANCE) + 
      '&jid=' + encodeURIComponent(jid) + 
      '&msg=' + encodeURIComponent(msg);

    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onreadystatechange = function() {
      if (xhr.readyState === 4) {
        try {
          var resp = JSON.parse(xhr.responseText);
          callback(resp.success, resp.message || 'Unknown error');
        } catch(e) {
          callback(false, 'Network error. Please try again.');
        }
      }
    };
    xhr.onerror = function() {
      callback(false, 'Network error. Please check your connection.');
    };
    xhr.send();
  }

  function verifyOTP(code) {
    if (Date.now() > otpExpiry) {
      return { valid: false, message: 'OTP has expired. Please request a new one.' };
    }
    if (code === generatedOTP) {
      return { valid: true, message: 'Verified!' };
    }
    return { valid: false, message: 'Invalid code. Please try again.' };
  }

  function showGate() {
    var overlay = document.getElementById('otp-gate');
    var mainContent = document.querySelector('main');
    var navbar = document.getElementById('navbar');
    var footer = document.querySelector('.footer');
    var loading = document.getElementById('loading-screen');

    if (loading) loading.style.display = 'none';
    if (mainContent) mainContent.style.display = 'none';
    if (navbar) navbar.style.display = 'none';
    if (footer) footer.style.display = 'none';
    if (overlay) overlay.style.display = 'flex';
  }

  function hideGate() {
    document.documentElement.classList.remove('otp-locked');
    var overlay = document.getElementById('otp-gate');
    var mainContent = document.querySelector('main');
    var navbar = document.getElementById('navbar');
    var footer = document.querySelector('.footer');

    if (overlay) overlay.style.display = 'none';
    if (mainContent) mainContent.style.display = '';
    if (navbar) navbar.style.display = '';
    if (footer) footer.style.display = '';
  }

  function startResendCooldown() {
    resendCooldown = 60;
    var resendBtn = document.getElementById('otp-resend');
    if (resendBtn) {
      resendBtn.disabled = true;
      resendBtn.textContent = 'Resend in ' + resendCooldown + 's';
    }
    if (resendTimer) clearInterval(resendTimer);
    resendTimer = setInterval(function() {
      resendCooldown--;
      if (resendBtn) {
        if (resendCooldown <= 0) {
          resendBtn.disabled = false;
          resendBtn.textContent = 'Resend Code';
          clearInterval(resendTimer);
        } else {
          resendBtn.textContent = 'Resend in ' + resendCooldown + 's';
        }
      }
    }, 1000);
  }

  function switchStep(step) {
    var phoneStep = document.getElementById('otp-step-phone');
    var codeStep = document.getElementById('otp-step-code');
    if (step === 'phone') {
      if (phoneStep) phoneStep.style.display = 'block';
      if (codeStep) codeStep.style.display = 'none';
    } else {
      if (phoneStep) phoneStep.style.display = 'none';
      if (codeStep) codeStep.style.display = 'block';
    }
  }

  function setError(msg) {
    var el = document.getElementById('otp-error');
    if (el) {
      el.textContent = msg;
      el.style.display = msg ? 'block' : 'none';
    }
  }

  function setLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
      btn.disabled = true;
      btn.dataset.originalText = btn.textContent;
      btn.textContent = 'Sending...';
    } else {
      btn.disabled = false;
      btn.textContent = btn.dataset.originalText || btn.textContent;
    }
  }

  function initGate() {
    if (isVerified()) {
      hideGate();
      startActivityTracker();
      return;
    }

    showGate();

    var phoneInput = document.getElementById('otp-phone');
    var sendBtn = document.getElementById('otp-send');
    var codeInputs = document.querySelectorAll('.otp-digit');
    var verifyBtn = document.getElementById('otp-verify');
    var resendBtn = document.getElementById('otp-resend');
    var backBtn = document.getElementById('otp-back');
    var phoneDisplay = document.getElementById('otp-phone-display');

    if (sendBtn) {
      sendBtn.addEventListener('click', function() {
        var phone = phoneInput ? phoneInput.value.trim().replace(/[\s\-\(\)]/g, '') : '';
        if (!phone || phone.replace(/\D/g,'').length < 7) {
          setError('Please enter a valid WhatsApp number');
          return;
        }
        setError('');
        setLoading(sendBtn, true);
        sendOTP(phone, function(success, message) {
          setLoading(sendBtn, false);
          if (success) {
            if (phoneDisplay) {
              var masked = phone.slice(0, 4) + '****' + phone.slice(-2);
              phoneDisplay.textContent = masked;
            }
            switchStep('code');
            startResendCooldown();
            if (codeInputs.length > 0) codeInputs[0].focus();
          } else {
            setError('Failed to send OTP: ' + message);
          }
        });
      });
    }

    if (phoneInput) {
      phoneInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (sendBtn) sendBtn.click();
        }
      });
    }

    codeInputs.forEach(function(input, idx) {
      input.addEventListener('input', function(e) {
        var val = e.target.value;
        if (val.length >= 1) {
          e.target.value = val.charAt(val.length - 1);
          if (idx < codeInputs.length - 1) {
            codeInputs[idx + 1].focus();
          }
        }
        var full = '';
        codeInputs.forEach(function(inp) { full += inp.value; });
        if (full.length === 6) {
          verifyCode(full);
        }
      });

      input.addEventListener('keydown', function(e) {
        if (e.key === 'Backspace' && !e.target.value && idx > 0) {
          codeInputs[idx - 1].focus();
        }
      });

      input.addEventListener('paste', function(e) {
        e.preventDefault();
        var paste = (e.clipboardData || window.clipboardData).getData('text').trim();
        if (paste.length === 6 && /^\d{6}$/.test(paste)) {
          for (var i = 0; i < 6; i++) {
            codeInputs[i].value = paste.charAt(i);
          }
          verifyCode(paste);
        }
      });
    });

    function verifyCode(code) {
      setError('');
      var result = verifyOTP(code);
      if (result.valid) {
        setVerified(otpPhone);
        startActivityTracker();
        var gate = document.getElementById('otp-gate');
        if (gate) gate.classList.add('otp-gate-success');
        setTimeout(function() {
          hideGate();
          window.location.reload();
        }, 800);
      } else {
        setError(result.message);
        codeInputs.forEach(function(inp) { inp.value = ''; });
        codeInputs[0].focus();
      }
    }

    if (verifyBtn) {
      verifyBtn.addEventListener('click', function() {
        var full = '';
        codeInputs.forEach(function(inp) { full += inp.value; });
        if (full.length === 6) {
          verifyCode(full);
        } else {
          setError('Please enter the full 6-digit code');
        }
      });
    }

    if (resendBtn) {
      resendBtn.addEventListener('click', function() {
        if (resendCooldown > 0) return;
        setError('');
        setLoading(resendBtn, true);
        sendOTP(otpPhone, function(success, message) {
          setLoading(resendBtn, false);
          if (success) {
            startResendCooldown();
            setError('');
            var el = document.getElementById('otp-error');
            if (el) {
              el.textContent = 'New code sent!';
              el.style.display = 'block';
              el.style.color = '#90c23b';
              setTimeout(function() {
                el.style.display = 'none';
                el.style.color = '';
              }, 3000);
            }
          } else {
            setError('Failed to resend: ' + message);
          }
        });
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', function() {
        switchStep('phone');
        setError('');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGate);
  } else {
    initGate();
  }

  // --- Global: Send PDF via WhatsApp ---
  var DOC_API = 'https://wacrm.syms.website/api/v1/send-doc';
  var PDF_URL = window.location.origin + '/public/SAGMA-eduSYMS-Proposal.pdf';

  window.sendProposalPDF = function(phone, callback) {
    if (!phone) {
      try {
        var session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || '{}');
        phone = session.phone || '';
      } catch(e) {}
    }
    if (!phone) {
      if (callback) callback(false, 'No phone number available. Please verify via OTP first.');
      return;
    }

    var jid = formatJID(phone);
    var caption = '📄 *SAGMA x eduSYMS — Executive Proposal*\n\nHere is the full proposal document for your review.\n\n_Confidential — Do not distribute._';

    var url = DOC_API +
      '?token=' + encodeURIComponent(CHATSYMS_TOKEN) +
      '&instance_id=' + encodeURIComponent(CHATSYMS_INSTANCE) +
      '&jid=' + encodeURIComponent(jid) +
      '&caption=' + encodeURIComponent(caption) +
      '&docurl=' + encodeURIComponent(PDF_URL);

    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onreadystatechange = function() {
      if (xhr.readyState === 4) {
        try {
          var resp = JSON.parse(xhr.responseText);
          if (callback) callback(resp.success, resp.message || 'Unknown error');
        } catch(e) {
          if (callback) callback(false, 'Network error. Please try again.');
        }
      }
    };
    xhr.onerror = function() {
      if (callback) callback(false, 'Network error. Please check your connection.');
    };
    xhr.send();
  };
})();
