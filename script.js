// ===== State =====
let currentStep = 1;
const totalSteps = 3;
const formData = { email: '', password: '', fullname: '', avatar: null, avatarDataUrl: '' };

// ===== DOM References =====
const formCard = document.getElementById('formCard');
const panels = document.querySelectorAll('.step-panel');
const stepIndicators = document.querySelectorAll('.step-indicator');
const connectors = document.querySelectorAll('.step-connector');

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const fullnameInput = document.getElementById('fullname');
const avatarInput = document.getElementById('avatar');

const passwordToggle = document.getElementById('passwordToggle');
const strengthSegments = document.querySelectorAll('.strength-segment');
const strengthTextEl = document.getElementById('password-strength-text');
const strengthBar = document.querySelector('.strength-bar');

const avatarPreview = document.getElementById('avatarPreview');
const avatarImage = document.getElementById('avatarImage');
const avatarPlaceholder = document.getElementById('avatarPlaceholderIcon');

// ===== Mouse-tracking glow on card =====
let mouseGlowActive = false;

formCard.addEventListener('mousemove', (e) => {
    const rect = formCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    formCard.style.setProperty('--mouse-x', x + 'px');
    formCard.style.setProperty('--mouse-y', y + 'px');

    if (!mouseGlowActive) {
        formCard.classList.add('mouse-active');
        mouseGlowActive = true;
    }
});

formCard.addEventListener('mouseleave', () => {
    formCard.classList.remove('mouse-active');
    mouseGlowActive = false;
});

// ===== Floating Particles =====
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#4f8aff', '#a78bfa', '#34d399', '#22d3ee', '#6b7a94'];
    for (let i = 0; i < 28; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = (Math.random() * 100) + '%';
        const size = Math.random() * 3 + 1.5;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.animationDuration = (Math.random() * 12 + 8) + 's';
        p.style.animationDelay = (Math.random() * 12) + 's';
        container.appendChild(p);
    }
}
createParticles();

// ===== Step Navigation =====
function goToStep(targetStep, direction) {
    if (targetStep < 1 || targetStep > totalSteps) return;
    if (targetStep === currentStep) return;

    const currentPanel = document.getElementById('step-' + currentStep);
    const targetPanel = document.getElementById('step-' + targetStep);

    // Determine animation classes based on direction
    const exitClass = direction === 'forward' ? 'exit-left' : 'exit-right';
    const enterClass = direction === 'forward' ? '' : 'enter-right';

    // Animate current panel out
    currentPanel.classList.add(exitClass);

    setTimeout(function () {
        // Clean up and hide current panel
        currentPanel.classList.remove('active', exitClass, 'enter-right');
        currentPanel.setAttribute('aria-hidden', 'true');

        // Show and animate target panel in
        targetPanel.classList.add('active');
        if (enterClass) {
            targetPanel.classList.add(enterClass);
            // Clean up enter animation class after it plays
            setTimeout(function () {
                targetPanel.classList.remove(enterClass);
            }, 600);
        }
        targetPanel.setAttribute('aria-hidden', 'false');

        // Update progress indicators
        updateProgressIndicators(targetStep);

        // Manage focus — move to the new step heading for screen readers & keyboard users
        var heading = targetPanel.querySelector('.step-title');
        if (heading) {
            heading.setAttribute('tabindex', '-1');
            heading.focus();
            // Remove tabindex after focus so it doesn't interfere with normal tab order
            heading.addEventListener('blur', function handler() {
                heading.removeAttribute('tabindex');
                heading.removeEventListener('blur', handler);
            });
        }

        currentStep = targetStep;

        // Populate review data when arriving at step 3
        if (targetStep === 3) {
            populateReview();
        }
    }, 350);
}

function updateProgressIndicators(step) {
    stepIndicators.forEach(function (ind) {
        var s = parseInt(ind.dataset.step);
        ind.classList.remove('active', 'completed');
        var circleSpan = ind.querySelector('.step-circle span');

        if (s < step) {
            ind.classList.add('completed');
            circleSpan.innerHTML = '<i class="fa-solid fa-check" style="font-size:16px;"></i>';
        } else if (s === step) {
            ind.classList.add('active');
            circleSpan.textContent = s;
        } else {
            circleSpan.textContent = s;
        }
    });

    connectors.forEach(function (conn) {
        var parts = conn.dataset.connector.split('-');
        var from = parseInt(parts[0]);
        if (step > from) {
            conn.classList.add('filled');
        } else {
            conn.classList.remove('filled');
        }
    });
}

