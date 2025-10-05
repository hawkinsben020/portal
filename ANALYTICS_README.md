# Analytics Integration Guide

This guide explains how to set up and use the analytics integration for production deployment.

## Overview

The application includes comprehensive analytics integration with support for multiple analytics providers:

- **Google Analytics 4** - Web analytics and user behavior tracking
- **Mixpanel** - Product analytics and user engagement
- **Amplitude** - Product analytics and behavioral insights
- **Segment** - Customer data platform for multiple destinations

## Environment Configuration

Add the following environment variables to your `.env.local` file:

```bash
# Analytics Configuration
# Comma-separated list of analytics providers to enable
VITE_ANALYTICS_PROVIDERS=google_analytics,mixpanel

# Google Analytics 4
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Mixpanel
VITE_MIXPANEL_TOKEN=your_mixpanel_token_here

# Amplitude
VITE_AMPLITUDE_API_KEY=your_amplitude_api_key_here

# Segment
VITE_SEGMENT_WRITE_KEY=your_segment_write_key_here

# Enable analytics in development (default: false)
VITE_ENABLE_ANALYTICS=false
```

## Google Analytics 4 Setup

1. **Create a GA4 Property:**
   - Go to [Google Analytics](https://analytics.google.com/)
   - Create a new GA4 property for your application
   - Get your Measurement ID (format: G-XXXXXXXXXX)

2. **Configure Data Streams:**
   - Add your domain as a data stream
   - Configure enhanced measurement events

3. **Set Environment Variable:**
   ```bash
   VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

## Mixpanel Setup

1. **Create a Mixpanel Project:**
   - Go to [Mixpanel](https://mixpanel.com/)
   - Create a new project
   - Get your project token

2. **Set Environment Variable:**
   ```bash
   VITE_MIXPANEL_TOKEN=your_mixpanel_token_here
   ```

## Amplitude Setup

1. **Create an Amplitude Project:**
   - Go to [Amplitude](https://amplitude.com/)
   - Create a new project
   - Get your API key

2. **Set Environment Variable:**
   ```bash
   VITE_AMPLITUDE_API_KEY=your_amplitude_api_key_here
   ```

## Segment Setup

1. **Create a Segment Source:**
   - Go to [Segment](https://segment.com/)
   - Create a new JavaScript source
   - Get your write key

2. **Set Environment Variable:**
   ```bash
   VITE_SEGMENT_WRITE_KEY=your_segment_write_key_here
   ```

## Automatic Tracking

The analytics service automatically tracks:

### Page Views
- All route changes are tracked as page views
- Includes referrer information and user context

### User Authentication
- Login events with user type
- Registration events with company information
- Logout events

### Performance Metrics
- Core Web Vitals (CLS, FCP, LCP, TTFB)
- Navigation timing
- Custom performance metrics

### Error Tracking
- JavaScript errors
- Unhandled promise rejections
- Application errors with context

## Manual Tracking

Use the provided utility functions for custom tracking:

```typescript
import {
  trackUserAction,
  trackButtonClick,
  trackFormSubmit,
  trackFileOperation,
  trackCommunicationAction,
  trackProjectAction,
  trackAppUsage,
  trackSearch,
  trackFeatureUsage
} from '../utils/userActionTracking';

// Track button clicks
trackButtonClick('save_button', 'project_form');

// Track form submissions
trackFormSubmit('contact_form', true, { form_version: 'v2' });

// Track file operations
trackFileOperation('upload', 'pdf', 2048576, { category: 'contract' });

// Track communication actions
trackCommunicationAction('send_message', { thread_id: '123', message_length: 150 });

// Track project actions
trackProjectAction('create', 'project_456', { budget: 50000 });

// Track app usage
trackAppUsage('Hawk AI Portal', 'launch');

// Track searches
trackSearch('machine learning', 'projects', 5);

// Track feature usage
trackFeatureUsage('advanced_filters', 'apply', { filter_count: 3 });
```

## Custom Events

Track custom events using the analytics service directly:

```typescript
import { analyticsService } from '../services/analyticsService';

analyticsService.trackEvent({
  name: 'custom_event',
  parameters: {
    category: 'engagement',
    action: 'share',
    label: 'social_media',
    value: 1
  }
});
```

## User Properties

Set user properties for better segmentation:

```typescript
import { analyticsService } from '../services/analyticsService';

analyticsService.setUserProperties({
  user_type: 'premium',
  subscription_plan: 'enterprise',
  company_size: '100-500',
  industry: 'technology'
});
```

## Development vs Production

- **Development:** Analytics are disabled by default
- **Production:** Analytics are enabled automatically
- **Override:** Set `VITE_ENABLE_ANALYTICS=true` to enable in development

## Privacy Considerations

- Respect user privacy and GDPR requirements
- Consider implementing consent management
- Anonymize sensitive user data
- Provide opt-out mechanisms

## Troubleshooting

### Analytics Not Working

1. Check environment variables are set correctly
2. Verify provider credentials are valid
3. Check browser console for errors
4. Ensure analytics scripts load properly

### Missing Events

1. Verify event names and parameters
2. Check if analytics service is initialized
3. Confirm provider is enabled in configuration
4. Check network requests in browser dev tools

### Performance Impact

- Analytics scripts are loaded asynchronously
- Events are batched to minimize performance impact
- Failed analytics calls don't break the application
- Consider implementing sampling for high-traffic applications

## Best Practices

1. **Consistent Naming:** Use consistent event names and parameters
2. **Data Quality:** Validate data before sending to analytics
3. **Privacy First:** Always consider user privacy
4. **Performance:** Monitor the performance impact of analytics
5. **Testing:** Test analytics in staging before production
6. **Documentation:** Document custom events and their purposes

## Support

For issues with analytics integration:
1. Check the browser console for errors
2. Verify environment configuration
3. Test with a single provider first
4. Review provider-specific documentation
