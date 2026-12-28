import { keyframes, styled } from "styled-components";
import { NavLink } from "react-router-dom";
import { appwhite, border, bluetext, goldgradient, goldicon, navy, steelblue, surface } from "../../../utils/colors.styles";

export const Container = styled.nav`
  position: relative;
  display: flex;
  align-items: center;
  margin-left: auto;
`;

const revealTriangle = keyframes`
  from {
    opacity: 1;
    background-color: ${appwhite};
  }
  to {
    opacity: 0;
    background-color: ${steelblue};
  }
`;

export const AnimationOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-wrap: wrap;
  overflow: hidden;
  pointer-events: none;

  @media (max-width: 920px), (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

export const Triangle = styled.div`
  width: 20px;
  height: 17.32px;
  background-color: ${appwhite};
  clip-path: ${({ $flipped }) => ($flipped ? "polygon(50% 0%, 0% 100%, 100% 100%)" : "polygon(50% 100%, 0% 0%, 100% 0%)")};
  animation: ${revealTriangle} 0.6s ${({ $delay }) => $delay}s forwards;
`;

export const $Navigation = styled.ul`
  display: flex;
  align-items: center;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: 920px) {
    display: ${({ $open }) => ($open ? "flex" : "none")};
    flex-direction: column;
    align-items: stretch;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    gap: 2px;
    padding: 12px 16px 20px;
    background: ${appwhite};
    border-bottom: 1px solid ${border};
    box-shadow: 0 16px 32px rgba(11, 31, 51, 0.12);
  }
`;

export const $Link = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  position: relative;
  border-radius: 8px;
  color: ${navy};
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: color 0.2s;

  &::after {
    content: "";
    position: absolute;
    left: calc(14px + (100% - 28px) * 0.125);
    right: calc(14px + (100% - 28px) * 0.125);
    bottom: 2px;
    height: 2px;
    border-radius: 2px;
    background: ${goldgradient};
    transform: scaleX(0);
    transition: transform 0.25s ease;
  }

  &:hover {
    color: ${bluetext};
  }

  &:hover::after {
    transform: scaleX(0.5);
  }

  &.active {
    color: ${bluetext};
  }

  &.active::after {
    transform: scaleX(1);
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      transition: none;
    }
  }

  @media (max-width: 920px) {
    padding: 14px 16px;
    font-size: 1rem;

    &::after {
      left: 16px;
      right: auto;
      width: 48px;
      bottom: 8px;
      transform: scaleX(0);
      transform-origin: left;
    }

    &:hover::after {
      transform: scaleX(0.5);
    }

    &.active::after {
      transform: scaleX(1);
    }

    &.active {
      background: ${surface};
    }
  }
`;

export const $Icon = styled.span`
  display: inline-flex;
  font-size: 1.25rem;
  color: ${goldicon};
`;

export const $Toggle = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  font-size: 1.6rem;
  color: ${navy};
  background: transparent;
  border: 1px solid ${border};
  border-radius: 12px;
  cursor: pointer;

  &:hover {
    background: ${surface};
  }

  @media (max-width: 920px) {
    display: inline-flex;
  }
`;

export default $Navigation;
