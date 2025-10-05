# Email Service Setup Guide

This guide explains how to set up the email service for production deployment, including password reset and notification functionality.

## Overview

The application includes a comprehensive email service that handles:

- **Welcome emails** for new user registrations
- **Password reset emails** with secure tokens
- **Project notifications** (created, updated, completed)
- **Message notifications** for communication threads
- **File notifications** for uploads and shares
- **System notifications** for general announcements
- **Bulk notifications** for multiple recipients

## Environment Configuration

Add the following environment variables to your `.env.local` file:

```bash
# Email Configuration
VITE_SMTP_HOST=smtp.gmail.com
VITE_SMTP_PORT=587
VITE_SMTP_USER=your-email@gmail.com
VITE_SMTP_PASSWORD=your-app-password
VITE_FROM_EMAIL=noreply@hawkai.com
VITE_FROM_NAME=Hawk AI Solutions
```

## Email Provider Setup

### Gmail Setup

1. **Enable 2-Factor Authentication:**
   - Go to your Google Account settings
   - Enable 2-Step Verification

2. **Generate App Password:**
   - Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Other (custom name)"
   - Enter "Hawk AI Solutions" as the name
   - Copy the generated 16-character password

3. **Configure Environment:**
   ```bash
   VITE_SMTP_HOST=smtp.gmail.com
   VITE_SMTP_PORT=587
   VITE_SMTP_USER=your-email@gmail.com
   VITE_SMTP_PASSWORD=your-16-character-app-password
   ```

### Outlook/Hotmail Setup

1. **Enable SMTP:**
   - Outlook SMTP is enabled by default for Outlook.com accounts

2. **Configure Environment:**
   ```bash
   VITE_SMTP_HOST=smtp-mail.outlook.com
   VITE_SMTP_PORT=587
   VITE_SMTP_USER=your-email@outlook.com
   VITE_SMTP_PASSWORD=your-password
   ```

### Custom SMTP Server

For custom SMTP servers (SendGrid, Mailgun, AWS SES, etc.):

```bash
VITE_SMTP_HOST=your-smtp-server.com
VITE_SMTP_PORT=587  # or 465 for SSL
VITE_SMTP_USER=your-smtp-username
VITE_SMTP_PASSWORD=your-smtp-password
```

## Popular Email Services

### SendGrid

