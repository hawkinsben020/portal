# Gitea Deployment Guide

This guide provides comprehensive instructions for deploying the Hawk AI project using Gitea for version control and CI/CD.

## 📋 Prerequisites

Before deploying, ensure you have:

- Gitea instance (self-hosted or cloud)
- Repository access with push permissions
- CI/CD runner configured (Gitea Actions or external runner)
- Production server/environment
- Domain name (optional but recommended)

## 🚀 Repository Setup

### 1. Create Gitea Repository

1. Log into your Gitea instance
2. Click "New Repository"
3. Configure repository settings:
   - **Repository Name**: `hawk-ai` or your preferred name
   - **Description**: "Hawk AI - Project Management & Communication Platform"
   - **Visibility**: Public or Private (based on your needs)
   - **Initialize with README**: Uncheck (we already have one)
   - **Add .gitignore**: Uncheck (we already have one)
   - **Add License**: Uncheck (we already have one)

### 2. Push Code to Gitea

```bash
# Add Gitea remote (replace with your actual Gitea URL)
git remote add origin https://your-gitea-instance.com/username/hawk-ai.git

# Push main branch
git branch -M main
git push -u origin main
```

### 3. Verify Repository Structure

Ensure your repository contains:
- ✅ Source code
- ✅ README.md
- ✅ CONTRIBUTING.md
- ✅ LICENSE
- ✅ .gitignore
- ✅ .env.example
- ✅ package.json
- ✅ All necessary configuration files

## 🔧 CI/CD Configuration

### Gitea Actions Setup

Create `.gitea/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Run linting
      run: npm run lint

    - name: Run type checking
      run: npm run type-check

    - name: Run tests
      run: npm test

    - name: Build application
      run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Build application
      run: npm run build

    - name: Deploy to server
      uses: easingthemes/ssh-deploy@main
      with:
        SSH_PRIVATE_KEY: ${{ secrets.SERVER_SSH_KEY }}
        ARGS: "-rltgoDzvO --delete"
        SOURCE: "dist/"
        REMOTE_HOST: ${{ secrets.SERVER_HOST }}
        REMOTE_USER: ${{ secrets.SERVER_USER }}
        TARGET: ${{ secrets.SERVER_TARGET_DIR }}
```

### Environment Variables Setup

In your Gitea repository settings:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Add the following secrets:

```bash
# Server Configuration
SERVER_HOST=your-server-ip-or-domain
SERVER_USER=your-server-username
SERVER_SSH_KEY=your-private-ssh-key
SERVER_TARGET_DIR=/path/to/web/root

# Environment Variables for Production
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_JWT_SECRET=your-production-jwt-secret
VITE_SMTP_HOST=your-smtp-host
VITE_SMTP_USER=your-smtp-username
VITE_SMTP_PASS=your-smtp-password
VITE_FROM_EMAIL=noreply@yourdomain.com
VITE_GA_TRACKING_ID=your-ga-tracking-id
```

## 🏗️ Production Build Configuration

### 1. Environment Configuration

Create production environment file:

```bash
cp .env.example .env.production
```

Edit `.env.production` with production values:

```env
# Production API URL
VITE_API_BASE_URL=https://api.yourdomain.com/api

# Production JWT Secret (generate a strong random string)
VITE_JWT_SECRET=your-production-jwt-secret-here

# Production Email Configuration
VITE_SMTP_HOST=smtp.your-email-provider.com
VITE_SMTP_PORT=587
VITE_SMTP_USER=noreply@yourdomain.com
VITE_SMTP_PASS=your-smtp-password
VITE_FROM_EMAIL=noreply@yourdomain.com

# Production Analytics
VITE_GA_TRACKING_ID=GA-XXXXXXXXXX
VITE_ENABLE_ANALYTICS=true

# Production Settings
VITE_APP_ENV=production
VITE_DEV_MODE=false
VITE_FORCE_HTTPS=true
```

### 2. Build Optimization

Update `vite.config.ts` for production:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['lucide-react', 'tailwindcss'],
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
  },
})
```

## 🌐 Web Server Configuration

### Nginx Configuration

Create `/etc/nginx/sites-available/hawk-ai`:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Root directory
    root /var/www/hawk-ai/dist;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy (if needed)
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Logs
    access_log /var/log/nginx/hawk-ai.access.log;
    error_log /var/log/nginx/hawk-ai.error.log;
}
```

### Apache Configuration

Create `/etc/apache2/sites-available/hawk-ai.conf`:

