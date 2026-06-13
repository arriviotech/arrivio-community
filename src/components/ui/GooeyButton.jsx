import React, { useId } from 'react';
import styled from 'styled-components';

const GooeyButton = ({
  children,
  onClick,
  className = '',
  style = {},
  type = 'button',
  disabled = false,
}) => {
  const filterId = useId().replace(/:/g, '');

  return (
    <StyledWrapper className={className} style={style}>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="c-button c-button--gooey"
      >
        <span className="c-button__text">{children}</span>
        <span
          className="c-button__blobs"
          style={{ filter: `url(#${filterId})` }}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>

        <svg
          className="c-button__filter"
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter id={filterId}>
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                result="goo"
              />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>
      </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: inline-block;

  .c-button {
    font-weight: 800;
    font-size: 10px;
    text-decoration: none;
    padding: 0.65rem 1.1rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    position: relative;
    z-index: 1;
    border: 0;
    background: transparent;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    font-family: var(--font-heading);
    gap: 0.55rem;
    transition: transform 150ms ease;
  }

  &.w-full {
    width: 100%;
  }

  &.w-full .c-button {
    width: 100%;
  }

  .c-button:active {
    transform: scale(0.97);
  }

  .c-button--gooey {
    color: var(--text-primary);
    background-color: rgba(255, 255, 255, 0.04);
    border: 2px solid rgba(255, 255, 255, 0.14);
    position: relative;
    transition: all 700ms ease;
    border-radius: 999px;
    overflow: hidden;
  }

  .c-button__text {
    position: relative;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    pointer-events: none;
  }

  .c-button__blobs {
    height: 100%;
    overflow: hidden;
    position: absolute;
    top: 0;
    left: 0;
    bottom: -3px;
    right: -1px;
    z-index: 1;
    border-radius: 999px;
    pointer-events: none;
  }

  .c-button__blobs span {
    background-color: rgba(255, 255, 255, 0.18);
    width: 34%;
    height: 100%;
    border-radius: 100%;
    position: absolute;
    transform: scale(1.4) translateY(125%) translateZ(0);
    transition: all 700ms ease;
  }

  .c-button__blobs span:nth-child(1) {
    left: -5%;
  }

  .c-button__blobs span:nth-child(2) {
    left: 30%;
    transition-delay: 60ms;
  }

  .c-button__blobs span:nth-child(3) {
    left: 66%;
    transition-delay: 25ms;
  }

  .c-button--gooey:hover {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.24);
    background-color: rgba(255, 255, 255, 0.06);
  }

  .c-button--gooey:hover .c-button__blobs span {
    transform: scale(1.4) translateY(0) translateZ(0);
  }

  .c-button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
    filter: grayscale(1);
  }

  .c-button__filter {
    position: absolute;
    width: 0;
    height: 0;
    pointer-events: none;
  }
`;

export default GooeyButton;
