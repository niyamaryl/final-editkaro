# Editkaro.in — Premium Video Editing Agency Website

A modern, responsive website showcasing a premium video editing and social media marketing agency. Built with HTML, CSS, and vanilla JavaScript with a focus on performance, accessibility, and conversion.

## ✨ Features

### Pages
- **Home** — Hero section, stats, portfolio showcase, services, process, testimonials, and newsletter signup
- **About** — Mission, vision, values, and company story
- **Team** — Meet the creative team with roles and social links
- **Portfolio** — Video showcase with category filtering (9+ categories)
- **Contact** — Full contact form with email and message submission

### Functionality
✅ Responsive design (mobile, tablet, desktop)
✅ Email newsletter subscriber collection
✅ Contact form with name, email, phone, and message
✅ Portfolio video filtering and modal playback
✅ Google Sheets integration for form data (via Formspree)
✅ Keyboard accessibility (Enter/Space for cards, Tab navigation)
✅ Mobile menu with click-outside and Escape key close
✅ Scroll reveal animations
✅ Animated stat counters
✅ Accessible modals with ARIA attributes
✅ Performance optimizations (lazy loading ready, layout shift prevention)
✅ SEO optimized (meta tags, Open Graph, JSON-LD schema)

## 📁 File Structure

```
editkaro/
├── index.html          # Home page with hero, portfolio, contact form
├── about.html          # About page with mission, vision, values
├── team.html           # Team page with member profiles
├── style.css           # All styles (dark theme with cyan accent)
├── script.js           # All JavaScript functionality
└── README.md           # This file
```

## 🚀 Quick Start

### 1. Local Setup
Simply open `index.html` in a browser. No build process or server required.

```bash
# Clone or download the project
cd editkaro

# Open in browser
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

### 2. Google Sheets Integration (Forms & Emails)

This website uses **Formspree.io** to collect form data and send it to Google Sheets.

#### Step 1: Create a Formspree Account
1. Go to [formspree.io](https://formspree.io)
2. Sign up with email
3. Create two forms:
   - One for **Contact Form** (name, email, phone, message)
   - One for **Newsletter Subscriber** (email)

#### Step 2: Get Your Form IDs
After creating forms, Formspree will provide action URLs like:
```
https://formspree.io/f/YOUR_FORM_ID
```

Copy the `YOUR_FORM_ID` part.

#### Step 3: Update the Code
Open `script.js` and find these lines:

**For Contact Form:**
```javascript
const response = await fetch('https://formspree.io/f/YOUR_CONTACT_FORM_ID', {
```

**For Newsletter:**
```javascript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

Replace `YOUR_CONTACT_FORM_ID` and `YOUR_FORM_ID` with your actual Formspree form IDs.

#### Step 4: Connect to Google Sheets (Optional)
To automatically send form data to Google Sheets:

1. In Formspree dashboard, go to **Integrations**
2. Add **Google Sheets** integration
3. Authorize and select/create a spreadsheet
4. Formspree will automatically add new form submissions as rows

#### Alternative: Google Apps Script Method
If you prefer direct Google Sheets integration:

1. Create a Google Form linked to a Google Sheet
2. Deploy as a web app using Apps Script
3. Replace the form endpoints in `script.js` with your deployed script URL

## 🎨 Customization

### Brand Colors
Edit the CSS variables in `style.css` (lines 3-15):
```css
:root {
  --accent:       #00e5ff;  /* Cyan - change this */
  --bg-primary:   #060810;  /* Dark background */
  --text-primary: #f0f4ff;  /* Text color */
  /* ... other colors */
}
```

### Portfolio Videos
Each portfolio card in `index.html` uses a YouTube video ID:
```html
<div class="video-card" data-videoid="5O0YDHiosD0" ...>
```

Replace `5O0YDHiosD0` with your actual YouTube video ID.

### Contact Email
Update the contact email in:
- `index.html` (footer)
- `team.html` (footer)
- `about.html` (footer)
- Links: `<a href="mailto:your-email@example.com">`

### Social Links
Update all social media links in navigation and footer:
```html
<a href="https://instagram.com/YOUR_HANDLE">Instagram</a>
<a href="https://youtube.com/@YOUR_CHANNEL">YouTube</a>
<a href="https://wa.me/YOUR_PHONE">WhatsApp</a>
```

## ♿ Accessibility Features

- ✅ Semantic HTML structure
- ✅ ARIA labels and roles on interactive elements
- ✅ Keyboard navigation (Tab, Enter, Space, Escape)
- ✅ Portfolio cards are keyboard-accessible
- ✅ Modal with proper focus management
- ✅ High contrast text colors (WCAG AA compliant)
- ✅ Mobile menu closes on Escape key
- ✅ Form labels with proper associations

## 📊 SEO Features

- ✅ Meta descriptions for all pages
- ✅ Open Graph tags for social sharing
- ✅ JSON-LD Organization schema
- ✅ Canonical URLs
- ✅ Mobile viewport meta tag
- ✅ Proper heading hierarchy

## 🔧 Performance Tips

1. **Compress Images**: Images should be WebP format and optimized
2. **Lazy Load Videos**: Currently uses YouTube embeds (auto-optimized)
3. **Minify CSS/JS**: For production, use minifiers
4. **Enable Gzip**: On your hosting provider
5. **Add Service Worker**: For offline support (optional)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 901px - 1199px
- **Mobile**: 640px - 900px
- **Small Mobile**: < 640px

All components are fully responsive and tested.

## 🛠️ Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## 🔐 Security & Privacy

- Forms use HTTPS via Formspree
- No sensitive data stored locally
- GDPR compliant (uses Formspree's privacy features)
- Consider adding a privacy policy page

## 📝 Deploy to Production

### Option 1: GitHub Pages (Free)
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/editkaro.git
git push -u origin main
```
Then enable Pages in repo settings.

### Option 2: Netlify (Free)
1. Drag and drop the project folder to [netlify.com](https://netlify.com)
2. Add custom domain (optional)

### Option 3: Traditional Hosting
Upload all files via FTP to your hosting provider.

## 📞 Support & Modifications

To add:
- ✨ Blog section: Create `blog.html`
- ✨ Pricing page: Create `pricing.html`
- ✨ Services page: Create `services.html`
- ✨ FAQs section: Add to `index.html`

Each new page should follow the same navbar, footer, and styling patterns.

## 📄 License

This project is free to use, modify, and deploy for your business.

---

**Last Updated**: 2024
**Version**: 1.0