```apache
<VirtualHost *:80>
    ServerName yourdomain.com
    ServerAlias www.yourdomain.com

    # Redirect to HTTPS
    Redirect permanent / https://yourdomain.com/
</VirtualHost>

<VirtualHost *:443>
    ServerName yourdomain.com
    ServerAlias www.yourdomain.com

    # SSL Configuration
    SSLEngine on
    SSLCertificateFile /path/to/ssl/certificate.crt
    SSLCertificateKeyFile /path/to/ssl/private.key

    # Document root
    DocumentRoot /var/www/hawk-ai/dist

    # Directory configuration
    <Directory /var/www/hawk-ai/dist>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    # Handle client-side routing
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]

    # Security headers
    Header always set X-Frame-Options SAMEORIGIN
    Header always set X-Content-Type-Options nosniff
    Header always set X-XSS-Protection "1; mode=block"

    # Cache headers
    <FilesMatch "\.(js|css|png|jpg|jpeg|gif|ico|svg)$">
        Header set Cache-Control "max-age=31536000, public"
    </FilesMatch>

    # Logs
    ErrorLog ${APACHE_LOG_DIR}/hawk-ai.error.log
    CustomLog ${APACHE_LOG_DIR}/hawk-ai.access.log combined
</VirtualHost>
```

## 🔒 SSL Certificate Setup

### Using Let's Encrypt (Recommended)

```bash
# Install Certbot
sudo apt update
sudo apt install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Set up auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### Manual SSL Setup

1. Obtain SSL certificate from your provider
2. Place certificate files in `/etc/ssl/certs/`
3. Place private key in `/etc/ssl/private/`
4. Update nginx/apache configuration with correct paths

## 🚀 Deployment Process

### Automated Deployment (Recommended)

1. **Push to Main Branch**:
   ```bash
   git add .
   git commit -m "Deploy: Update production build"
   git push origin main
   ```

2. **Monitor CI/CD Pipeline**:
   - Check Gitea Actions tab
   - Verify build and deployment success
   - Check server logs for any issues

### Manual Deployment

1. **Build Locally**:
   ```bash
   npm run build
   ```

2. **Upload to Server**:
   ```bash
   scp -r dist/* user@server:/var/www/hawk-ai/
   ```

3. **Restart Web Server**:
   ```bash
   sudo systemctl reload nginx
   # or
   sudo systemctl reload apache2
   ```

## 📊 Monitoring & Maintenance

### Health Checks

Create health check endpoint monitoring:

```bash
# Add to crontab for regular checks
*/5 * * * * curl -f https://yourdomain.com > /dev/null || echo "Site down" | mail -s "Hawk AI Down" admin@yourdomain.com
```

### Log Monitoring

```bash
# View nginx logs
sudo tail -f /var/log/nginx/hawk-ai.access.log
sudo tail -f /var/log/nginx/hawk-ai.error.log

# View application logs (if configured)
sudo journalctl -u your-app-service -f
```

### Backup Strategy

```bash
# Database backup (if applicable)
mysqldump -u username -p database_name > backup.sql

# File backup
tar -czf backup.tar.gz /var/www/hawk-ai/

# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
tar -czf /backups/hawk-ai_$DATE.tar.gz /var/www/hawk-ai/
find /backups -name "hawk-ai_*.tar.gz" -mtime +30 -delete
```

## 🔧 Troubleshooting

### Common Issues

1. **Build Fails**:
   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **Deployment Fails**:
   - Verify SSH keys are correctly configured
   - Check server permissions
   - Ensure target directory exists and is writable

3. **Application Not Loading**:
   - Check web server configuration
   - Verify environment variables
   - Check browser console for errors

4. **SSL Issues**:
   - Verify certificate paths
   - Check certificate validity
   - Ensure proper permissions on certificate files

### Debug Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check web server status
sudo systemctl status nginx
sudo systemctl status apache2

# Check SSL certificate
openssl s_client -connect yourdomain.com:443 -servername yourdomain.com

# Test API connectivity
curl -X GET https://api.yourdomain.com/health
```

## 📞 Support

For deployment issues:

1. Check Gitea repository issues
2. Review CI/CD pipeline logs
3. Check server logs
4. Contact system administrator

## 🔄 Updates & Rollbacks

### Rolling Updates

```bash
# Create backup before update
tar -czf /backups/pre-update-$(date +%Y%m%d).tar.gz /var/www/hawk-ai/

# Deploy update
git pull origin main
npm install
npm run build

# Reload web server
sudo systemctl reload nginx
```

### Rollback Procedure

```bash
# Restore from backup
cd /var/www/
tar -xzf /backups/pre-update-YYYYMMDD.tar.gz
sudo systemctl reload nginx
```

## 📈 Performance Optimization

### CDN Integration

Consider using a CDN for static assets:

1. Upload `dist/assets/` to CDN
2. Update `index.html` with CDN URLs
3. Configure CORS headers

### Database Optimization

If using a database:

1. Set up connection pooling
2. Configure proper indexing
3. Implement caching strategies
4. Set up database backups

### Monitoring Tools

Consider implementing:

- **Application Performance Monitoring**: New Relic, DataDog
- **Error Tracking**: Sentry, Rollbar
- **Log Aggregation**: ELK Stack, Graylog
- **Uptime Monitoring**: UptimeRobot, Pingdom
