import { styled } from "styled-components";
import { appwhite, darkgold, goldicon, navy } from "../../../utils/colors.styles";

export const $InProgress = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  padding: 40px 24px;
  background: ${appwhite};
  border: 1px dashed ${darkgold};
  border-radius: var(--radius);

  & .icon {
    font-size: 3rem;
    color: ${goldicon};
  }

  & h2 {
    margin: 8px 0 0;
    color: ${navy};
  }

  & p {
    margin: 0;
    max-width: 52ch;
  }
`;
