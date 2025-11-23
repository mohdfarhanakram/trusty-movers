# QUICK START - Trusty Movers Website

## 🚀 Get Online in 30 Minutes!

### Step 1: Update Contact Info (5 mins)
Open `index.html` and replace:
- `+971XXXXXXXXX` → Your phone
- `info@trustymovers.ae` → Your email  
- `Business Bay, Dubai` → Your address

### Step 2: Firebase Setup (10 mins)
1. Go to: https://console.firebase.google.com/
2. Create project → Add web app
3. Copy config to `index.html` (line 50)
4. Enable "Realtime Database"
5. Click "Create Database" → Test mode

### Step 3: reCAPTCHA (10 mins)
1. Go to: https://www.google.com/recaptcha/admin
2. Register site → reCAPTCHA v3
3. Copy site key to `index.html` (search "YOUR_RECAPTCHA_SITE_KEY")

### Step 4: Deploy (5 mins)
**Easiest**: Upload to any web host via FTP

**Or use Firebase Hosting**:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 📋 Files Included

- `index.html` - Main website file
- `styles.css` - All styling
- `script.js` - Interactive features
- `README.md` - Full documentation
- `SETUP_GUIDE.md` - Detailed instructions
- `firebase.json` - Firebase config
- `database.rules.json` - Security rules

## 🔑 What You Need

1. **Firebase Account** (free)
   - Sign up: https://firebase.google.com/

2. **reCAPTCHA Keys** (free)
   - Sign up: https://www.google.com/recaptcha/

3. **Web Hosting** (if not using Firebase)
   - Any hosting works (HostGator, GoDaddy, etc.)

## ✅ Features Included

✓ Modern responsive design
✓ Mobile-friendly navigation  
✓ Price calculator
✓ Contact form with Firebase
✓ WhatsApp integration
✓ reCAPTCHA bot protection
✓ SEO optimized for UAE
✓ Fast loading
✓ Secure form submission

## 🎨 Customization

**Colors** (in `styles.css`):
- Primary: `#005BEA` (blue)
- Secondary: `#25D366` (WhatsApp green)
- Accent: `#F8C200` (gold)

**Services**: Edit service cards in `index.html`

**Prices**: Edit calculator logic in `script.js`

## 📱 Mobile Testing

1. Open on your phone
2. Test navigation menu
3. Fill contact form
4. Check WhatsApp button

## 🔒 Security Features

- Form validation
- XSS protection  
- Honeypot trap
- Time-based validation
- reCAPTCHA v3
- Firebase security rules

## 📞 Get Help

**Firebase Issues**: https://firebase.google.com/support
**reCAPTCHA Issues**: https://support.google.com/recaptcha
**General Web Help**: https://stackoverflow.com

## 🎯 First Test

1. Open `index.html` in browser
2. Fill contact form
3. Check Firebase Console for data
4. Done! ✨

## 💡 Pro Tips

1. **Images**: Add your photos to `/images/` folder
2. **Logo**: Replace `logo.png` with yours
3. **Testimonials**: Update with real reviews
4. **SSL**: Always use HTTPS in production
5. **Backup**: Save Firebase data regularly

## 🌟 Going Live

Before launch:
- [ ] Test all forms
- [ ] Check mobile view
- [ ] Verify phone numbers work
- [ ] Test WhatsApp link
- [ ] SSL certificate active
- [ ] Google Analytics added (optional)

## 📈 Track Success

**Firebase Console**: See form submissions
**Google Analytics**: Track visitors
**Search Console**: Monitor SEO

---

**Need detailed help?** See `SETUP_GUIDE.md`

**Questions?** All features are documented in `README.md`

---

Made with ❤️ for Trusty Movers Transport
