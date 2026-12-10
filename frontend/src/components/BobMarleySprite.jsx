import React from "react";
import "./BobMarleySprite.css";

/**
 * Pixel-art character sprite of Bob Marley placed beside the chat window.
 * Switches from relaxed idle pose to thinking pose with floating pixel '?' marks
 * while the chatbot delays its response.
 *
 * @param {object} props
 * @param {boolean} props.isThinking - True while waiting for Bob's reply.
 */
export default function BobMarleySprite({ isThinking = false }) {
  return (
    <div
      className={`bob-sprite-stage ${isThinking ? "is-thinking" : "is-idle"}`}
      aria-label={isThinking ? "Bob Marley is thinking" : "Bob Marley"}
    >
      {/* Floating Pixel Question Marks (only visible during thinking delay) */}
      {isThinking && (
        <div className="thinking-marks" aria-hidden="true">
          {/* Question Mark 1 (Gold) */}
          <svg
            className="pixel-qmark qmark-1"
            viewBox="0 0 7 9"
            shapeRendering="crispEdges"
          >
            <rect x="2" y="0" width="3" height="1" fill="#1b1410" />
            <rect x="1" y="1" width="1" height="2" fill="#1b1410" />
            <rect x="5" y="1" width="1" height="3" fill="#1b1410" />
            <rect x="3" y="4" width="2" height="1" fill="#1b1410" />
            <rect x="3" y="5" width="1" height="1" fill="#1b1410" />
            <rect x="3" y="7" width="1" height="1" fill="#1b1410" />
            <rect x="2" y="1" width="3" height="1" fill="#ffd43b" />
            <rect x="4" y="2" width="1" height="2" fill="#ffd43b" />
            <rect x="3" y="4" width="1" height="1" fill="#ffd43b" />
            <rect x="3" y="7" width="1" height="1" fill="#ffd43b" />
          </svg>

          {/* Question Mark 2 (Green) */}
          <svg
            className="pixel-qmark qmark-2"
            viewBox="0 0 7 9"
            shapeRendering="crispEdges"
          >
            <rect x="2" y="0" width="3" height="1" fill="#1b1410" />
            <rect x="1" y="1" width="1" height="2" fill="#1b1410" />
            <rect x="5" y="1" width="1" height="3" fill="#1b1410" />
            <rect x="3" y="4" width="2" height="1" fill="#1b1410" />
            <rect x="3" y="5" width="1" height="1" fill="#1b1410" />
            <rect x="3" y="7" width="1" height="1" fill="#1b1410" />
            <rect x="2" y="1" width="3" height="1" fill="#40c057" />
            <rect x="4" y="2" width="1" height="2" fill="#40c057" />
            <rect x="3" y="4" width="1" height="1" fill="#40c057" />
            <rect x="3" y="7" width="1" height="1" fill="#40c057" />
          </svg>

          {/* Question Mark 3 (Red) */}
          <svg
            className="pixel-qmark qmark-3"
            viewBox="0 0 7 9"
            shapeRendering="crispEdges"
          >
            <rect x="2" y="0" width="3" height="1" fill="#1b1410" />
            <rect x="1" y="1" width="1" height="2" fill="#1b1410" />
            <rect x="5" y="1" width="1" height="3" fill="#1b1410" />
            <rect x="3" y="4" width="2" height="1" fill="#1b1410" />
            <rect x="3" y="5" width="1" height="1" fill="#1b1410" />
            <rect x="3" y="7" width="1" height="1" fill="#1b1410" />
            <rect x="2" y="1" width="3" height="1" fill="#fa5252" />
            <rect x="4" y="2" width="1" height="2" fill="#fa5252" />
            <rect x="3" y="4" width="1" height="1" fill="#fa5252" />
            <rect x="3" y="7" width="1" height="1" fill="#fa5252" />
          </svg>
        </div>
      )}

      {/* Pixel Art Bob Marley Character (32x48 pixel grid) */}
      <svg
        className="bob-pixel-svg"
        viewBox="0 0 32 48"
        shapeRendering="crispEdges"
      >
        {/* Ground Shadow */}
        <rect x="8" y="45" width="16" height="2" fill="rgba(0,0,0,0.32)" />
        <rect x="10" y="44" width="12" height="1" fill="rgba(0,0,0,0.22)" />

        {/* Acoustic Guitar Body behind back (16Personalities-style signature prop) */}
        <rect x="21" y="20" width="6" height="9" fill="#b86b28" />
        <rect x="22" y="19" width="4" height="11" fill="#d4843a" />
        <rect x="23" y="23" width="2" height="2" fill="#3d220e" />
        <rect x="23" y="15" width="2" height="5" fill="#593317" />

        {/* Back Dreadlocks */}
        <rect x="8" y="9" width="16" height="16" fill="#1c1614" />
        <rect x="7" y="11" width="2" height="15" fill="#1c1614" />
        <rect x="23" y="11" width="2" height="15" fill="#1c1614" />
        <rect x="9" y="13" width="1" height="12" fill="#362b27" />
        <rect x="22" y="13" width="1" height="12" fill="#362b27" />

        {/* Rasta Tam / Beanie */}
        <rect x="10" y="2" width="12" height="2" fill="#d93829" />
        <rect x="8" y="4" width="16" height="2" fill="#d93829" />
        <rect x="8" y="6" width="16" height="2" fill="#f4c430" />
        <rect x="9" y="8" width="14" height="2" fill="#1e824c" />

        {/* Head & Face */}
        <rect x="11" y="10" width="10" height="8" fill="#7d4c2a" />
        <rect x="11" y="16" width="10" height="2" fill="#633a1e" />
        {/* Sideburns & Beard */}
        <rect x="11" y="14" width="1" height="4" fill="#1c1614" />
        <rect x="20" y="14" width="1" height="4" fill="#1c1614" />
        <rect x="13" y="17" width="6" height="1" fill="#1c1614" />

        {/* Front Dreadlocks framing face */}
        <rect x="9" y="10" width="2" height="16" fill="#1c1614" />
        <rect x="21" y="10" width="2" height="15" fill="#1c1614" />
        <rect x="8" y="14" width="1" height="13" fill="#2b221f" />
        <rect x="23" y="14" width="1" height="12" fill="#2b221f" />

        {/* Facial Expression: Changes between Default and Thinking */}
        {!isThinking ? (
          <g className="face-default">
            {/* Eyes looking forward */}
            <rect x="13" y="12" width="2" height="2" fill="#ffffff" />
            <rect x="14" y="12" width="1" height="2" fill="#1c1614" />
            <rect x="17" y="12" width="2" height="2" fill="#ffffff" />
            <rect x="18" y="12" width="1" height="2" fill="#1c1614" />
            {/* Warm Smile */}
            <rect x="14" y="15" width="4" height="1" fill="#ffffff" />
            <rect x="13" y="14" width="1" height="1" fill="#4a2812" />
            <rect x="18" y="14" width="1" height="1" fill="#4a2812" />
          </g>
        ) : (
          <g className="face-thinking">
            {/* Eyebrows raised / pondering */}
            <rect x="13" y="11" width="2" height="1" fill="#1c1614" />
            <rect x="17" y="10" width="2" height="1" fill="#1c1614" />
            {/* Eyes glancing up-right toward question marks */}
            <rect x="13" y="12" width="2" height="2" fill="#ffffff" />
            <rect x="14" y="12" width="1" height="1" fill="#1c1614" />
            <rect x="17" y="12" width="2" height="2" fill="#ffffff" />
            <rect x="18" y="12" width="1" height="1" fill="#1c1614" />
            {/* Thoughtful pursed mouth */}
            <rect x="15" y="15" width="3" height="1" fill="#4a2812" />
          </g>
        )}

        {/* Neck */}
        <rect x="14" y="18" width="4" height="2" fill="#6e4123" />

        {/* Torso: Open Denim Shirt + Cream Tee */}
        <rect x="11" y="20" width="10" height="12" fill="#3a6ea5" />
        <rect x="14" y="20" width="4" height="12" fill="#f5efe0" />
        {/* Guitar Strap across chest */}
        <rect x="13" y="20" width="2" height="3" fill="#d93829" />
        <rect x="15" y="23" width="2" height="3" fill="#f4c430" />
        <rect x="17" y="26" width="2" height="3" fill="#1e824c" />

        {/* Legs (Denim Jeans) */}
        <rect x="11" y="32" width="4" height="11" fill="#274466" />
        <rect x="17" y="32" width="4" height="11" fill="#274466" />
        <rect x="12" y="32" width="1" height="10" fill="#355882" />
        <rect x="18" y="32" width="1" height="10" fill="#355882" />

        {/* Boots */}
        <rect x="10" y="43" width="5" height="2" fill="#3b2516" />
        <rect x="17" y="43" width="5" height="2" fill="#3b2516" />

        {/* Arms: Default Relaxed Pose vs. Thinking Hand-on-Chin Pose */}
        {!isThinking ? (
          <g className="arms-default">
            {/* Left arm relaxed at side */}
            <rect x="8" y="20" width="3" height="9" fill="#3a6ea5" />
            <rect x="8" y="29" width="3" height="3" fill="#7d4c2a" />
            {/* Right arm relaxed at side */}
            <rect x="21" y="20" width="3" height="9" fill="#3a6ea5" />
            <rect x="21" y="29" width="3" height="3" fill="#7d4c2a" />
          </g>
        ) : (
          <g className="arms-thinking">
            {/* Left arm folded across waist supporting thinking elbow */}
            <rect x="8" y="20" width="3" height="7" fill="#3a6ea5" />
            <rect x="10" y="25" width="9" height="3" fill="#3a6ea5" />
            {/* Right arm bent upward with hand resting on chin */}
            <rect x="19" y="21" width="3" height="6" fill="#3a6ea5" />
            <rect x="17" y="18" width="3" height="4" fill="#7d4c2a" />
            <rect x="16" y="16" width="3" height="2" fill="#8f5832" />
          </g>
        )}
      </svg>

      <div className="bob-sprite-badge">
        {isThinking ? "Thinking..." : "Bob Marley"}
      </div>
    </div>
  );
}