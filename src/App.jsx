import React, { useContext } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage'; // Updated import
import UploadPage from './pages/UploadPage';
import { AuthContext } from './AuthContext'; // Import AuthContext
import './pages/PageStyles.css';

const ProtectedRoute = ({ children }) => {
  const { adminAccess, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Loading...</div>; // Or a more sophisticated loading spinner
  }

  if (!adminAccess) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

function App() {
  const location = useLocation();
  const getPageClass = () => {
    switch (location.pathname) {
      case '/':
        return 'home-page';
      case '/about':
        return 'about-page';
      case '/services':
        return 'services-page';
      case '/gallery':
        return 'gallery-page';
      case '/contact':
        return 'contact-page';
      case '/admin-login': // New case for admin login page
        return 'admin-login-page';
      case '/upload':
        return 'upload-page';
      default:
        return '';
    }
  };

  return (
    <>
      <Navbar />
      <div className={`page-container ${getPageClass()}`}>
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin-login" element={<AdminLoginPage />} /> {/* Updated route */}
            <Route
              path="/upload"
              element={
                <ProtectedRoute>
                  <UploadPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;