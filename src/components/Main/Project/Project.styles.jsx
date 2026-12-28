import { styled } from "styled-components";
import { goldgradient, border, bluetext, goldicon, greytext, navy, surface } from "../../../utils/colors.styles.jsx";

export const $Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 28px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const $Card = styled.li`
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid ${border};
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(11, 31, 51, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 4px;
    z-index: 1;
    background: ${goldgradient};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 32px rgba(11, 31, 51, 0.12);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

export const $Thumb = styled.a`
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: ${surface};

  & img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }
`;

export const $Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  padding: 22px 24px 24px;

  & h2 {
    margin: 0;
    font-size: 1.15rem;
    color: ${navy};
  }

  & p {
    margin: 0;
    font-size: 0.93rem;
    color: ${greytext};
  }
`;

export const $Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;

  & li {
    padding: 3px 10px;
    font-size: 0.78rem;
    font-weight: 600;
    color: ${bluetext};
    background: ${surface};
    border-radius: 999px;
  }
`;

export const $Link = styled.a`
  margin-top: auto;
  padding-top: 6px;
  font-weight: 700;
  color: ${bluetext};
  text-decoration: none;
  border-bottom: 2px solid transparent;
  align-self: flex-start;

  &:hover {
    border-bottom-color: ${goldicon};
  }
`;
