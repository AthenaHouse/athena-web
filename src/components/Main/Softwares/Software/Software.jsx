import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { CSSTransition } from "react-transition-group";
import { IoChevronDown } from "react-icons/io5";
import Details from './Details/Details.jsx';
import {
  $Card,
  $Description,
  $Dropdown,
  $Expand,
  $Img,
  $Name,
  $Software,
} from "./Software.styles.jsx";
import { formatLocale, formatName } from "./Software.utils.js";

/* eslint-disable react/jsx-pascal-case */
export default function Software({ softName }) {
  const logo = require(`./assets/${softName}/logo.jpg`);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const panelId = useId();

  return (
    <$Card>
      <$Software>
        <$Img src={logo} alt="" />
        <$Name>{formatName(softName)}</$Name>
        <$Description>{t(formatLocale(softName))}</$Description>
        <$Expand
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          aria-label={`${t("software_toggle")}: ${formatName(softName)}`}
          $open={isOpen}
        >
          <IoChevronDown aria-hidden="true" />
        </$Expand>
      </$Software>
      <CSSTransition in={isOpen} timeout={300} classNames="dropdown" unmountOnExit>
        <$Dropdown id={panelId}>
          <Details softName={softName} />
        </$Dropdown>
      </CSSTransition>
    </$Card>
  );
}
