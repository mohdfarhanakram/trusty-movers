# Trusty Movers Transport - Landing Page

A modern, professional, and SEO-optimized landing page for Trusty Movers Transport, a premium moving and packing service in UAE.

## Features

### 🎨 Design
- Modern, clean, and professional design
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and transitions
- Custom gradient color scheme
- Professional typography

### 🚀 Performance
- Lightweight HTML/CSS/JavaScript
- Lazy loading for images
- Optimized for Core Web Vitals
- Fast page load times
- Minimal dependencies

### 🔒 Security
- Google reCAPTCHA v3 (invisible)
- Form validation (client-side & server-side ready)
- XSS protection with input sanitization
- Honeypot anti-bot field
- Time-based form submission validation
- Secure Firebase Realtime Database integration

### 📱 SEO Optimized
- Structured data (Schema.org)
- Meta tags for social media (Open Graph, Twitter Cards)
- Semantic HTML5
- Mobile-first approach
- Optimized for UAE market
- Local business SEO

### 💼 Business Features
- Price calculator
- Multi-service showcase
- Customer testimonials
- Service area coverage
- Contact form with Firebase integration
- WhatsApp integration
- Call-to-action buttons

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Interactive features
- **Firebase** - Realtime Database for form submissions
- **Google reCAPTCHA v3** - Bot protection

## Setup Instructions

### 1. Prerequisites

- A text editor (VS Code, Sublime Text, etc.)
- A web browser
- Firebase account (free tier is sufficient)
- Google reCAPTCHA account

### 2. Firebase Setup

#### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `trusty-movers` (or your preferred name)
4. Follow the setup wizard

#### Step 2: Get Firebase Configuration

1. In Firebase Console, click the web icon (</>) to add a web app
2. Register your app with a nickname
3. Copy the Firebase configuration object
4. Open `index.html` and replace the Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    databaseURL: "YOUR_DATABASE_URL",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

#### Step 3: Enable Realtime Database

