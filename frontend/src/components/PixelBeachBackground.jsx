import React from "react";
import "./PixelBeachBackground.css";

/**
 * Full-screen pixel-art Jamaican tropical beach backdrop.
 */
export default function PixelBeachBackground() {
  return (
    <div className="pixel-beach-bg" aria-hidden="true">
      <svg
        className="pixel-beach-svg"
        viewBox="0 0 160 90"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
      >
        {/* Stepped Pixel Sky */}
        <rect x="0" y="0" width="160" height="12" fill="#4aa8d8" />
        <rect x="0" y="12" width="160" height="12" fill="#6bc2e8" />
        <rect x="0" y="24" width="160" height="11" fill="#9bdbf2" />
        <rect x="0" y="35" width="160" height="8" fill="#fbe09c" />
        <rect x="0" y="43" width="160" height="5" fill="#f7b96b" />

        {/* Pixel Sun */}
        <rect x="122" y="14" width="12" height="12" fill="#ffe875" />
        <rect x="120" y="16" width="16" height="8" fill="#ffe875" />
        <rect x="124" y="12" width="8" height="16" fill="#ffe875" />
        <rect x="123" y="15" width="10" height="10" fill="#fff7c2" />

        {/* Pixel Clouds */}
        <g className="pixel-cloud-slow">
          <rect x="22" y="11" width="16" height="3" fill="#ffffff" />
          <rect x="25" y="9" width="10" height="2" fill="#ffffff" />
          <rect x="20" y="13" width="20" height="2" fill="#e6f4fa" />
        </g>
        <g className="pixel-cloud-fast">
          <rect x="76" y="16" width="14" height="3" fill="#ffffff" />
          <rect x="79" y="14" width="8" height="2" fill="#ffffff" />
          <rect x="75" y="18" width="16" height="2" fill="#e6f4fa" />
        </g>

        {/* Distant Blue Mountains */}
        <polygon points="0,48 0,41 12,36 26,42 40,35 56,43 72,38 86,48" fill="#4f7c8a" />
        <polygon points="68,48 84,39 102,34 118,41 136,37 152,42 160,40 160,48" fill="#3f6978" />

        {/* Caribbean Sea */}
        <rect x="0" y="48" width="160" height="5" fill="#17859c" />
        <rect x="0" y="53" width="160" height="6" fill="#20a7b8" />
        <rect x="0" y="59" width="160" height="6" fill="#3cc9cf" />

        {/* Animated Wave Glints */}
        <g className="pixel-waves">
          <rect x="18" y="51" width="8" height="1" fill="#8ceef2" />
          <rect x="54" y="55" width="11" height="1" fill="#b8f7fa" />
          <rect x="98" y="52" width="9" height="1" fill="#8ceef2" />
          <rect x="132" y="57" width="10" height="1" fill="#b8f7fa" />
          <rect x="34" y="61" width="14" height="1" fill="#ffffff" />
          <rect x="84" y="62" width="16" height="1" fill="#ffffff" />
          <rect x="122" y="61" width="12" height="1" fill="#ffffff" />
        </g>

        {/* Shoreline Foam */}
        <rect x="0" y="65" width="160" height="2" fill="#d9f9fa" />
        <rect x="8" y="67" width="24" height="1" fill="#ffffff" />
        <rect x="48" y="67" width="32" height="1" fill="#ffffff" />
        <rect x="96" y="67" width="28" height="1" fill="#ffffff" />
        <rect x="136" y="67" width="20" height="1" fill="#ffffff" />

        {/* Golden Sand Beach */}
        <rect x="0" y="68" width="160" height="6" fill="#f5d589" />
        <rect x="0" y="74" width="160" height="8" fill="#ecc06b" />
        <rect x="0" y="82" width="160" height="8" fill="#dfa952" />

        {/* Sand Texture & Shells */}
        <rect x="28" y="72" width="2" height="1" fill="#cfa04c" />
        <rect x="64" y="77" width="2" height="1" fill="#fff4d4" />
        <rect x="112" y="75" width="3" height="1" fill="#cfa04c" />
        <rect x="142" y="80" width="2" height="1" fill="#fff4d4" />
        <rect x="46" y="84" width="3" height="1" fill="#c7923e" />

        {/* Left Palm Tree */}
        <g>
          {/* Trunk */}
          <rect x="7" y="76" width="4" height="6" fill="#6e472b" />
          <rect x="8" y="69" width="4" height="7" fill="#7d5233" />
          <rect x="9" y="62" width="4" height="7" fill="#6e472b" />
          <rect x="11" y="55" width="3" height="7" fill="#7d5233" />
          <rect x="12" y="49" width="3" height="6" fill="#6e472b" />
          {/* Coconuts */}
          <rect x="11" y="49" width="2" height="2" fill="#4a2e1b" />
          <rect x="14" y="50" width="2" height="2" fill="#4a2e1b" />
          {/* Fronds */}
          <g className="palm-fronds-left">
            <rect x="3" y="45" width="10" height="2" fill="#237a3b" />
            <rect x="1" y="47" width="6" height="2" fill="#2e994b" />
            <rect x="14" y="44" width="11" height="2" fill="#237a3b" />
            <rect x="21" y="46" width="6" height="2" fill="#2e994b" />
            <rect x="6" y="42" width="8" height="2" fill="#3cb35c" />
            <rect x="14" y="42" width="8" height="2" fill="#3cb35c" />
            <rect x="12" y="47" width="4" height="3" fill="#1b5e2e" />
          </g>
        </g>

        {/* Right Palm Tree */}
        <g>
          <rect x="149" y="78" width="4" height="6" fill="#6e472b" />
          <rect x="148" y="71" width="4" height="7" fill="#7d5233" />
          <rect x="146" y="64" width="4" height="7" fill="#6e472b" />
          <rect x="145" y="58" width="3" height="6" fill="#7d5233" />
          <g className="palm-fronds-right">
            <rect x="136" y="54" width="10" height="2" fill="#237a3b" />
            <rect x="133" y="56" width="5" height="2" fill="#2e994b" />
            <rect x="147" y="53" width="10" height="2" fill="#237a3b" />
            <rect x="153" y="55" width="5" height="2" fill="#2e994b" />
            <rect x="140" y="51" width="12" height="2" fill="#3cb35c" />
          </g>
        </g>
      </svg>
      <div className="pixel-beach-scrim" />
    </div>
  );
}