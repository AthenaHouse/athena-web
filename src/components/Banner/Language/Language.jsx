import { useTranslation } from "react-i18next";
import $Language from "./Language.styles.jsx";
import en from "../../../assets/en-48.png";
import pl from "../../../assets/pl-48.png";

/* eslint-disable react/jsx-pascal-case */
export default function Language() {
  const { i18n, t } = useTranslation();
  const isPolish = i18n.language === "pl";
  const target = isPolish ? "en" : "pl";

  return (
    <$Language
      type="button"
      onClick={() => i18n.changeLanguage(target)}
      aria-label={t("language_switch")}
      title={t("language_switch")}
    >
      <img src={isPolish ? en : pl} alt="" width="28" height="28" />
      <span>{target.toUpperCase()}</span>
    </$Language>
  );
}