1. In Firebase Console, go to "Realtime Database"
2. Click "Create Database"
3. Choose location (preferably Middle East for UAE)
4. Start in **test mode** initially (we'll secure it later)

#### Step 4: Set Database Rules

Once you have data flowing, update your database rules for security:

```json
{
  "rules": {
    "enquiries": {
      ".write": "auth == null",
      ".read": "auth != null",
      "$enquiryId": {
        ".validate": "newData.hasChildren(['fullName', 'phone', 'email', 'timestamp'])"
      }
    }
  }
}
```

For production, consider more restrictive rules or use Firebase Cloud Functions.

### 3. Google reCAPTCHA Setup

#### Step 1: Get reCAPTCHA Keys

1. Go to [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)
2. Register a new site
3. Select **reCAPTCHA v3**
4. Add your domain(s)
5. Copy your **Site Key** and **Secret Key**

#### Step 2: Add Site Key to Code

1. Open `index.html`
2. Find this line in the contact form section:
```html
<div class="g-recaptcha" data-sitekey="YOUR_RECAPTCHA_SITE_KEY" data-size="invisible"></div>
```
3. Replace `YOUR_RECAPTCHA_SITE_KEY` with your actual site key

4. Open `script.js`
5. Find this line:
```javascript
grecaptcha.execute('YOUR_RECAPTCHA_SITE_KEY', { action: 'submit' })
```
6. Replace `YOUR_RECAPTCHA_SITE_KEY` with your actual site key

### 4. Customize Content

#### Update Contact Information

1. Open `index.html`
2. Search and replace `+971XXXXXXXXX` with your actual phone number
3. Update email address `info@trustymovers.ae`
4. Update business address

#### Update WhatsApp Link

Replace all WhatsApp links with your number:
```html
https://wa.me/971XXXXXXXXX
```

Change `971XXXXXXXXX` to your WhatsApp number with country code (no + sign).

#### Add Your Logo

1. Create a logo image (PNG format recommended)
2. Save it as `logo.png` in the root directory
3. Update the logo reference in Schema markup if needed

### 5. Add Images

Create an `images` folder and add:

- `team.jpg` - Team photo for About section
- `hero-bg.jpg` - Optional hero background image
- Any other service images you want to include

Update image references in `index.html`.

### 6. Testing Locally

1. Open `index.html` in your web browser
2. Test all forms and features
3. Check console for any errors
4. Test on different devices and browsers

### 7. Deployment

#### Option 1: Firebase Hosting (Recommended)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init hosting

# Deploy
firebase deploy
```

#### Option 2: Netlify

1. Create account on [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder
3. Or connect to Git repository

#### Option 3: Traditional Web Hosting

1. Upload all files via FTP/SFTP
2. Ensure your domain points to the hosting
3. Add SSL certificate (Let's Encrypt is free)

## File Structure

```
trusty-movers/
│
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
├── favicon.png         # Website favicon
├── logo.png            # Company logo
│
└── images/             # Image assets folder
    ├── team.jpg
    └── ...
```

## Configuration Checklist

- [ ] Firebase configuration added
- [ ] Firebase Realtime Database created
- [ ] reCAPTCHA site key added
- [ ] Phone numbers updated
- [ ] Email addresses updated
- [ ] WhatsApp links updated
- [ ] Business address updated
- [ ] Logo added
- [ ] Images added
- [ ] Tested locally
- [ ] Deployed to production
- [ ] SSL certificate active
- [ ] Google Analytics added (optional)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization Tips

1. **Compress Images**: Use tools like TinyPNG or ImageOptim
2. **Enable Caching**: Add cache headers in your hosting
3. **Use CDN**: Consider CloudFlare for static assets
4. **Minify CSS/JS**: Use tools like UglifyJS and CSSNano for production
5. **Lazy Loading**: Already implemented for images

## Security Best Practices

1. **HTTPS Only**: Always use SSL/TLS
2. **Update Dependencies**: Keep Firebase SDK updated
3. **Database Rules**: Set proper Firebase security rules
4. **Input Validation**: Already implemented
5. **Rate Limiting**: Consider adding for form submissions
6. **Monitor**: Check Firebase Console regularly for suspicious activity

## SEO Checklist

- [x] Meta title and description
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Structured data (Schema.org)
- [x] Semantic HTML
- [x] Alt tags for images
- [x] Mobile-friendly
- [x] Fast loading
- [ ] XML sitemap (create for production)
- [ ] robots.txt (create for production)
- [ ] Google Search Console setup
- [ ] Google Analytics setup

## Adding Google Analytics (Optional)

Add this code before closing `</head>` tag in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Replace `GA_MEASUREMENT_ID` with your actual Google Analytics ID.

## Email Notifications (Advanced)

To receive email notifications for form submissions, you can:

### Option 1: Firebase Cloud Functions

Create a Cloud Function that triggers on new database entries:

```javascript
const functions = require('firebase-functions');
const nodemailer = require('nodemailer');

exports.sendEmail = functions.database.ref('/enquiries/{enquiryId}')
    .onCreate((snapshot, context) => {
        const enquiry = snapshot.val();
        
        // Configure email transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'your-email@gmail.com',
                pass: 'your-password'
            }
        });
        
        const mailOptions = {
            from: 'your-email@gmail.com',
            to: 'info@trustymovers.ae',
            subject: 'New Enquiry from Website',
            html: `
                <h2>New Enquiry</h2>
                <p><strong>Name:</strong> ${enquiry.fullName}</p>
                <p><strong>Phone:</strong> ${enquiry.phone}</p>
                <p><strong>Email:</strong> ${enquiry.email}</p>
                <p><strong>Service:</strong> ${enquiry.serviceType}</p>
                <p><strong>From:</strong> ${enquiry.movingFrom}</p>
                <p><strong>To:</strong> ${enquiry.movingTo}</p>
                <p><strong>Date:</strong> ${enquiry.movingDate}</p>
                <p><strong>Message:</strong> ${enquiry.message}</p>
            `
        };
        
        return transporter.sendMail(mailOptions);
    });
```

### Option 2: Third-Party Service

- **EmailJS**: Easy integration for client-side email sending
- **Formspree**: Simple form backend
- **SendGrid**: Professional email API

## Maintenance

### Regular Tasks

- Monitor Firebase usage (free tier limits)
- Check form submissions weekly
- Update content seasonally
- Review and respond to enquiries promptly
- Check website speed monthly
- Update prices if needed

### Monthly Checks

- Test all forms and features
- Check mobile responsiveness
- Review analytics data
- Update blog/testimonials
- Check all links are working
- Backup Firebase data

## Troubleshooting

### Forms Not Submitting

1. Check browser console for errors
2. Verify Firebase configuration
3. Check Firebase Database rules
4. Test reCAPTCHA is loading

### Images Not Loading

1. Check image file paths
2. Verify images are uploaded
3. Check image file names (case-sensitive)

### Styling Issues

1. Clear browser cache
2. Check CSS file is linked correctly
3. Verify no CSS conflicts

## Support & Documentation

- [Firebase Documentation](https://firebase.google.com/docs)
- [reCAPTCHA Documentation](https://developers.google.com/recaptcha/docs/v3)
- [MDN Web Docs](https://developer.mozilla.org/)

## License

This project is created for Trusty Movers Transport. All rights reserved.

## Credits

Developed with ❤️ for Trusty Movers Transport
- Modern design principles
- UAE market optimization
- Best practices in web development

---

**Note**: Remember to replace all placeholder content (phone numbers, emails, Firebase config, reCAPTCHA keys) with actual values before deploying to production.

For any questions or support, contact your web developer.
