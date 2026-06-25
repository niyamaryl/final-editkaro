# Editkaro.in — Setup Guide

## Quick Reference

### 1. Files Created
- ✅ `index.html` — Home page (updated with About/Team nav, newsletter + contact forms)
- ✅ `about.html` — Company story, mission, vision, values
- ✅ `team.html` — Team member profiles (6 members with emojis)
- ✅ `style.css` — Dark theme with cyan accent + form styling
- ✅ `script.js` — All JS: navigation, forms, portfolio filtering, modals, accessibility

### 2. Features Implemented

#### Home Page
- Hero section with CTA buttons
- Email newsletter subscriber form
- Stats with animated counters
- Portfolio with 9 category filters
- 6 services showcase
- 4-step process visualization
- 4 client testimonials
- Full contact form (name, email, phone, message)

#### About Page
- Company mission & vision
- Core values (6 cards)
- Stats (founded 2019, 320+ clients, 850M+ views)
- Call to action buttons

#### Team Page
- 6 team members with roles and bios
- Social links (LinkedIn, Instagram)
- Responsive grid layout

#### Accessibility
- ✅ Keyboard navigation (Tab, Enter, Space, Escape)
- ✅ Portfolio cards are focusable and keyboard-playable
- ✅ Mobile menu closes on Escape key or outside click
- ✅ ARIA labels on modal, buttons, form fields
- ✅ Focus states on inputs and buttons

#### Forms & Data Collection
- Email newsletter form
- Contact form with validation
- Both integrated with Formspree (saves to Google Sheets)

---

## 🔧 Setup Instructions (IMPORTANT)

### Step 1: Create Formspree Forms
Formspree is a free service that collects form data and can send it to Google Sheets.

1. Go to **https://formspree.io**
2. Sign up (free, email required)
3. Create **Form 1** for Newsletter:
   - Click "Create Form"
   - Name: "Newsletter"
   - Add field: "email" (type: email)
4. Create **Form 2** for Contact:
   - Click "Create Form"
   - Name: "Contact"
   - Add fields: name, email, phone, message

After creating each form, Formspree shows a form ID like:
```
https://formspree.io/f/abcde12345
                          ^^^^^^^^^^^ This is your Form ID
```

### Step 2: Update script.js with Your Form IDs

Open `script.js` and find these two sections:

**Search for "contactForm" (line ~140):**
```javascript
const response = await fetch('https://formspree.io/f/YOUR_CONTACT_FORM_ID', {
```
Replace `YOUR_CONTACT_FORM_ID` with your Formspree contact form ID.

**Search for "subscriberForm" (line ~100):**
```javascript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```
Replace `YOUR_FORM_ID` with your Formspree newsletter form ID.

### Step 3: Connect to Google Sheets (Optional but Recommended)

Once Formspree is receiving data:

1. Go to **Formspree Dashboard**
2. Click your form → **Settings**
3. Find "Integrations" → **Google Sheets**
4. Click "Connect" and authorize Google
5. Select or create a new spreadsheet
6. Done! New submissions will auto-populate the sheet

### Step 4: Customize Email Content (Optional)

In Formspree Settings, you can:
- Change notification email address
- Customize email subject lines
- Add custom response messages

---

## 📝 Content to Customize

### Contact Info
- Find: `editkaro.in@gmail.com` in all files
- Replace with: Your email address

### Phone Numbers
- Find: `+919999999999` in `index.html`
- Replace with: Your phone number

### Social Links
All files have these — replace with your handles:
- Instagram: `instagram.com/editkaro.in`
- YouTube: `youtube.com/@editkaroin`
- WhatsApp: `wa.me/919999999999`
- Twitter: `twitter.com/editkaroin`

### Portfolio Videos
In `index.html`, each video card has:
```html
data-videoid="5O0YDHiosD0"
```
Replace with your YouTube video IDs.

### Brand Colors
In `style.css`, line 3-15, update:
```css
--accent: #00e5ff;  /* Change to your brand color */
```

---

## 🧪 Testing the Forms

### Test Newsletter Form
1. Open `index.html` in a browser
2. Scroll to "Stay in the Loop" section
3. Enter test email and click Subscribe
4. Should see success message
5. Check Formspree dashboard → form submissions

### Test Contact Form
1. Open `index.html` and scroll to "Contact Us"
2. Fill in all fields:
   - Name: Test User
   - Phone: +91 99999-99999
   - Email: test@example.com
   - Message: Test message
3. Click "Send Message"
4. Should see success message
5. Check Formspree dashboard → form submissions

### Test Google Sheets Integration
1. Submit a form
2. Open your connected Google Sheet
3. New row should appear within seconds

---

## 📱 Mobile Testing

1. Open any page on mobile device
2. Test hamburger menu:
   - Click hamburger icon
   - Click menu items (should close menu)
   - Click outside menu (should close)
   - Press Escape (should close)
3. Test form on mobile:
   - All fields should be readable
   - Keyboard should work properly
4. Test portfolio:
   - Cards should be clickable
   - Modal should close on Escape

---

## 🚀 Deploy Instructions

### Deploy to Netlify (Easiest)
1. Go to https://netlify.com
2. Sign up
3. Drag and drop project folder
4. Done! Your site is live

### Deploy to GitHub Pages
1. Create GitHub account
2. Create new repo: `editkaro`
3. Upload all files
4. Go to Settings → Pages → Enable
5. Site is live at: `YOUR_USERNAME.github.io/editkaro`

### Deploy to Traditional Host (Bluehost, GoDaddy, etc.)
1. Upload all files via FTP
2. Set `index.html` as home page
3. Test in browser

---

## 🆘 Troubleshooting

### Forms Not Submitting?
1. Check browser console (F12 → Console tab)
2. Make sure Form IDs are correct in `script.js`
3. Verify Formspree form exists and is active
4. Test at formspree.io directly

### Mobile Menu Not Closing?
1. JavaScript might be blocked
2. Check browser console for errors
3. Make sure `script.js` is loaded

### Videos Not Playing?
1. Check YouTube video IDs are correct
2. Ensure videos are public/unlisted (not private)
3. Check data-videoid attribute

### Styles Not Loading?
1. Make sure `style.css` is in same folder as `index.html`
2. Check browser console for 404 errors
3. Verify file paths are correct

---

## 📞 Contact/Support
- Email: editkaro.in@gmail.com
- Instagram: @editkaro.in
- WhatsApp: +91 99999-99999

---

**Setup Complete!** 🎉

Your Editkaro.in website is ready to go live. Forms will automatically save to Google Sheets once you set up Formspree integration.
