import { styled } from "styled-components";
import {
  appwhite,
  border,
  goldbutton,
  goldbuttonhover,
  goldgradient,
  navy,
  steelblue,
  surface,
} from "../../../../utils/colors.styles";

export const $Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 32px;
  background: ${goldgradient} top left / 100% 4px no-repeat border-box, ${appwhite};
  background-origin: border-box;
  border: 1px solid ${border};
  border-top-color: transparent;
  border-radius: var(--radius);
  box-shadow: var(--shadow);

  @media (max-width: 520px) {
    padding: 20px;
  }
`;

export const $Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 700;
  color: ${navy};
`;

const field = `
  width: 100%;
  font-size: 1rem;
  font-family: inherit;
  color: ${navy};
  background: ${surface};
  padding: 12px 14px;
  border: 1px solid ${border};
  border-radius: 12px;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;

  &::placeholder {
    color: #6B7A89;
  }

  &:focus {
    outline: none;
    background: ${appwhite};
    border-color: ${steelblue};
    box-shadow: 0 0 0 3px rgba(70, 130, 180, 0.25);
  }
`;

export const $Input = styled.input`
  ${field}
`;

export const $TextArea = styled.textarea`
  ${field}
  min-height: 160px;
  resize: vertical;
`;

export const $Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 100%;
  overflow-x: auto;
`;

export const $Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 180px;
  min-height: 48px;
  padding: 0 32px;
  font: inherit;
  font-weight: 700;
  color: ${navy};
  background: ${goldbutton};
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: filter 0.2s, transform 0.15s;

  &:hover:not(:disabled) {
    background: ${goldbuttonhover};
    transform: translateY(-2px);
  }

  &:disabled {
    cursor: progress;
    opacity: 0.8;
  }
`;

export const $Status = styled.p`
  margin: 0;
  font-weight: 700;
  text-align: center;
  color: ${({ $ok }) => ($ok ? "#2F6B12" : "#B3122F")};
`;
