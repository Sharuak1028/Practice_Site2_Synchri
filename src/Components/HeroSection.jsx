import React from 'react';
import './HeroSection.css';
// import your video file, e.g., import video from './path/to/video.mp4';

const HeroSection = () => {
  return (
    <section className="hero-container">
      <video className="hero-video" autoPlay loop muted>
        {/* Uncomment and use your video source */}
        {/* <source src={video} type="video/mp4" /> */}
        Your browser does not support the video tag.
      </video>
      <div className="hero-content">
        <h1>Trade. Thrive. Triumph.</h1>
        <p>Start Trading with Us Today & Accelerate Your Growth</p>
        <div className="hero-buttons">
          <button className="start-trading-btn">Start Trading</button>
          <button className="market-research-btn">Market Research Brief</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;