import { styled } from "styled-components";
import { goldgradient } from "../../utils/colors.styles.jsx";

export const $Page = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px clamp(20px, 5vw, 48px) 56px;
`;

export const $PageHeader = styled.header`
  margin-bottom: 28px;

  & h1 {
    margin: 0 0 8px;
    font-size: clamp(1.5rem, 2.6vw, 1.9rem);
  }

  & p {
    margin: 0;
    font-size: 0.95rem;
  }

  &::before {
    content: "";
    display: block;
    width: 56px;
    height: 4px;
    margin-bottom: 16px;
    border-radius: 4px;
    background: ${goldgradient};
  }
`;
