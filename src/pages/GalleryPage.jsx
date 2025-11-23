import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const GalleryPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [allMedia, setAllMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mediaUrls, setMediaUrls] = useState({});
  const blobUrlsRef = useRef(new Set());
  const imagesPerPage = 9; // Display 9 images per page

  // Fetch media from database
  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const res = await axios.get('/api/media');
      setAllMedia(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching media:', err);
      setLoading(false);
    }
  };

  // Fetch media file and create blob URL
  const fetchMediaUrl = async (mediaId) => {
    if (mediaUrls[mediaId]) {
      return mediaUrls[mediaId];
    }

    try {
      const response = await axios.get(`/api/media/${mediaId}`, {
        responseType: 'blob',
      });

      const blobUrl = URL.createObjectURL(response.data);
      blobUrlsRef.current.add(blobUrl);
      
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

  // Load media URLs when allMedia changes
  useEffect(() => {
    allMedia.forEach((media) => {
      if (!mediaUrls[media._id]) {
        fetchMediaUrl(media._id);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allMedia]);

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

  const totalPages = Math.ceil(allMedia.length / imagesPerPage);

  const currentMedia = allMedia.slice(
    (currentPage - 1) * imagesPerPage,
    currentPage * imagesPerPage
  );

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 fade-in">
      <div className="text-center mb-5">
        <h1 className="display-4">Our Gallery</h1>
        <p className="lead text-secondary">A showcase of our finest work and inspiration.</p>
      </div>
      
      {allMedia.length === 0 ? (
        <div className="text-center text-muted">
          <p>No media available yet. Check back soon!</p>
        </div>
      ) : (
        <>
          <div className="row">
            {currentMedia.map(media => (
              <div key={media._id} className="col-md-4 col-sm-6 mb-4">
                <div className="card gallery-card h-100">
                  {isVideo(media.mimetype) ? (
                    <video 
                      src={mediaUrls[media._id] || ''} 
                      className="card-img-top" 
                      controls 
                      style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
                    >
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img 
                      src={mediaUrls[media._id] || ''} 
                      className="card-img-top" 
                      alt={media.originalname}
                      style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{media.originalname}</h5>
                    <p className="card-text text-secondary small">
                      Uploaded: {new Date(media.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination-controls text-center mt-4">
            <button 
              className="btn btn-outline-primary mx-2" 
              onClick={handlePrevPage} 
              disabled={currentPage === 1}
            >
              &larr; Previous
            </button>
            <span className="page-indicator">
              Page {currentPage} of {totalPages}
            </span>
            <button 
              className="btn btn-outline-primary mx-2" 
              onClick={handleNextPage} 
              disabled={currentPage === totalPages}
            >
              Next &rarr;
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default GalleryPage;