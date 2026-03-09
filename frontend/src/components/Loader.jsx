import React from 'react';
import './Loader.css';

const Loader = ({ fullScreen = false }) => {
  return (
    <div className={`loader-container ${fullScreen ? 'full-screen' : ''}`}>
      <div className="custom-loader"></div>
    </div>
  );
};

export default Loader;
