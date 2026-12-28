import { useTranslation } from "react-i18next";
import InProgress from "../InProgress/InProgress.jsx";
import { $Page, $PageHeader } from "../Page.styles.jsx";

/* eslint-disable react/jsx-pascal-case */
export default function Academy() {
  const { t } = useTranslation();

  return (
    <$Page>
      <$PageHeader>
        <h1>{t("academy_title")}</h1>
        <p>{t("about_academy")}</p>
      </$PageHeader>
      <InProgress />
    </$Page>
  );
}
