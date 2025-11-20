import { useEffect } from 'react';

interface VisitorData {
  websiteId: string;
  path: string;
  referrer: string;
  screenWidth: number;
  screenHeight: number;
  language: string;
  timestamp: string;
}

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const useVisitorTracking = (websiteId: string) => {
  useEffect(() => {
    if (!websiteId) return;

    const trackVisit = async () => {
      const visitorData: VisitorData = {
        websiteId,
        path: window.location.pathname,
        referrer: document.referrer,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        language: navigator.language,
        timestamp: new Date().toISOString(),
      };

      try {
        await fetch(`${API_URL}/api/visits`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(visitorData),
        });
      } catch (error) {
        console.error('Error tracking visit:', error);
      }
    };

    trackVisit();
  }, [websiteId]);
};

export default useVisitorTracking;
