import React from 'react';
import './BorderGlow.css';

/**
 * Parses "h s l" or "h, s, l" strings into a consistent HSL object.
 */
function parseHSL(hslStr) {
  const match = hslStr.match(/([\d.]+)[,\s]+([\d.]+)[%,\s]+([\d.]+)[%]?/);
  if (!match) return { h: 45, s: 85, l: 70 }; // Default Arrivio Gold
  return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
}

/**
 * BorderGlow Wrapper
 * A simplified version that provides a uniform, all-around glowing border on hover.
 */
const BorderGlow = ({
  children,
  className = '',
  glowColor = '45 85 70', // Arrivio Gold
  backgroundColor = 'radial-gradient(circle 340px at 0% 0%, #2a2a2a, #0c0d0d)',
  borderRadius = 36,
  glowIntensity = 1.0,
}) => {
  const { h, s, l } = parseHSL(glowColor);
  const glowHSL = `${h}, ${s}%, ${l}%`;

  return (
    <div
      className={`border-glow-card ${className}`}
      style={{
        '--card-bg': backgroundColor,
        '--border-radius': `${borderRadius}px`,
        '--glow-hsl': glowHSL,
        '--glow-intensity': glowIntensity,
      }}
    >
      <div className="border-glow-inner">
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;