// ===== Validation Helpers =====
function showError(inputEl, errorEl, message) {
    if (inputEl) {
        inputEl.classList.add('error');
        inputEl.classList.remove('valid');
        inputEl.setAttribute('aria-invalid', 'true');
    }
    var span = errorEl.querySelector('span');
    span.textContent = message;
    errorEl.classList.add('visible');
}

function clearError(inputEl, errorEl) {
    if (inputEl) {
        inputEl.classList.remove('error');
        inputEl.removeAttribute('aria-invalid');
    }
    errorEl.classList.remove('visible');
}

function markValid(inputEl, errorEl) {
    if (inputEl) {
        inputEl.classList.remove('error');
        inputEl.classList.add('valid');
        inputEl.removeAttribute('aria-invalid');
    }
    errorEl.classList.remove('visible');
}

// ===== Field Validators =====
function validateEmail() {
    var val = emailInput.value.trim();
    var errorEl = document.getElementById('email-error');
    if (!val) {
        showError(emailInput, errorEl, 'Email address is required.');
        return false;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(val)) {
        showError(emailInput, errorEl, 'Please enter a valid email address.');
        return false;
    }
    markValid(emailInput, errorEl);
    return true;
}

function validatePassword() {
    var val = passwordInput.value;
    var errorEl = document.getElementById('password-error');
    if (!val) {
        showError(passwordInput, errorEl, 'Password is required.');
        return false;
    }
    if (val.length < 8) {
        showError(passwordInput, errorEl, 'Password must be at least 8 characters.');
        return false;
    }
    markValid(passwordInput, errorEl);
    return true;
}

function validateFullname() {
    var val = fullnameInput.value.trim();
    var errorEl = document.getElementById('fullname-error');
    if (!val) {
        showError(fullnameInput, errorEl, 'Full name is required.');
        return false;
    }
    if (val.length < 2) {
        showError(fullnameInput, errorEl, 'Name must be at least 2 characters.');
        return false;
    }
    markValid(fullnameInput, errorEl);
    return true;
}

// ===== Password Strength =====
function checkPasswordStrength(pwd) {
    var score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return Math.min(score, 4);
}

function updateStrengthIndicator(pwd) {
    var score = checkPasswordStrength(pwd);
    var labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
    var classes = ['', 'weak', 'medium', 'medium', 'strong'];
    var colors = ['', 'var(--error)', 'var(--accent-secondary)', 'var(--accent-secondary)', 'var(--success)'];

    strengthSegments.forEach(function (seg) {
        var idx = parseInt(seg.dataset.seg);
        seg.className = 'strength-segment';
        if (idx <= score && pwd.length > 0) {
            seg.classList.add(classes[score]);
        }
    });

    // Update ARIA value
    if (strengthBar) {
        strengthBar.setAttribute('aria-valuenow', score);
    }

    if (pwd.length > 0) {
        strengthTextEl.textContent = labels[score];
        strengthTextEl.style.color = colors[score];
    } else {
        strengthTextEl.textContent = '';
    }
}

// ===== Password Toggle =====
passwordToggle.addEventListener('click', function () {
    var isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    passwordToggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    passwordToggle.querySelector('i').className = isPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
});

// ===== Avatar Upload & Preview =====
avatarInput.addEventListener('change', function (e) {
    var file = e.target.files[0];
    var errorEl = document.getElementById('avatar-error');

    if (!file) return;

    // Validate file type
    var validTypes = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
        showError(null, errorEl, 'Please upload a PNG, JPG, GIF, or WebP image.');
        avatarPreview.classList.add('error-state');
        return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        showError(null, errorEl, 'File size must be under 5MB.');
        avatarPreview.classList.add('error-state');
        return;
    }

    // Clear any previous errors and show preview
    clearError(null, errorEl);
    avatarPreview.classList.remove('error-state');
    formData.avatar = file;

    var reader = new FileReader();
    reader.onload = function (ev) {
        formData.avatarDataUrl = ev.target.result;
        avatarImage.src = ev.target.result;
        avatarImage.style.display = 'block';
        avatarPlaceholder.style.display = 'none';
        avatarPreview.classList.add('has-image');
        avatarPreview.setAttribute('aria-label', 'Avatar preview: image uploaded');
    };
    reader.readAsDataURL(file);
});

// Make the file-upload label keyboard accessible
var fileUploadBtn = document.querySelector('.file-upload-btn');
fileUploadBtn.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        avatarInput.click();
    }
});

// ===== Populate Review =====
function populateReview() {
    document.getElementById('reviewEmail').textContent = formData.email || emailInput.value.trim();
    document.getElementById('reviewName').textContent = formData.fullname || fullnameInput.value.trim();

    var thumb = document.getElementById('reviewAvatarThumb');
    var avatarVal = document.getElementById('reviewAvatar');

    if (formData.avatarDataUrl) {
        thumb.src = formData.avatarDataUrl;
        thumb.style.display = 'block';
        avatarVal.textContent = formData.avatar ? formData.avatar.name : 'Uploaded';
    } else {
        thumb.style.display = 'none';
        avatarVal.textContent = 'Not uploaded';
    }
}

