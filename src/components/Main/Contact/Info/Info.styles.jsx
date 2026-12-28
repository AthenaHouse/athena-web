import { styled } from "styled-components";
import { goldicon, goldgradient } from "../../../../utils/colors.styles.jsx";

export const $Info = styled.div`
  & h1 {
    margin: 0 0 18px;
    font-size: clamp(1.5rem, 2.6vw, 1.9rem);
  }

  & h1::before {
    content: "";
    display: block;
    width: 56px;
    height: 4px;
    margin-bottom: 16px;
    border-radius: 4px;
    background: ${goldgradient};
  }

  & h2 {
    margin: 28px 0 10px;
    font-size: 1.1rem;
  }

  & ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 10px;
    font-size: 0.95rem;
  }

  & li, & .note {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin: 0;
    font-size: 0.95rem;
  }

  & svg {
    flex: none;
    margin-top: 4px;
    color: ${goldicon};
  }

  & .note + .note {
    margin-top: 14px;
  }
`;
