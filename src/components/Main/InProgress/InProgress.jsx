import { useTranslation } from 'react-i18next';
import { IoConstructOutline } from "react-icons/io5";
import { $InProgress } from "./InProgress.styles.jsx";

/* eslint-disable react/jsx-pascal-case */
export default function InProgress() {
  const { t } = useTranslation();

  return (
    <$InProgress>
      <IoConstructOutline className="icon" aria-hidden="true" />
      <h2>{t('in_progress_title')}</h2>
      <p>{t('in_progress_description')}</p>
    </$InProgress>
  );
}
