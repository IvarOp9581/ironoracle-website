# Deploy to Vercel with Custom Domain

## Step 1: Build the Static Site

```powershell
cd "e:\pavan files\Missr\ironoracle-website"
npm run build
```

This creates static files in the `out` folder.

## Step 2: Initialize Git Repository

```powershell
git init
git add .
git commit -m "Initial commit: Iron Oracle website"
```

## Step 3: Push to GitHub

1. Go to github.com and create a new repository named `ironoracle-website`
2. Don't initialize with README (your local repo already has files)
3. Copy the repository URL

```powershell
git remote add origin https://github.com/YOUR_USERNAME/ironoracle-website.git
git branch -M main
git push -u origin main
```

## Step 4: Deploy to Vercel

1. Go to vercel.com
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Import your `ironoracle-website` repository
5. Vercel will auto-detect Next.js settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `out` (already configured in next.config.js)
6. Click "Deploy"

Wait for deployment to complete. You'll get a URL like: `ironoracle-website.vercel.app`

## Step 5: Add Custom Domain (ironoracle.in)

### In Vercel Dashboard:

1. Go to your project settings
2. Click "Domains" tab
3. Add domain: `ironoracle.in`
4. Add www subdomain: `www.ironoracle.in`
5. Vercel will show DNS records you need to add

### DNS Records to Add:

Vercel will provide these specific records. Typical setup:

**For root domain (ironoracle.in):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: Auto
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: Auto
```

### In Your Domain Provider Dashboard (where you bought ironoracle.in):

1. Log in to your domain provider
2. Find DNS Management / DNS Settings
3. Add the A record for @ (root domain)
4. Add the CNAME record for www
5. Save changes

### Verification:

Vercel will automatically verify once DNS propagates (can take 1-48 hours, usually 15 minutes).

You'll see green checkmarks in Vercel when domains are verified.

## Step 6: SSL Certificate

Vercel automatically provisions SSL certificates for your custom domain. No action needed.

## Step 7: Update Google Play Console

Once your domain is live:

1. Go to Google Play Console
2. Navigate to: App content → Privacy policy
3. Add: `https://ironoracle.in/privacy-policy`
4. Save changes

## Testing Deployment

After DNS propagation, test:
- https://ironoracle.in
- https://www.ironoracle.in
- https://ironoracle.in/privacy-policy
- https://ironoracle.in/terms
- https://ironoracle.in/contact

All should load with SSL (green padlock).

## Troubleshooting

**Domain not working?**
- Check DNS propagation: use whatsmydns.net
- Verify DNS records match Vercel's instructions exactly
- Wait 24-48 hours for full propagation

**Build failed?**
- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Run `npm run build` locally first to catch errors

**SSL not working?**
- Wait a few minutes after domain verification
- Vercel provisions SSL automatically
- Check domain status in Vercel dashboard

## Future Updates

To update the website:

```powershell
cd "e:\pavan files\Missr\ironoracle-website"
# Make your changes
git add .
git commit -m "Update description"
git push
```

Vercel automatically rebuilds and deploys on every push to main branch.

## Environment Variables (if needed later)

If you need to add environment variables:
1. Vercel Dashboard → Settings → Environment Variables
2. Add variables
3. Redeploy

## Domain Provider Specific Instructions

### Common Providers:

**GoDaddy:**
- DNS Management → Add → Select type (A or CNAME)
- Enter Name and Value as shown by Vercel

**Namecheap:**
- Advanced DNS → Add New Record
- Select type, enter Host and Value

**Google Domains:**
- DNS → Custom records → Manage custom records
- Create new record with type, name, and data

**Cloudflare:**
- DNS → Add record
- Turn OFF proxy (orange cloud) for Vercel records