1. **Create SendGrid Account:**
   - Sign up at [SendGrid](https://sendgrid.com)

2. **Generate API Key:**
   - Go to Settings > API Keys
   - Create a new API key with "Full Access" permissions

3. **Configure Environment:**
   ```bash
   VITE_SMTP_HOST=smtp.sendgrid.net
   VITE_SMTP_PORT=587
   VITE_SMTP_USER=apikey
   VITE_SMTP_PASSWORD=your-sendgrid-api-key
   ```

### Mailgun

1. **Create Mailgun Account:**
   - Sign up at [Mailgun](https://mailgun.com)

2. **Get SMTP Credentials:**
   - Go to Sending > Domain Settings
   - Find your SMTP credentials

3. **Configure Environment:**
   ```bash
   VITE_SMTP_HOST=smtp.mailgun.org
   VITE_SMTP_PORT=587
   VITE_SMTP_USER=postmaster@your-domain.mailgun.org
   VITE_SMTP_PASSWORD=your-mailgun-password
   ```

### AWS SES

1. **Set up AWS SES:**
   - Go to AWS SES Console
   - Verify your domain or email address
   - Get SMTP credentials from SES Console

2. **Configure Environment:**
   ```bash
   VITE_SMTP_HOST=email-smtp.us-east-1.amazonaws.com
   VITE_SMTP_PORT=587
   VITE_SMTP_USER=your-aws-ses-smtp-username
   VITE_SMTP_PASSWORD=your-aws-ses-smtp-password
   ```

## Email Templates

The service includes built-in HTML email templates:

### Welcome Email
- Sent automatically on user registration
- Includes login instructions and support contact

### Password Reset Email
- Secure token-based password reset
- Configurable expiry time (default: 24 hours)
- Includes reset link and security instructions

### Notification Emails
- Project updates (created, updated, completed)
- New messages in communication threads
- File uploads and shares
- System announcements

## Custom Templates

You can customize email templates by updating the `EmailTemplates` in the email service:

```typescript
// Update templates
emailService.updateTemplates({
  welcome: {
    subject: 'Custom Welcome Subject',
    body: 'Your custom HTML template here...'
  }
});
```

## API Integration

The email service integrates with your backend API:

### Password Reset Flow
1. User requests password reset
2. Frontend calls `/auth/forgot-password`
3. Backend generates reset token and expiry
4. Email service sends reset email with secure link
5. User clicks link and resets password

### Welcome Email Flow
1. User successfully registers
2. Frontend automatically sends welcome email
3. Email includes login URL and support information

## Security Considerations

### Password Reset Security
- Tokens expire after 24 hours by default
- Tokens are single-use (invalidate after use)
- Include user IP and user agent in reset logs
- Rate limit password reset requests

### Email Security
- Use TLS/SSL for SMTP connections
- Store SMTP passwords securely (environment variables)
- Validate email addresses before sending
- Monitor for email delivery failures

### Privacy Compliance
- Include unsubscribe links in marketing emails
- Respect user email preferences
- Comply with GDPR and CAN-SPAM regulations
- Log email sending for audit purposes

## Testing Email Configuration

### Development Testing
1. Set up a test SMTP server (e.g., MailHog, MailCatcher)
2. Configure environment variables for test server
3. Test email sending in development mode

### Production Testing
1. Send test emails to your own address first
2. Verify email delivery and formatting
3. Test different email clients (Gmail, Outlook, etc.)
4. Monitor bounce rates and delivery issues

## Monitoring and Analytics

### Email Metrics
- Delivery rates
- Open rates (if using tracking pixels)
- Click rates (if using link tracking)
- Bounce and complaint rates

### Error Handling
- Failed email deliveries are logged
- Automatic retry for temporary failures
- Alert on high bounce rates
- Monitor SMTP server connectivity

## Troubleshooting

### Common Issues

**"Email service not configured"**
- Check that all SMTP environment variables are set
- Verify SMTP credentials are correct
- Ensure SMTP server allows connections from your IP

**"Authentication failed"**
- Double-check SMTP username and password
- For Gmail, ensure you're using an App Password
- Verify SMTP server settings

**"Connection timeout"**
- Check firewall settings
- Verify SMTP port is not blocked
- Try different SMTP ports (587, 465, 25)

**"Emails not being delivered"**
- Check spam/junk folders
- Verify sender email is authorized
- Check domain reputation
- Monitor bounce messages

### Debug Mode
Enable debug logging by setting:
```bash
VITE_DEBUG_EMAIL=true
```

## Best Practices

1. **Use Professional Email Addresses:**
   - Use `noreply@yourdomain.com` for system emails
   - Avoid free email services for business communications

2. **Monitor Email Performance:**
   - Track delivery and open rates
   - Monitor bounce and complaint rates
   - Set up alerts for email failures

3. **Handle Email Failures Gracefully:**
   - Don't break user flows if email fails
   - Log errors for later investigation
   - Provide alternative contact methods

4. **Email Content Guidelines:**
   - Keep subject lines under 50 characters
   - Include clear call-to-action buttons
   - Use responsive HTML templates
   - Test emails across different clients

5. **Security Best Practices:**
   - Use HTTPS for all email links
   - Implement rate limiting
   - Validate email addresses
   - Monitor for suspicious activity

## Support

For issues with email configuration:
1. Check the application logs for error messages
2. Verify SMTP server connectivity
3. Test with a simple email client first
4. Contact your email provider's support

## Cost Considerations

- **Gmail:** Free for low volume, paid plans for higher volume
- **Outlook:** Free for personal use, paid for business
- **SendGrid:** Free tier (100 emails/day), paid plans for more
- **Mailgun:** Free tier (5,000 emails/month), paid for more
- **AWS SES:** Pay per email sent

Choose a provider based on your expected email volume and budget.
