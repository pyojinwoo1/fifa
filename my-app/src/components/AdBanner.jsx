// src/components/AdBanner.jsx
import React, { useEffect } from "react";

const AdBanner = ({ slot, format = "auto", style = { display: "block" } }) => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("Adsense error", err);
    }
  }, [slot]);

  return (
    <ins
      className="adsbygoogle"
      style={style}
      data-ad-client="ca-pub-9901625011127724"
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    ></ins>
  );
};

export default AdBanner;
