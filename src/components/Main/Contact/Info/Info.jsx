import { useTranslation } from "react-i18next";
import { FaCommentDots, FaTools, FaCheckCircle } from "react-icons/fa";
import { $Info } from "./Info.styles.jsx";

const collectList = (t, baseKey) => {
  const items = [];
  let index = 1;
  while (t(`${baseKey}_${index}`) !== `${baseKey}_${index}`) {
    items.push(t(`${baseKey}_${index}`));
    index++;
  }
  return items;
};

/* eslint-disable react/jsx-pascal-case */
export default function Info() {
  const { t } = useTranslation();
  const info = collectList(t, "contact_info");

  return (
    <$Info>
      <h1>{t("contact_motto_intro")}</h1>
      <ul>
        {info.map((item) => (
          <li key={item}>
            <FaCheckCircle aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <h2>{t("contact_motto_finalizer")}</h2>
      <p className="note">
        <FaTools aria-hidden="true" />
        <span>{t("contact_finalizer")}</span>
      </p>
      <p className="note">
        <FaCommentDots aria-hidden="true" />
        <span>{t("contact_invitation")}</span>
      </p>
    </$Info>
  );
}
