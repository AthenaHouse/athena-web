import { styled } from "styled-components";
import {
  appwhite,
  bluetext,
  border,
  navy,
  surface,
} from "../../../../utils/colors.styles.jsx";

export const $Card = styled.article`
  background: ${appwhite};
  border: 1px solid ${border};
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
`;

export const $Software = styled.div`
  display: grid;
  grid-template-columns: 64px minmax(120px, 0.3fr) 1fr 44px;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  grid-template-areas: "img name description expand";

  @media (max-width: 900px) {
    grid-template-columns: 64px 1fr 44px;
    grid-template-areas:
      "img name expand"
      "description description description";
  }
`;

export const $Img = styled.img`
  grid-area: img;
  width: 64px;
  height: 64px;
  object-fit: contain;
  border-radius: 12px;
`;

export const $Name = styled.h2`
  grid-area: name;
  margin: 0;
  font-size: 1.2rem;
  color: ${navy};
`;

export const $Description = styled.p`
  grid-area: description;
  margin: 0;
  font-size: 0.95rem;
`;

export const $Expand = styled.button`
  grid-area: expand;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  font-size: 1.4rem;
  color: ${bluetext};
  background: ${surface};
  border: 1px solid ${border};
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.25s, background 0.2s;
  transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});

  &:hover {
    background: ${border};
  }
`;

export const $Dropdown = styled.div`
  border-top: 1px solid ${border};
  padding: 24px;

  &.dropdown-enter {
    opacity: 0;
    max-height: 0;
    overflow: hidden;
  }

  &.dropdown-enter-active {
    opacity: 1;
    max-height: 1600px;
    transition: opacity 300ms, max-height 500ms;
  }

  &.dropdown-exit {
    opacity: 1;
    max-height: 1600px;
  }

  &.dropdown-exit-active {
    opacity: 0;
    max-height: 0;
    overflow: hidden;
    transition: opacity 300ms, max-height 500ms;
  }
`;
