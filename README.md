````md
# 🚀 Accessible Multi-Step Signup Form

A fully interactive, client-side **3-step signup flow**  
(**Account → Profile → Confirm**) built with **Vanilla HTML, CSS, and JavaScript**.

This project features a modern **blue glassmorphic UI**, smooth step animations, real-time validation, and strong **Accessibility (A11y)** support to ensure it is usable for everyone.

## 📌 Table of Contents
- ✨ Features  
- ♿ Accessibility (A11y) Implementation  
  - 🧭 Semantic Structure & Navigation  
  - 📝 Form & Input Accessibility  
  - 🔄 Dynamic Content & State Management  
  - 🎯 Focus Management  
  - ⌨ Keyboard Navigation  
  - 🎨 Visual & Motion Accommodations  
- 🛠 Tech Stack  
- 🚀 How to Run  


# ✨ Features
✅ **3-Step Flow**  
Account (**Email + Password**) → Profile (**Name + Avatar**) → Review & Confirm

✅ **State Retention**  
Input values stay saved when moving between steps.

✅ **Real-Time Validation**  
HTML5 + JavaScript validation with inline error messages and password strength meter.

✅ **Client-Side Image Preview**  
Upload avatar with file size/type checks and instant preview.

✅ **Smooth Animations**  
Directional slide transitions, floating particles, card glow effects, and confetti celebration on success.

✅ **Responsive Design**  
Works on **Mobile, Tablet, and Desktop**.


# ♿ Accessibility (A11y) Implementation
This project follows **WCAG 2.1 guidelines** for screen readers, keyboard users, and visual clarity.

## 🧭 Semantic Structure & Navigation
### 🔹 Skip Link
The first focusable element is:
> Skip to signup form

Allows keyboard users to bypass decorative content quickly.
### 🔹 Landmark Roles

Uses semantic HTML:
- `<main>`
- `<nav>`
- `<section>`
- `<form role="form">`

The form is connected to a hidden heading using:

```html
aria-labelledby="form-heading"
````

### 🔹 Step Grouping
Each step uses:
<section role="group">


Connected to its heading so screen readers know the current step.
### 🔹 Decorative Content Hidden

Background shapes, icons, particles, and visual effects use:
aria-hidden="true"


So screen readers ignore unnecessary visuals.
## 📝 Form & Input Accessibility
### 🔹 Proper Labels
Every input has:
<label for="id">

### 🔹 Required Fields
Required inputs include:
aria-required="true"

### 🔹 Helper Text & Errors
Inputs connect to hints/errors using:
aria-describedby=""

Example:
aria-describedby="password-error password-strength-text"

### 🔹 Password Toggle
Uses a real button:
<button>

Updates label dynamically:
* Show Password
* Hide Password

### 🔹 File Upload
Uses hidden file input with clickable label.
Keyboard support for:

* Enter
* Space

Includes hint text via:
aria-describedby="avatar-hint"

## 🔄 Dynamic Content & State Management
### 🔹 Hidden Panels

Inactive steps use:

```html
display: none;
aria-hidden="true"
```

Active step uses:

```html
aria-hidden="false"
```

### 🔹 Error Announcements

Errors use:

```html
role="alert"
aria-live="assertive"
```

Screen readers instantly announce errors.

### 🔹 Invalid Inputs

Failed fields receive:

```html
aria-invalid="true"
```

### 🔹 Password Strength Bar

Uses:

```html
role="progressbar"
aria-valuenow
aria-valuemin
aria-valuemax
```

---

## 🎯 Focus Management

### 🔹 Step Change Focus

When changing step, focus moves automatically to new heading.

Temporary:

```html
tabindex="-1"
```

Used for accessible focus.

### 🔹 Success Screen

After final submit, focus moves to success message title.

---

## ⌨ Keyboard Navigation

✅ Fully usable by keyboard only.

### Supported Actions:

* **Tab** → Move fields
* **Shift + Tab** → Backward
* **Enter** → Continue / Activate
* **Space** → Upload button

### Focus Visibility

All focusable items show clear outline:

```css
2px solid var(--accent)
```

---

## 🎨 Visual & Motion Accommodations

### 🔹 High Contrast Colors

* ❌ Error = Rose `#fb7185`
* 🔵 Active = Blue `#4f8aff`
* ✅ Success = Emerald `#34d399`

### 🔹 Reduced Motion Support

Uses:

```css
@media (prefers-reduced-motion: reduce)
```

Disables animations for motion-sensitive users.

### 🔹 Not Color Only

Errors and states are shown using:

* Icons
* Text
* ARIA alerts

Not color alone.

---

# 🛠 Tech Stack

### 🌐 Frontend

* HTML5
* CSS3
* Vanilla JavaScript (ES5 / ES6)

### 🎨 CSS Features

* CSS Variables
* Flexbox
* Keyframes
* Glassmorphism
* Responsive Design
* prefers-reduced-motion

### 📂 JavaScript Features

* DOM Manipulation
* State Management
* Validation
* File API Preview

### 🔗 External Assets

* Google Fonts (**Space Grotesk**, **Sora**)
* Font Awesome 6 Icons

---

# 🚀 How to Run

### 1️⃣ Download / Clone Project

```bash
git clone your-project-link
```

### 2️⃣ Open Folder in VS Code

### 3️⃣ Run File

Open:

```text
index.html
```

in browser

OR use **Live Server Extension**

---

# 📁 File Structure

```text
project-folder/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

# 👨‍💻 Author

S. Ali Raza

---

# ⭐ Final Note
This project demonstrates:

* Frontend Development
* UI/UX Design
* Accessibility Standards
* JavaScript Logic
* Modern Form Validation


