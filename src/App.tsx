import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Home from './components/Home';
import ProjectDetail from './components/ProjectDetail';
import { useEffect } from 'react';
import useVisitorTracking from './hooks/useVisitorTracking';

// This component will handle the tracking
const TrackingWrapper = () => {
  const location = useLocation();
  
  // Initialize tracking with your website ID from the admin panel
  useVisitorTracking('your-website-id-here');
  
  // Track page views when the route changes
  useEffect(() => {
    // This will trigger the tracking when the route changes
    // The actual tracking is handled by the useVisitorTracking hook
  }, [location.pathname]);
  
  return null;
};

function App() {
  return (
    <LanguageProvider>
      <Router>
        {/* Add the tracking wrapper inside Router but outside Routes */}
        <TrackingWrapper />
        <div className="min-h-screen bg-white">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
