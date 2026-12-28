import { styled } from 'styled-components';
import { border, navy, surface } from '../../../utils/colors.styles.jsx';

export const $Language = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 14px 0 8px;
  font: inherit;
  font-weight: 700;
  font-size: 0.85rem;
  color: ${navy};
  background: transparent;
  border: 1px solid ${border};
  border-radius: 999px;
  cursor: pointer;

  & img {
    border-radius: 50%;
  }

  &:hover {
    background: ${surface};
  }
`

export default $Language;
