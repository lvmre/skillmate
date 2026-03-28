# SAGMA x eduSYMS Proposal - Deployment Guide

## Overview

This is a premium proposal website for SAGMA x eduSYMS migration project. The site is built with modern web technologies and deployed on Cloudflare Pages with Cloudflare Workers for API functionality.

## Technology Stack

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Deployment**: Cloudflare Pages
- **API**: Cloudflare Workers
- **Styling**: CSS3 with CSS Variables, Flexbox, Grid
- **Animations**: CSS3 + JavaScript
- **Images**: Pexels placeholders (to be replaced with actual assets)

## Project Structure

```
sagma-edusyms-proposal/
├── index.html                 # Main HTML file
├── package.json              # Dependencies and scripts
├── wrangler.toml             # Cloudflare Workers config
├── src/
│   ├── styles/
│   │   ├── globals.css       # Global styles and design system
│   │   ├── components.css    # Component-specific styles
│   │   └── animations.css    # Animation definitions
│   ├── data/
│   │   └── mockData.js       # Mock data for development
│   ├── utils/
│   │   ├── api.js            # API client and utilities
│   │   ├── animations.js     # Animation controller
│   │   └── helpers.js        # Utility functions
│   └── main.js               # Main application entry point
├── workers/
│   └── index.js              # Cloudflare Workers API
├── public/
│   ├── images/               # Static images
│   └── favicon.ico           # Site favicon
└── README.md                 # This file
```

## Local Development

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Git

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sagma-edusyms-proposal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start local development server**
   ```bash
   npm run dev
   ```

4. **Start Workers development server** (in separate terminal)
   ```bash
   npm run worker:dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:3000` for the frontend
   - API endpoints will be available at `http://localhost:8787`

### Development Scripts

- `npm run dev` - Start frontend development server
- `npm run worker:dev` - Start Workers development server
- `npm run build` - Build for production (static files, no build step required)

## Cloudflare Pages Deployment

### Prerequisites

- Cloudflare account
- Cloudflare Pages access
- Domain (optional, for custom domain)

### Deployment Steps

1. **Connect your GitHub repository**
   - Go to Cloudflare Dashboard > Pages
   - Click "Create a project"
   - Connect your GitHub account
   - Select the repository

2. **Configure build settings**
   - **Build command**: `echo "No build required"`
   - **Build output directory**: `/`
   - **Root directory**: `/`

3. **Environment variables** (if needed)
   - Add any required environment variables in the Pages settings

4. **Deploy**
   - Click "Save and Deploy"
   - Cloudflare Pages will automatically deploy your site

5. **Custom domain** (optional)
   - Go to your Page settings > Custom domains
   - Add your custom domain
   - Configure DNS records as instructed

## Cloudflare Workers Deployment

### Prerequisites

- Cloudflare Workers account
- Wrangler CLI installed

### Deployment Steps

1. **Login to Cloudflare**
   ```bash
   npx wrangler login
   ```

2. **Deploy Workers**
   ```bash
   npx wrangler deploy
   ```

3. **Configure Workers** (if needed)
   - Edit `wrangler.toml` for your specific configuration
   - Add environment variables
   - Configure custom routes

### Workers Configuration

The `wrangler.toml` file contains the Workers configuration:

```toml
name = "sagma-edusyms-proposal"
compatibility_date = "2024-01-01"

[env.production]
name = "sagma-edusyms-proposal"

[[env.production.routes]]
pattern = "api.sagma-proposal.edusyms.com/*"
zone_name = "sagma-proposal.edusyms.com"

[env.production.vars]
ENVIRONMENT = "production"
```

## API Endpoints

The Workers provide the following mock API endpoints:

### GET Endpoints

- `GET /api/overview` - Overview statistics
- `GET /api/features` - Feature list with details
- `GET /api/timeline` - Implementation timeline
- `GET /api/pricing` - Pricing tiers and add-ons
- `GET /api/demo/learner` - Learner dashboard demo data
- `GET /api/demo/admin` - Admin dashboard demo data
- `GET /api/demo/mathu` - MathU adaptive learning data
- `GET /api/user-journeys` - User journey information

### POST Endpoints

- `POST /api/contact` - Contact form submission
- `POST /api/booking` - Strategy session booking
- `POST /api/approval` - Proposal approval submission

## Customization Guide

### Brand Colors

Update the CSS variables in `src/styles/globals.css`:

```css
:root {
  --primary-green: #90c23b;
  --dark-green: #43591c;
  --medium-green: #759b30;
  --light-green: #85b237;
  /* ... other colors */
}
```

### Content Updates

1. **Static content** - Edit directly in `index.html`
2. **Dynamic content** - Update `src/data/mockData.js`
3. **API responses** - Modify `workers/index.js`

### Images

1. Replace placeholder images in `public/images/`
2. Update image paths in HTML/CSS
3. Optimize images for web (WebP format recommended)

### Forms

Forms are handled by the Workers API. To integrate with real services:

1. **Email service** - Replace mock handlers in `workers/index.js`
2. **CRM integration** - Add webhook calls to form handlers
3. **Database** - Configure D1 or external database

## Performance Optimization

### Images

- Use WebP format
- Implement lazy loading
- Optimize file sizes

### CSS/JS

- Minify files in production
- Use critical CSS for above-the-fold content
- Implement resource hints (preload, prefetch)

### Caching

- Configure Cloudflare caching rules
- Set appropriate cache headers
- Use service workers for offline capability

## SEO and Analytics

### Meta Tags

Update meta tags in `index.html`:

```html
<meta name="description" content="Premium proposal to migrate from Moodle to eduSYMS">
<meta property="og:title" content="SAGMA x eduSYMS - Unified Digital Learning Future">
<meta property="og:description" content="Transform SAGMA into a unified digital academic ecosystem">
```

### Analytics

Add your analytics code before the closing `</body>` tag in `index.html`.

### Sitemap

Generate and submit sitemap to search engines.

## Security Considerations

### Content Security Policy

Add CSP headers in Workers or Pages configuration.

### Form Validation

Both client-side and server-side validation is implemented.

### Rate Limiting

Configure rate limiting for API endpoints in Workers.

## Troubleshooting

### Common Issues

1. **Workers not responding**
   - Check Workers deployment status
   - Verify route configuration
   - Check Workers logs

2. **Styling issues**
   - Clear browser cache
   - Check CSS file paths
   - Verify CSS variable usage

3. **JavaScript errors**
   - Check browser console
   - Verify module imports
   - Check for syntax errors

### Debug Mode

Enable debug mode by adding `?debug=true` to the URL.

## Maintenance

### Regular Updates

1. Update dependencies
2. Review and update content
3. Monitor performance
4. Check security advisories

### Backup Strategy

- Git repository serves as backup
- Export form submissions regularly
- Backup any custom configurations

## Support

For technical support:

1. Check this documentation
2. Review Cloudflare documentation
3. Check browser console for errors
4. Contact the development team

## License

This project is proprietary to eduSYMS and SAGMA. All rights reserved.

---

**Note**: This is a demonstration/proposal website. For production use, replace all mock data and integrate with real services.
