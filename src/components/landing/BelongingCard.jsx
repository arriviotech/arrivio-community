import React from 'react';
import styled from 'styled-components';

const BelongingCard = ({ icon: IconComponent, badge, title, subtitle, footer }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="content">
          {/* Front Side - Icon & Header (Glassmorphism) */}
          <div className="front">
            <div className="front-content">
              <div className="icon-container">
                {IconComponent}
              </div>
              <h3 className="front-header">{title}</h3>
            </div>
          </div>

          {/* Back Side - Full Details (Yellow Heading) */}
          <div className="back">
            <div className="back-content">
              <div className="details-container">
                {badge && <span className="back-badge">{badge}</span>}
                <h2 className="back-title">{title}</h2>
                <p className="back-subtitle">{subtitle}</p>
                <div className="back-footer">
                  <span className="footer-label">{footer}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card {
    width: 100%;
    height: 320px;
    perspective: 1200px;
    position: relative;
  }

  .content {
    width: 100%;
    height: 100%;
    position: relative;
    transform-style: preserve-3d;
    transition: transform 900ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  .front,
  .back {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    border-radius: 24px;
    overflow: hidden;
  }

  /* Front side - Dark radial gradient matching header cards */
  .front {
    transform: rotateY(0deg);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: radial-gradient(circle 340px at 0% 0%, rgba(30, 30, 30, 0.4), rgba(10, 10, 10, 0.3));
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 28px 90px rgba(0, 0, 0, 0.4);
  }

  .icon-container {
    margin-bottom: 20px;
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .front-header {
    font-size: clamp(18px, 1.5vw, 22px);
    font-weight: 800;
    color: var(--text-primary);
    text-align: center;
    margin: 0;
    letter-spacing: -0.01em;
    position: relative;
    z-index: 2;
    font-family: var(--font-heading);
    opacity: 0.95;
  }

  .icon-container svg {
    width: 72px;
    height: 72px;
    color: var(--accent);
    stroke-width: 1.5;
    filter: drop-shadow(0 0 18px var(--accent-glow));
    opacity: 0.9;
  }

  /* Back side - Dark radial gradient matching header/page cards */
  .back {
    transform: rotateY(180deg);
    display: flex;
    flex-direction: column;
    padding: 24px;
    justify-content: center;
    background: radial-gradient(circle 340px at 0% 0%, rgba(30, 30, 30, 0.4), rgba(10, 10, 10, 0.3));
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 28px 90px rgba(0, 0, 0, 0.4);
  }

  .back-content {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .details-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .back-badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: rgba(255, 255, 255, 0.65);
    margin-bottom: 8px;
  }

  .back-title {
    font-size: clamp(22px, 2.2vw, 28px);
    font-weight: 900;
    color: var(--accent);
    line-height: 1.1;
    margin: 0;
    letter-spacing: -0.04em;
    font-family: var(--font-heading);
  }

  .back-subtitle {
    font-size: clamp(14px, 1.1vw, 17px);
    color: var(--text-secondary);
    line-height: 1.5;
    margin: 0;
    font-family: var(--font-body);
  }

  .back-footer {
    display: flex;
    flex-direction: column;
    margin-top: 8px;
  }

  .footer-label {
    font-size: 14px;
    font-weight: 700;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  /* Hover effect for back side border */
  .card:hover .back {
    border-color: var(--accent-border);
  }

  /* Hover flip logic */
  .card:hover .content {
    transform: rotateY(180deg);
  }

  @keyframes float {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(25px, 35px) scale(1.1); }
  }
`;

export default BelongingCard;
