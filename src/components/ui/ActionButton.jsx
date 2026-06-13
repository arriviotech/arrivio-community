import React from 'react';
import styled from 'styled-components';

const ActionButton = ({ children, onClick, className = '', style = {}, type = "button", disabled = false }) => {
  return (
    <StyledWrapper>
      <button
        className={`slice-button ${className || ''}`}
        onClick={onClick}
        style={{ ...style, opacity: disabled ? 0.6 : 1, pointerEvents: disabled ? 'none' : 'auto' }}
        type={type}
        disabled={disabled}
      >
        <span className="text">{children}</span>
      </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: inline-block;

  @media (max-width: 640px) {
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .slice-button {
    --accent-color: var(--accent);
    --size-letter: 11px;

    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    outline: none;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    padding: 0.8rem 2.5rem;
    white-space: nowrap;
    gap: 0.6rem;
    font-size: var(--size-letter);
    font-family: var(--font-heading);
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    border-radius: 1rem;
    overflow: hidden;
    min-width: 12.5rem;
    text-decoration: none;
    vertical-align: middle;
    /* Separate transitions for each property — no shorthand 'all' */
    transition:
      border-color 400ms cubic-bezier(0.83, 0, 0.17, 1),
      background 400ms cubic-bezier(0.83, 0, 0.17, 1),
      transform 150ms ease;

    & > .text {
      position: relative;
      z-index: 1;
      color: var(--text-primary);
      transition: color 400ms cubic-bezier(0.83, 0, 0.17, 1);
      pointer-events: none;
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    /* The diagonal fill slice */
    &::after {
      content: "";
      width: 0;
      height: calc(300% + 2rem);
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(30deg);
      background-color: var(--accent-color);
      transition: width 800ms cubic-bezier(0.83, 0, 0.17, 1);
      z-index: 0;
    }

    &:hover {
      border-color: var(--accent-color);
      background: rgba(255, 255, 255, 0.06);

      & > .text {
        color: var(--accent-text, #000);
      }

      &::after {
        width: calc(130% + 2rem);
      }
    }

    &:active {
      transform: scale(0.97);
      border-color: var(--accent-color);
      background: rgba(255, 255, 255, 0.06);

      & > .text {
        color: var(--accent-text, #000);
      }

      &::after {
        width: calc(130% + 2rem);
      }
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
      filter: grayscale(1);
      border-color: var(--border);
      background: transparent;
      backdrop-filter: none;

      &::after {
        display: none;
      }

      .text {
        color: var(--text-subtle);
      }
    }
  }

  @media (max-width: 640px) {
    .slice-button {
      width: 100%;
      min-width: unset;
      max-width: 18rem;
      padding: 0.8rem 2rem;
      --size-letter: 11px;
    }
  }
`;

export default ActionButton;
