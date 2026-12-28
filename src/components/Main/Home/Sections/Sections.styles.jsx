import { styled } from 'styled-components';

export const $Sections = styled.section`
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 64px clamp(20px, 5vw, 48px);
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 24px;
`

export default $Sections;
