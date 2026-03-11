# Location Verification Setup Instructions

## Overview
This website requires users to enable location services before accessing the content. When a user shares their location, it will be automatically sent to your Gmail via EmailJS.

## Step 1: Set Up EmailJS (Required for Gmail Integration)

1. **Create an EmailJS Account**
   - Go to [https://www.emailjs.com/](https://www.emailjs.com/)
   - Sign up for a free account

2. **Add Gmail Service**
   - Go to "Email Services" in the dashboard
   - Click "Add New Service"
   - Select "Gmail"
   - Follow the instructions to connect your Gmail account
   - **Copy your Service ID** (e.g., `service_xxxxx`)

3. **Create Email Template**
   - Go to "Email Templates" in the dashboard
   - Click "Create New Template"
   - Set the **Subject** to: `New User Location Alert`
   - Set the **Content** to:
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
   - **Copy your Template ID** (e.g., `template_xxxxx`)

4. **Get Your Public Key**
   - Go to "Account" → "General" → "API Keys"
   - **Copy your Public Key** (e.g., `xxxxxxxxxxxxxxxx`)

## Step 2: Configure the Website

1. **Open `verify.html`** in your code editor

2. **Find these lines** (around lines 27-29):
   ```javascript
   const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
   const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
   const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
   ```

3. **Replace the placeholders** with your actual keys:
   ```javascript
   const EMAILJS_PUBLIC_KEY = "your-actual-public-key-here";
   const EMAILJS_SERVICE_ID = "your-actual-service-id-here";
   const EMAILJS_TEMPLATE_ID = "your-actual-template-id-here";
   ```

## Step 3: Test the Setup

1. **Open `verify.html`** in a mobile browser (or Chrome DevTools mobile mode)
2. Click "Enable Location & Verify"
3. Grant location permission when prompted
4. Check your Gmail inbox for the location email

## Step 4: Deploy to GitHub Pages

1. **Push your files to GitHub:**
   ```bash
   git add .
   git commit -m "Added location verification system"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your GitHub repository
   - Click "Settings" → "Pages"
   - Under "Source", select "main" branch
   - Click "Save"

3. **Set verify.html as Entry Point:**
   - Users should access: `https://yourusername.github.io/repository-name/verify.html`
   - Or set `verify.html` as your default index page by renaming it to `index.html` and your current `index.html` to `home.html`, then update redirects

## How It Works

1. When a user visits any page on your website, they are automatically redirected to `verify.html`
2. The verification page prompts them to enable GPS and grant location permission
3. Once they click "Allow", the location is captured
4. The location data is sent to your Gmail via EmailJS
5. The user is granted access for 24 hours (stored in browser localStorage)
6. After 24 hours, they must verify again

## Important Notes

- **HTTPS Required:** Location services only work on HTTPS or localhost. GitHub Pages provides HTTPS automatically.
- **Browser Compatibility:** Works on all modern mobile browsers (Chrome, Safari, Firefox)
- **Privacy:** Users must manually grant permission - this cannot be bypassed
- **Verification Expiry:** Users are verified for 24 hours. You can change this in `location-check.js` (line 35) and `verify.html` (line 139)

## Troubleshooting

**Location prompt doesn't appear:**
- Make sure you're testing on HTTPS or localhost
- Check browser location settings
- Try on a mobile device (desktop GPS may not work)

**Email not being sent:**
- Verify your EmailJS keys are correct
- Check EmailJS dashboard for errors
- Make sure your Gmail service is properly connected

**Users not being redirected:**
- Check that `location-check.js` is included in all pages
- Verify the script is loading correctly
- Check browser console for errors

## Files Created

- `verify.html` - The location verification gate page
- `verify.css` - Styling for the verification page
- `location-check.js` - Script that checks verification status on all pages
- `SETUP_INSTRUCTIONS.md` - This file

## Customization

You can customize:
- **Verification expiry time:** Edit `24` hours in `verify.html` (line 139) and `location-check.js` (line 35)
- **Email template:** Modify the template in EmailJS dashboard
- **Styling:** Edit `verify.css` to match your brand colors
- **Messages:** Edit the text in `verify.html` to customize user-facing messages
