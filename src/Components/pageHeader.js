import React from "react";
import Logo from "./Logo";

/**
 * Inner-page hero banner.
 * Each page passes its own background image and subtitle.
 */
function PageHeader({ backgroundImage, title, subtitle }) {
  return (
    <header className="page-hero">
      <div className="page-hero-bg">
        <img src={backgroundImage} alt="" aria-hidden="true" />
        <div className="page-hero-overlay" />
      </div>
      <div className="page-hero-content">
        <Logo />
        {title && <h1 className="page-hero-title">{title}</h1>}
        {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
      </div>
      <div className="page-hero-wave">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,25 C480,55 960,0 1440,25 L1440,50 L0,50 Z" fill="white" />
        </svg>
      </div>
    </header>
  );
}

export default PageHeader;