// ===== Save step data =====
function saveStepData() {
    formData.email = emailInput.value.trim();
    formData.password = passwordInput.value;
    formData.fullname = fullnameInput.value.trim();
}

// ===== Toast Notifications =====
function showToast(message, type) {
    var container = document.getElementById('toastContainer');
    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    var icon = type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check';
    toast.innerHTML = '<i class="fa-solid ' + icon + '" aria-hidden="true"></i> ' + message;
    container.appendChild(toast);

    setTimeout(function () {
        toast.style.animation = 'toastOut 0.4s ease forwards';
        setTimeout(function () {
            if (toast.parentNode) toast.remove();
        }, 400);
    }, 3200);
}

// ===== Confetti =====
function launchConfetti() {
    var container = document.getElementById('confettiContainer');
    var colors = ['#4f8aff', '#a78bfa', '#34d399', '#22d3ee', '#fb7185', '#ffffff'];
    for (var i = 0; i < 90; i++) {
        var piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = (Math.random() * 100) + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        var size = Math.random() * 8 + 4;
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.animationDuration = (Math.random() * 2.5 + 2) + 's';
        piece.style.animationDelay = (Math.random() * 0.6) + 's';
        container.appendChild(piece);
        (function (p) {
            setTimeout(function () { if (p.parentNode) p.remove(); }, 5000);
        })(piece);
    }
}

// ===== Button Handlers =====
document.getElementById('step1Next').addEventListener('click', function () {
    var emailValid = validateEmail();
    var passValid = validatePassword();
    if (emailValid && passValid) {
        saveStepData();
        goToStep(2, 'forward');
    } else {
        showToast('Please fix the errors above to continue.', 'error');
    }
});

document.getElementById('step2Back').addEventListener('click', function () {
    saveStepData();
    goToStep(1, 'backward');
});

document.getElementById('step2Next').addEventListener('click', function () {
    var nameValid = validateFullname();
    if (nameValid) {
        saveStepData();
        goToStep(3, 'forward');
    } else {
        showToast('Please enter your name to continue.', 'error');
    }
});

document.getElementById('step3Back').addEventListener('click', function () {
    goToStep(2, 'backward');
});

document.getElementById('step3Submit').addEventListener('click', function () {
    var btn = document.getElementById('step3Submit');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Creating...';

    setTimeout(function () {
        // Hide step 3
        var step3 = document.getElementById('step-3');
        step3.classList.remove('active');
        step3.setAttribute('aria-hidden', 'true');

        // Show success screen
        var successScreen = document.getElementById('successScreen');
        successScreen.classList.add('active');

        // Mark all steps as completed
        stepIndicators.forEach(function (ind) {
            ind.classList.remove('active');
            ind.classList.add('completed');
            ind.querySelector('.step-circle span').innerHTML = '<i class="fa-solid fa-check" style="font-size:16px;"></i>';
        });
        connectors.forEach(function (c) { c.classList.add('filled'); });

        launchConfetti();
        showToast('Account created successfully!', 'success');

        // Focus success heading
        var title = document.getElementById('success-title');
        title.setAttribute('tabindex', '-1');
        title.focus();
    }, 1500);
});

// ===== Real-time validation on blur =====
emailInput.addEventListener('blur', function () {
    if (emailInput.value.trim()) validateEmail();
});

passwordInput.addEventListener('blur', function () {
    if (passwordInput.value) validatePassword();
});

passwordInput.addEventListener('input', function () {
    updateStrengthIndicator(passwordInput.value);
    // Re-validate if currently in error state
    if (passwordInput.classList.contains('error') && passwordInput.value.length >= 8) {
        validatePassword();
    }
});

fullnameInput.addEventListener('blur', function () {
    if (fullnameInput.value.trim()) validateFullname();
});

// Clear errors on new input
emailInput.addEventListener('input', function () {
    if (emailInput.classList.contains('error')) {
        clearError(emailInput, document.getElementById('email-error'));
    }
});

fullnameInput.addEventListener('input', function () {
    if (fullnameInput.classList.contains('error')) {
        clearError(fullnameInput, document.getElementById('fullname-error'));
    }
});

// ===== Keyboard: Enter to advance =====
emailInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        passwordInput.focus();
    }
});

passwordInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('step1Next').click();
    }
});

fullnameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('step2Next').click();
    }
});

// ===== Initialize =====
updateProgressIndicators(1);
updateStrengthIndicator('');