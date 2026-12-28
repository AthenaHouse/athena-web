import { styled } from "styled-components";
import { navy, appwhite, goldtext } from "../../utils/colors.styles.jsx";

export const $Main = styled.main`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  outline: none;
`;

export const SkipLink = styled.a`
  position: absolute;
  left: 12px;
  top: -60px;
  z-index: 1000;
  padding: 10px 16px;
  background: ${navy};
  color: ${appwhite};
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;

  &:focus {
    top: 12px;
  }

  &:hover {
    color: ${goldtext};
    background: ${appwhite};
  }
`;

export default $Main;
