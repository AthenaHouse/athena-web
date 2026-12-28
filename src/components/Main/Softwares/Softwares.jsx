import { useTranslation } from 'react-i18next';
import Software from "./Software/Software.jsx";
import softwareData from './Softwares.data.js';
import { $List } from "./Softwares.styles.jsx";
import { $Page, $PageHeader } from "../Page.styles.jsx";

/* eslint-disable react/jsx-pascal-case */
export default function Softwares() {
  const { t } = useTranslation();

  return (
    <$Page>
      <$PageHeader>
        <h1>{t('menu_software')}</h1>
        <p>{t('about_software')}</p>
      </$PageHeader>
      <$List>
        {softwareData.map(soft => (
          <li key={soft.id}>
            <Software softName={soft.name} />
          </li>
        ))}
      </$List>
    </$Page>
  );
}
