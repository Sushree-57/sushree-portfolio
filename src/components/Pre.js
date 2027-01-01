import React from "react";

function Pre({ load }) {
  return (
    <div id="preloader" className={load ? "preloader-visible" : "preloader-hidden"} aria-hidden={!load}>
      <div className="preloader-inner">
        <span className="preloader-mark">
          Sushree<span className="preloader-dot">.</span>
        </span>
        <span className="preloader-sub">Frontend &amp; GIS Portfolio</span>
        <div className="preloader-bar">
          <div className="preloader-bar-fill" />
        </div>
      </div>
    </div>
  );
}

export default Pre;
