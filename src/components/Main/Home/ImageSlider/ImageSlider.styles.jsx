import { keyframes, styled } from "styled-components";
import {
  appwhite,
  goldbutton,
  goldbuttonhover,
  goldgradient,
  lightgold,
  navy,
  skylight,
} from "../../../../utils/colors.styles.jsx";

export const $Hero = styled.section`
  position: relative;
  width: 100%;
  min-height: clamp(520px, 78vh, 760px);
  display: flex;
  align-items: center;
  overflow: hidden;
  background: ${navy};
  isolation: isolate;
`;

export const $Slide = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 0.9s ease;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, rgba(11, 31, 51, 0.92) 0%, rgba(11, 31, 51, 0.72) 45%, rgba(11, 31, 51, 0.35) 100%);
  }

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const $Content = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 72px clamp(20px, 5vw, 48px) 120px;
  color: ${appwhite};

  & h1 {
    max-width: 18ch;
    margin: 0 0 20px;
    font-size: clamp(2.2rem, 5.5vw, 4rem);
    color: ${appwhite};
  }

  & p {
    max-width: 62ch;
    margin: 0 0 32px;
    font-size: clamp(1rem, 1.6vw, 1.2rem);
    color: ${skylight};
  }
`;

export const $Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 28px;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.15s, background 0.2s, border-color 0.2s;
  cursor: pointer;

  &:hover { transform: translateY(-2px); }
`;

export const $PrimaryButton = styled.a`
  ${buttonBase}
  background: ${goldbutton};
  color: ${navy};
  border: 2px solid transparent;

  &:hover {
    background: ${goldbuttonhover};
    color: ${navy};
  }
`;

export const $SecondaryButton = styled.a`
  ${buttonBase}
  background: transparent;
  color: ${appwhite};
  border: 2px solid rgba(255, 255, 255, 0.55);

  &:hover {
    border-color: ${lightgold};
    color: ${lightgold};
  }
`;

export const $Controls = styled.div`
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(11, 31, 51, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
`;

const iconButton = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  font-size: 1.25rem;
  color: ${appwhite};
  background: transparent;
  border: 0;
  border-radius: 50%;
  cursor: pointer;

  &:hover { background: rgba(255, 255, 255, 0.15); }
`;

export const $Arrow = styled.button`
  ${iconButton}
`;

export const $Toggle = styled.button`
  ${iconButton}
  margin-left: 4px;
  border-left: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 0 50% 50% 0;
`;

export const $Dots = styled.div`
  display: flex;
  align-items: center;
`;

export const $Dot = styled.button`
  position: relative;
  width: 28px;
  height: 28px;
  padding: 0;
  background: transparent;
  border: 0;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: ${({ $active }) => ($active ? "24px" : "10px")};
    height: 10px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: ${({ $active }) => ($active ? goldgradient : "rgba(255, 255, 255, 0.6)")};
    transition: width 0.25s, background 0.25s;
  }
`;

const progress = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

export const $ProgressBar = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 4px;
  background: ${goldgradient};
  transform-origin: left;
  animation: ${progress} ${({ $duration }) => $duration}ms linear forwards;
`;
