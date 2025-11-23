# SETUP GUIDE - Trusty Movers Landing Page

## Quick Start (5 Minutes)

### Step 1: Replace Placeholders
Open `index.html` and replace:
- `+971XXXXXXXXX` → Your actual phone number
- `info@trustymovers.ae` → Your actual email
- `Business Bay, Dubai` → Your actual address

### Step 2: Set Up Firebase
1. Go to https://console.firebase.google.com/
2. Create new project
3. Add web app
4. Copy config to `index.html` (line ~50)
5. Enable Realtime Database

### Step 3: Set Up reCAPTCHA
1. Go to https://www.google.com/recaptcha/admin
2. Create v3 site
3. Copy site key to `index.html` (2 places)
4. Save secret key for backend validation

### Step 4: Test Locally
Open `index.html` in browser and test everything works.

---

## DETAILED CONFIGURATION

## 1. Firebase Setup (15 minutes)

### 1.1 Create Firebase Project

1. Visit: https://console.firebase.google.com/
2. Click "Add project"
3. Project name: `trusty-movers-uae` (or your choice)
4. Disable Google Analytics (optional for simple setup)
5. Click "Create project"

### 1.2 Add Web App

1. In project overview, click Web icon (</>)
2. App nickname: `Trusty Movers Website`
3. Check "Also set up Firebase Hosting" (recommended)
4. Click "Register app"

### 1.3 Copy Configuration

You'll see something like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyABCDEFGHIJKLMNOPQRSTUVWXYZ",
  authDomain: "trusty-movers-uae.firebaseapp.com",
  databaseURL: "https://trusty-movers-uae-default-rtdb.firebaseio.com",
  projectId: "trusty-movers-uae",
  storageBucket: "trusty-movers-uae.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

Copy this entire object.

### 1.4 Add to Your Website

1. Open `index.html`
2. Find line ~50 (search for "Firebase configuration")
3. Replace the placeholder config with your actual config
4. Save the file

### 1.5 Enable Realtime Database

