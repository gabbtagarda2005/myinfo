# EmailJS Quick Setup Guide

## ✅ Step 1: Service ID (DONE!)
Your Gmail Service ID: `service_7j6j31f`
This has been added to `verify.html`

## ⏳ Step 2: Get Your Public Key (NEEDED)

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Click on **"Account"** in the left menu
3. Click on **"General"** tab
4. Scroll down to **"API Keys"** section
5. Copy your **Public Key** (it looks like: `xxxxxxxxxxxxx`)
6. Open `verify.html` and replace `YOUR_PUBLIC_KEY` with your actual key

## ⏳ Step 3: Create Email Template (NEEDED)

1. Go to **"Email Templates"** in the EmailJS dashboard
2. Click **"Create New Template"**
3. Set the following:

   **Template Name:** `Location Alert`
   
   **Subject:** 
   ```
   New User Location Alert
   ```
   
   **Content:** (Copy and paste this exactly)
   ```
   A new user has accessed your website.
   
   Location Details:
   - Latitude: {{lat}}
   - Longitude: {{lon}}
   - Accuracy: {{accuracy}} meters
   - View on Map: {{map_url}}
   
   Device Info:
   - User Agent: {{user_agent}}
   - Time: {{timestamp}}
   - Page URL: {{page_url}}
   ```

4. Click **"Save"**
5. Copy your **Template ID** (it looks like: `template_xxxxx`)
6. Open `verify.html` and replace `YOUR_TEMPLATE_ID` with your actual template ID

## Step 4: Update verify.html

After you get your Public Key and Template ID, open `verify.html` and update these lines (around line 28-30):

```javascript
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; // Replace with your Public Key
const EMAILJS_SERVICE_ID = "service_7j6j31f"; // ✅ Already set!
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID"; // Replace with your Template ID
```

## Step 5: Test It!

1. Open `verify.html` in a mobile browser (or use Chrome DevTools mobile mode)
2. Click "Enable Location & Verify"
3. Allow location permission
4. Check your Gmail (2301108330@student.buksu.edu.ph) for the location email

## Troubleshooting

**Can't find Public Key?**
- Make sure you're logged into EmailJS
- Go to Account → General → API Keys
- If you don't see it, try Account → General → Create API Key

**Template not sending?**
- Make sure you used the exact variable names: `{{lat}}`, `{{lon}}`, etc.
- Test the template in EmailJS dashboard first
- Check that your Gmail service is still connected

**Location not being sent?**
- Check browser console for errors (F12 → Console)
- Verify all three keys are correct in verify.html
- Make sure you're testing on HTTPS (GitHub Pages will provide this)

## Current Configuration Status

- ✅ Gmail Service: Connected (service_7j6j31f)
- ⏳ Public Key: **Still needed**
- ⏳ Email Template: **Still needed**

Once you complete steps 2 and 3, your location tracking will be fully functional!
