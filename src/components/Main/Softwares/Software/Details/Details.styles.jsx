import styled from "styled-components";
import { bluetext, darkgold, goldtext, lightgold, navy } from "../../../../../utils/colors.styles";

export const $Details = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "video description"
    "download download";
  gap: 28px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    grid-template-areas:
      "video"
      "description"
      "download";
  }

  & .video {
    grid-area: video;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 12px;
    background: ${navy};
  }

  & .description {
    grid-area: description;
  }

  & p, & li {
    font-size: 0.95rem;
  }

  & p {
    margin-top: 0;
  }

  & li {
    margin-bottom: 6px;
  }

  & h3 {
    margin: 18px 0 8px;
    font-size: 1.05rem;
  }
`;

export const $Download = styled.div`
  grid-area: download;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 16px;
`;

export const $Primary = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 0 28px;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  color: ${navy};
  background: ${darkgold};

  &:hover {
    background: ${lightgold};
    color: ${navy};
  }
`;

export const $Secondary = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 0 24px;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  color: ${bluetext};
  border: 2px solid ${bluetext};

  &:hover {
    color: ${goldtext};
    border-color: ${goldtext};
  }
`;
