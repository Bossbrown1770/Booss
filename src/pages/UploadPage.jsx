import React, { useState, useEffect, useRef, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [uploadedMedia, setUploadedMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const blobUrlsRef = useRef(new Set()); // Track all created blob URLs
  const { adminAccess } = useContext(AuthContext);

  // Fetch uploaded media on component mount
  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const res = await axios.get('/api/media');
      setUploadedMedia(res.data);
    } catch (err) {
      console.error('Error fetching media:', err);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage('Please select a file to upload.');
      return;
    }

    if (!adminAccess) {
      setMessage('Admin access required to upload files.');
      navigate('/admin-login');
      return;
    }

    setLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('media', file);

    try {
      await axios.post('/api/media/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage('File uploaded successfully!');
      setFile(null);
      // Refresh the media list
      await fetchMedia();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.msg || 'File upload failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (mediaId) => {
    if (!adminAccess) {
      setMessage('Admin access required to delete files.');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this file?')) {
      return;
    }

    try {
      await axios.delete(`/api/media/${mediaId}`);
      
      // Clean up blob URL
      if (mediaUrls[mediaId]) {
        const url = mediaUrls[mediaId];
        URL.revokeObjectURL(url);
        blobUrlsRef.current.delete(url);
        setMediaUrls(prev => {
          const newUrls = { ...prev };
          delete newUrls[mediaId];
          return newUrls;
        });
      }
      
      setMessage('File deleted successfully!');
      // Refresh the media list
      await fetchMedia();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.msg || 'File deletion failed.');
    }
  };

  // State to store blob URLs for media
  const [mediaUrls, setMediaUrls] = useState({});

  // Fetch media file and create blob URL
  const fetchMediaUrl = async (mediaId) => {
    // Check if we already have this URL cached
    if (mediaUrls[mediaId]) {
      return mediaUrls[mediaId];
    }

    try {
      const response = await axios.get(`/api/media/${mediaId}`, {
        responseType: 'blob', // Important: fetch as blob
      });

      // Create object URL from blob
      const blobUrl = URL.createObjectURL(response.data);
      
      // Track the URL for cleanup
      blobUrlsRef.current.add(blobUrl);
      
      // Cache the URL
      setMediaUrls(prev => ({
        ...prev,
        [mediaId]: blobUrl,
      }));

      return blobUrl;
    } catch (err) {
      console.error('Error fetching media:', err);
      return null;
    }
  };

  // Load media URLs when uploadedMedia changes
  useEffect(() => {
    uploadedMedia.forEach((media) => {
      if (!mediaUrls[media._id]) {
        fetchMediaUrl(media._id);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploadedMedia]);

  // Cleanup: revoke all object URLs when component unmounts
  useEffect(() => {
    return () => {
      blobUrlsRef.current.forEach(url => {
        URL.revokeObjectURL(url);
      });
      blobUrlsRef.current.clear();
    };
  }, []);

  // Helper function to determine if media is a video
  const isVideo = (mimetype) => {
    return mimetype && mimetype.startsWith('video/');
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Media Management</h1>
      
      {/* Upload Form - Only for Admins */}
      {adminAccess && (
        <div className="card p-4 shadow-sm mx-auto mb-5" style={{ maxWidth: '500px' }}>
          <h3 className="text-center mb-3">Upload New Media</h3>
          <form onSubmit={handleUpload}>
            <div className="mb-3">
              <label htmlFor="mediaFile" className="form-label">Select Image or Video</label>
              <input
                type="file"
                className="form-control"
                id="mediaFile"
                accept="image/*,video/*"
                onChange={handleFileChange}
                disabled={loading}
              />
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </form>
          {message && (
            <div className={`mt-3 alert text-center ${message.includes('success') ? 'alert-success' : 'alert-info'}`}>
              {message}
            </div>
          )}
        </div>
      )}

      {!adminAccess && (
        <div className="alert alert-warning text-center">
          Admin access required to upload or delete media. Please log in as admin.
        </div>
      )}

      {/* Display Uploaded Media */}
      {uploadedMedia.length > 0 && (
        <div className="mt-5">
          <h2 className="text-center mb-4">Your Uploaded Media</h2>
          <div className="row">
            {uploadedMedia.map((media) => (
              <div key={media._id} className="col-md-4 col-sm-6 mb-4">
                <div className="card gallery-card h-100">
                  {isVideo(media.mimetype) ? (
                    <video 
                      src={mediaUrls[media._id] || ''} 
                      className="card-img-top" 
                      controls 
                      style={{ maxHeight: '300px', objectFit: 'cover', width: '100%' }}
                    >
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img 
                      src={mediaUrls[media._id] || ''} 
                      className="card-img-top" 
                      alt={media.originalname}
                      style={{ maxHeight: '300px', objectFit: 'cover', width: '100%' }}
                    />
                  )}
                  <div className="card-body">
                    <h6 className="card-title">{media.originalname}</h6>
                    <p className="card-text text-secondary small">
                      {new Date(media.uploadDate).toLocaleDateString()}
                      <br />
                      Size: {(media.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    {adminAccess && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(media._id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {uploadedMedia.length === 0 && (
        <div className="text-center text-muted">
          <p>No media uploaded yet. Upload your first file above!</p>
        </div>
      )}
    </div>
  );
};

export default UploadPage;