1. In Firebase Console, click "Realtime Database" in left menu
2. Click "Create Database"
3. Select location: **Europe (eur3)** for UAE users
4. Start in **test mode** (we'll secure it later)
5. Click "Enable"

### 1.6 Set Security Rules

1. In Realtime Database, click "Rules" tab
2. Copy content from `database.rules.json`
3. Paste and "Publish"

Your database structure will be:
```
enquiries/
  ├── -ABC123/
  │   ├── fullName: "John Doe"
  │   ├── phone: "+971501234567"
  │   ├── email: "john@example.com"
  │   ├── serviceType: "home-moving"
  │   ├── movingFrom: "Dubai Marina"
  │   ├── movingTo: "Downtown Dubai"
  │   ├── movingDate: "2024-02-15"
  │   ├── message: "Need help with 2 bedroom"
  │   ├── timestamp: "2024-01-15T10:30:00Z"
  │   └── recaptchaToken: "..."
```

---

## 2. Google reCAPTCHA Setup (10 minutes)

### 2.1 Register Site

1. Visit: https://www.google.com/recaptcha/admin
2. Click "+" to add new site
3. Fill in:
   - **Label**: Trusty Movers Contact Form
   - **reCAPTCHA type**: Score based (v3)
   - **Domains**: 
     - `localhost` (for testing)
     - `trustymovers.ae` (your domain)
     - `www.trustymovers.ae`
4. Accept terms
5. Click "Submit"

### 2.2 Get Your Keys

You'll get two keys:
- **Site Key** (public): Use in frontend
- **Secret Key** (private): Use in backend

Example:
```
Site Key: 6LcABCDEFGHIJKLMNOPQRSTUVWXYZ
Secret Key: 6LcABCDEFGHIJKLMNOPQRSTUVWXYZ_different
```

### 2.3 Add Site Key to Website

1. Open `index.html`
2. Search for: `YOUR_RECAPTCHA_SITE_KEY`
3. Replace both occurrences with your actual site key
4. Save file

5. Open `script.js`
6. Search for: `YOUR_RECAPTCHA_SITE_KEY`
7. Replace with your actual site key
8. Save file

---

## 3. Contact Information Update

### 3.1 Phone Numbers

Search and replace in `index.html`:
- `+971XXXXXXXXX` → `+971501234567` (your number)

Update in multiple places:
- Header (WhatsApp button)
- Hero section (Call button)
- Calculator section
- Contact section
- Footer

### 3.2 WhatsApp Links

Format: `https://wa.me/971501234567`
- No spaces
- No + in the link
- No hyphens
- Country code + number

### 3.3 Email Address

Replace: `info@trustymovers.ae` → Your actual email

### 3.4 Business Address

Replace:
```
Business Bay
Dubai, United Arab Emirates
```
With your actual address.

---

## 4. Branding & Content

### 4.1 Logo

1. Create logo (recommended: PNG, transparent background)
2. Sizes needed:
   - `logo.png` (500x200px)
   - `favicon.png` (32x32px or 64x64px)
3. Place in root directory

### 4.2 Images

Create `images/` folder and add:
- `team.jpg` (1200x800px) - Your team photo
- `hero-bg.jpg` (1920x1080px) - Optional hero background

Use provided images from project or your own photos.

### 4.3 Content Updates

Review and customize:
- Service descriptions
- Pricing ranges in calculator
- Testimonials (add real reviews)
- Service areas
- About section

---

## 5. Testing Checklist

### Local Testing

- [ ] Open `index.html` in browser
- [ ] Check navigation works
- [ ] Test mobile menu
- [ ] Fill out contact form
- [ ] Check Firebase database receives data
- [ ] Test price calculator
- [ ] Click all buttons and links
- [ ] Test on mobile device
- [ ] Test on different browsers

### Form Testing

Test invalid inputs:
- [ ] Empty fields
- [ ] Invalid email format
- [ ] Invalid phone number
- [ ] Special characters

Test valid submission:
- [ ] Fill all required fields
- [ ] Check success message appears
- [ ] Verify data in Firebase Console
- [ ] Check reCAPTCHA score (in Firebase)

---

## 6. Deployment

### Option A: Firebase Hosting (Recommended)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting
# Select:
# - Use existing project
# - Public directory: . (current directory)
# - Single-page app: Yes
# - GitHub deploys: No (for now)

# Deploy
firebase deploy --only hosting
```

Your site will be at: `https://trusty-movers-uae.web.app`

### Option B: Custom Domain

1. In Firebase Console → Hosting
2. Click "Add custom domain"
3. Enter: `trustymovers.ae`
4. Follow DNS configuration instructions
5. Wait for SSL provisioning (usually 24 hours)

### Option C: Traditional Hosting (cPanel, etc.)

1. Upload all files via FTP
2. Ensure index.html is in root
3. Check file permissions (644 for files, 755 for folders)
4. Install SSL certificate (Let's Encrypt)

---

## 7. SEO Setup

### 7.1 Google Search Console

1. Visit: https://search.google.com/search-console
2. Add property: `https://trustymovers.ae`
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: `https://trustymovers.ae/sitemap.xml`

### 7.2 Create Sitemap

Create `sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://trustymovers.ae/</loc>
    <lastmod>2024-01-15</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://trustymovers.ae/#services</loc>
    <lastmod>2024-01-15</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://trustymovers.ae/#contact</loc>
    <lastmod>2024-01-15</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```

### 7.3 Create robots.txt

Create `robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://trustymovers.ae/sitemap.xml
```

### 7.4 Google Business Profile

1. Visit: https://business.google.com
2. Create business profile
3. Add:
   - Business name: Trusty Movers Transport
   - Category: Moving company
   - Location: Your address
   - Phone: Your number
   - Website: https://trustymovers.ae
   - Photos
   - Services
   - Hours

---

## 8. Analytics & Monitoring

### 8.1 Google Analytics 4

1. Visit: https://analytics.google.com
2. Create property
3. Get Measurement ID (format: G-XXXXXXXXXX)
4. Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 8.2 Facebook Pixel (Optional)

If running Facebook ads:
```html
<!-- Facebook Pixel -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
```

---

## 9. Email Notifications (Advanced)

### Firebase Cloud Functions

1. Install Firebase Functions:
```bash
firebase init functions
```

2. Create function in `functions/index.js`:
```javascript
const functions = require('firebase-functions');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'
  }
});

exports.sendEnquiryEmail = functions.database
  .ref('/enquiries/{enquiryId}')
  .onCreate((snapshot, context) => {
    const enquiry = snapshot.val();
    
    const mailOptions = {
      from: 'your-email@gmail.com',
      to: 'info@trustymovers.ae',
      subject: `New Enquiry from ${enquiry.fullName}`,
      html: `
        <h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${enquiry.fullName}</p>
        <p><strong>Phone:</strong> ${enquiry.phone}</p>
        <p><strong>Email:</strong> ${enquiry.email}</p>
        <p><strong>Service:</strong> ${enquiry.serviceType}</p>
        <p><strong>From:</strong> ${enquiry.movingFrom}</p>
        <p><strong>To:</strong> ${enquiry.movingTo}</p>
        <p><strong>Date:</strong> ${enquiry.movingDate}</p>
        <p><strong>Message:</strong> ${enquiry.message}</p>
        <p><strong>Submitted:</strong> ${enquiry.timestamp}</p>
      `
    };
    
    return transporter.sendMail(mailOptions);
  });
```

3. Deploy:
```bash
firebase deploy --only functions
```

---

## 10. Maintenance

### Daily
- Check Firebase for new enquiries
- Respond to enquiries within 2 hours

### Weekly
- Review website performance
- Check for broken links
- Review analytics data

### Monthly
- Update content if needed
- Check mobile responsiveness
- Review and update prices
- Add new testimonials
- Backup Firebase data

---

## Support Resources

- **Firebase Support**: https://firebase.google.com/support
- **reCAPTCHA Help**: https://support.google.com/recaptcha
- **Web Development**: https://developer.mozilla.org/

---

## Emergency Contacts

If something breaks:
1. Check browser console for errors
2. Verify Firebase config is correct
3. Test with reCAPTCHA disabled temporarily
4. Check Firebase Database rules
5. Review recent changes

---

## Final Checklist

Before Going Live:
- [ ] All placeholder text replaced
- [ ] Firebase configured and tested
- [ ] reCAPTCHA working
- [ ] Forms submitting successfully
- [ ] All links working
- [ ] Mobile responsive
- [ ] SSL certificate active
- [ ] Google Analytics added
- [ ] SEO tags complete
- [ ] Images optimized
- [ ] Contact info correct
- [ ] Legal pages added (privacy, terms)
- [ ] Tested on multiple devices
- [ ] Tested on multiple browsers
- [ ] Backup created

---

**Congratulations!** Your Trusty Movers website is ready to go live! 🚚✨
