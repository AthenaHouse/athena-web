import { useTranslation } from 'react-i18next';
import { IoFolderOpenOutline, IoPersonOutline, IoSchoolOutline } from "react-icons/io5";
import Section from './Section/Section.jsx';
import $Sections from './Sections.styles.jsx';

/* eslint-disable react/jsx-pascal-case */
export default function Sections() {

  const { t } = useTranslation();

  return (
    <$Sections aria-label={t('sections_label')}>
      <Section title={t('menu_academy')} description={t('about_academy')} link='/academy'><IoSchoolOutline /></Section>
      <Section title={t('menu_projects')} description={t('about_projects')} link='/projects'><IoFolderOpenOutline /></Section>
      <Section title={t('menu_contact')} description={t('about_contact')} link='/contact'><IoPersonOutline /></Section>
    </$Sections>
  );
}
