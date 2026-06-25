# Quick Customization Guide

## 🎨 Change Brand Color

**File**: `style.css` (line 5)

```css
--accent: #00e5ff;  /* Change this value */
```

Common brand colors:
- Cyan (current): `#00e5ff`
- Electric Purple: `#bf5fff`
- Lime Green: `#00ff41`
- Orange: `#ffaa33`
- Pink: `#ff55ff`

---

## 📧 Update Email Address

**Files**: All 3 pages (`index.html`, `about.html`, `team.html`)

Search for: `editkaro.in@gmail.com`
Replace with: `your-email@example.com`

Also update in:
- `href="mailto:editkaro.in@gmail.com"`
- All footer sections

---

## 📱 Update Phone Number

**File**: `index.html` (look for WhatsApp link)

Search for: `+919999999999`
Replace with: `+YOUR_COUNTRY_CODE_NUMBER`

Format: `+1234567890` (country code + number)

---

## 🎥 Replace YouTube Videos

Each portfolio card in `index.html` has:

```html
data-videoid="5O0YDHiosD0"
```

To get your video ID:
1. Open YouTube video
2. Copy ID from URL: `youtube.com/watch?v=ABCDE12345`
3. Replace in `data-videoid="ABCDE12345"`

---

## 🌐 Update Social Links

**Files**: All 3 pages

Search for social handles:
- `instagram.com/editkaro.in`
- `youtube.com/@editkaroin`
- `wa.me/919999999999`
- `twitter.com/editkaroin`

Replace with your handles.

---

## 👥 Update Team Members

**File**: `team.html` (section: `team-member`)

**Current structure**:
```html
<div class="team-member reveal">
  <div class="team-avatar">👨‍💻</div>
  <div class="team-info">
    <div class="team-name">Member Name</div>
    <div class="team-role">Role Title</div>
    <div class="team-bio">Short bio</div>
  </div>
</div>
```

**To update**:
1. Change emoji in `team-avatar`
2. Update `team-name`
3. Update `team-role`
4. Update `team-bio` (2-3 sentences)

---

## 🎯 Update Services

**File**: `index.html` (section: `services`)

**Current structure**:
```html
<div class="service-card">
  <div class="service-icon"><i class="fa-solid fa-ICON"></i></div>
  <div class="service-name">Service Name</div>
  <div class="service-desc">Description</div>
</div>
```

**To update**:
1. Change icon: [Browse Font Awesome icons](https://fontawesome.com/icons)
2. Update service name
3. Update description

---

## 📊 Update Testimonials

**File**: `index.html` (section: `testimonials`)

**Current structure**:
```html
<div class="testimonial-card">
  <div class="stars">⭐⭐⭐⭐⭐</div>
  <p class="testimonial-text">"Quote here"</p>
  <div class="testimonial-author">
    <div class="author-avatar" style="background:#00e5ff">RK</div>
    <div>
      <div class="author-name">Person Name</div>
      <div class="author-role">Title — Company</div>
    </div>
  </div>
</div>
```

**To update**:
1. Keep 5 stars (⭐⭐⭐⭐⭐)
2. Update quote text
3. Change avatar initials (e.g., "RK" → "JD")
4. Update author name, role, company
5. Change background color (keep accessible colors)

---

## 📋 Update About Page Values

**File**: `about.html` (section: `values-grid`)

**Current structure**:
```html
<div class="value-card">
  <div class="value-icon">⚡</div>
  <div class="value-title">Value Name</div>
  <div class="value-desc">Description</div>
</div>
```

**To update**:
1. Change emoji
2. Update title
3. Update description (1-2 lines)

---

## 🔗 Update Navigation Links

**Files**: `index.html`, `about.html`, `team.html`

Main navigation (appears on all pages):
```html
<li><a href="page.html">Label</a></li>
```

Mobile menu links: `onclick="closeMobile()"`

---

## 📝 Update Form IDs (Critical for Forms)

**File**: `script.js`

Find and replace:
```javascript
// Newsletter form
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {

// Contact form
const response = await fetch('https://formspree.io/f/YOUR_CONTACT_FORM_ID', {
```

**Steps**:
1. Go to https://formspree.io
2. Create two forms (Newsletter + Contact)
3. Copy form IDs from Formspree
4. Paste into script.js

---

## 🎨 Update Hero Title

**File**: `index.html` (section: `hero-title`)

Current:
```html
<h1 class="hero-title">
  WE MAKE<br>
  <span class="line2">RAW FOOTAGE</span><br>
  <span class="line3">GO VIRAL.</span>
</h1>
```

Classes available:
- `.line2` — muted color
- `.line3` — accent color (highlighted)

---

## 📈 Update Stats

**File**: `index.html` (section: `stats-grid`)

```html
<span class="stat-number" data-target="1200">0</span>
<span class="stat-label">Videos Delivered</span>
```

Change `data-target="1200"` to your number. The counter will animate from 0 to that number.

---

## 🎯 Add New Pages

**Steps**:
1. Copy `index.html` as template
2. Keep navbar and footer identical
3. Modify main section with your content
4. Add link in navbar: `<li><a href="newpage.html">Label</a></li>`
5. Update `team.html` and `about.html` navbars too

---

## 🚀 Performance Tweaks

### Minify CSS
1. Go to https://minifier.org
2. Paste `style.css` content
3. Copy minified output
4. Replace original (reduces file size 50%)

### Minify JavaScript
1. Go to https://minifier.org
2. Paste `script.js` content
3. Copy minified output
4. Replace original

### Optimize Images (When Added)
- Use WebP format
- Max width: 1200px
- Add `loading="lazy"` to `<img>` tags

---

## ✅ Pre-Deployment Checklist

- [ ] All contact details updated
- [ ] Social links correct
- [ ] Portfolio videos updated
- [ ] Team names/bios customized
- [ ] Formspree forms created & linked
- [ ] All links tested
- [ ] Mobile menu tested
- [ ] Forms tested
- [ ] No broken images/links
- [ ] Page load time acceptable

---

## 🆘 Common Issues & Fixes

### Forms not working?
- Check Formspree form IDs in `script.js`
- Test at formspree.io directly
- Check browser console (F12)

### Mobile menu stuck?
- Clear browser cache
- Check `script.js` is loaded
- Test on different browser

### Videos not showing?
- Verify YouTube video IDs are correct
- Check videos are public (not private)
- Check data-videoid attribute

### Styles not applying?
- Clear browser cache (Ctrl+Shift+Del)
- Check file paths are correct
- Verify `style.css` is in same folder as HTML

---

## 📞 Support
If you need help, refer to:
- `README.md` — Full feature documentation
- `SETUP.md` — Setup & integration guide
- `COMPLETION.md` — Project completion status
