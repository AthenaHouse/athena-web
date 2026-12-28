import styled from "styled-components";
import { goldgradient, navy, skylight } from "../../utils/colors.styles.jsx";

export const $Footer = styled.footer`
  width: 100%;
  padding: 28px 20px;
  background: ${goldgradient} top left / 100% 3px no-repeat, ${navy};
  color: ${skylight};
  text-align: center;
  font-size: 0.85rem;

  & p {
    margin: 0;
  }
`;
