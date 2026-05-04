import mixpanel from 'mixpanel-browser';

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN || '';

if (MIXPANEL_TOKEN) {
  mixpanel.init(MIXPANEL_TOKEN, {
    debug: process.env.NODE_ENV === 'development',
    track_pageview: true,
    persistence: 'localStorage',
  });
}

export const trackEvent = (eventName: string, properties?: any) => {
  if (MIXPANEL_TOKEN) {
    mixpanel.track(eventName, properties);
  } else {
    console.log(`[Mixpanel Mock]: ${eventName}`, properties);
  }
};

export default mixpanel;
