import React from 'react';
import './TrailerModal.css';

const TrailerModal = ({ videoKey, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="btn-close" onClick={onClose}>×</button>
        {videoKey ? (
          <div className="video-responsive">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="no-video">
            <h2>Trailer for this movie is currently unavailable.</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrailerModal;
