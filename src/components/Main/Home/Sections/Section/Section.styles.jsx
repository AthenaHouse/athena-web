import { styled } from "styled-components";
import { Link } from "react-router-dom";
import {
  appwhite,
  bluetext,
  border,
  goldgradient,
  goldicon,
  navy,
  surface,
} from "../../../../../utils/colors.styles";

export const $StyledLink = styled(Link)`
  display: block;
  color: inherit;
  text-decoration: none;
  border-radius: var(--radius);
`;

export const $Card = styled.article`
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 28px;
  background: ${goldgradient} top left / 100% 4px no-repeat border-box, ${appwhite};
  background-origin: border-box;
  border: 1px solid ${border};
  border-top-color: transparent;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition: transform 0.2s, box-shadow 0.2s;

  & h2 {
    margin: 0;
    font-size: 1.35rem;
    color: ${navy};
  }

  & p {
    margin: 0;
    flex: 1;
    font-size: 0.95rem;
  }

  ${$StyledLink}:hover & {
    transform: translateY(-4px);
    box-shadow: 0 2px 4px rgba(11, 31, 51, 0.08), 0 16px 40px rgba(11, 31, 51, 0.14);
  }
`;

export const $Icon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  font-size: 1.7rem;
  color: ${goldicon};
  background: ${surface};
  border-radius: 14px;
`;

export const $Arrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 0.95rem;
  color: ${bluetext};
`;
