import { useTranslation } from "react-i18next";
import { IoArrowForward } from "react-icons/io5";
import { $Arrow, $Card, $Icon, $StyledLink } from "./Section.styles.jsx";

/* eslint-disable react/jsx-pascal-case */
export default function Section({ title, description, link, children }) {
  const { t } = useTranslation();

  return (
    <$StyledLink to={link}>
      <$Card>
        <$Icon aria-hidden="true">{children}</$Icon>
        <h2>{title}</h2>
        <p>{description}</p>
        <$Arrow>
          {t("learn_more")} <IoArrowForward aria-hidden="true" />
        </$Arrow>
      </$Card>
    </$StyledLink>
  );
}
