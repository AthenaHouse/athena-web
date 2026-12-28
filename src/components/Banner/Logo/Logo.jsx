import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next";
import $Logo from './Logo.styles.jsx';
import logo from '../../../assets/athena_logo.jpg';

/* eslint-disable react/jsx-pascal-case */
export default function Logo() {
    const { t } = useTranslation();

    return (
        <Link to="/home" style={{ display: 'inline-flex' }} aria-label={t('logo_alt')}>
            <$Logo src={logo} alt="Athena House" />
        </Link>
    );
}
