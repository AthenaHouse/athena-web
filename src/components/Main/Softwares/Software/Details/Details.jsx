import { useTranslation } from "react-i18next";
import ReactPlayer from "react-player";
import { $Details, $Download, $Primary, $Secondary } from "./Details.styles.jsx";
import { urls } from "./Details.data.js";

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
export default function Details({ softName }) {
  const { t } = useTranslation();
  const links = urls[softName] || {};

  const features = collectList(t, `software_${softName}_features`);
  const requirements = collectList(t, `software_${softName}_requirements`);

  return (
    <$Details>
      {links.video && (
        <div className="video">
          <ReactPlayer src={links.video} width="100%" height="100%" controls />
        </div>
      )}
      <div className="description">
        <p>{t(`software_${softName}_description`)}</p>
        <h3>{t(`software_${softName}_features_title`)}</h3>
        <ul>
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <h3>{t(`software_${softName}_requirements_title`)}</h3>
        <ul>
          {requirements.map((requirement) => (
            <li key={requirement}>{requirement}</li>
          ))}
        </ul>
      </div>
      <$Download>
        {links.exe && (
          <$Primary href={links.exe} rel="noopener noreferrer" download>
            {t("function_download_exe")}
          </$Primary>
        )}
        {links.doc && (
          <$Secondary href={links.doc} target="_blank" rel="noopener noreferrer">
            {t("documentation")}
          </$Secondary>
        )}
      </$Download>
    </$Details>
  );
}
