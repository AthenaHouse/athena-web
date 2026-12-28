import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import $Navigation, { $Icon, $Link, $Toggle, AnimationOverlay, Container, Triangle } from './Navigation.styles.jsx';
import { buildTriangles } from './Navigation.utils.js';
import {
    IoClose,
    IoFolderOpenOutline,
    IoInformationCircleOutline,
    IoMenu,
    IoPersonOutline,
    IoSchoolOutline,
} from "react-icons/io5";

const ITEMS = [
    { to: '/home', label: 'menu_home', Icon: IoInformationCircleOutline },
    { to: '/academy', label: 'menu_academy', Icon: IoSchoolOutline },
    { to: '/projects', label: 'menu_projects', Icon: IoFolderOpenOutline },
    { to: '/contact', label: 'menu_contact', Icon: IoPersonOutline },
];

/* eslint-disable react/jsx-pascal-case */
export default function Navigation () {
    const { t } = useTranslation();
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);
    const [triangles] = useState(buildTriangles);

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!open) return undefined;
        const onKeyDown = (event) => event.key === 'Escape' && setOpen(false);
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open]);

    return (
        <Container aria-label={t('nav_label')}>
            <$Toggle
                type="button"
                aria-expanded={open}
                aria-controls="main-menu"
                aria-label={t('nav_toggle')}
                onClick={() => setOpen((prev) => !prev)}
            >
                {open ? <IoClose aria-hidden="true" /> : <IoMenu aria-hidden="true" />}
            </$Toggle>
            <$Navigation id="main-menu" $open={open}>
                {ITEMS.map(({ to, label, Icon }) => (
                    <li key={to}>
                        <$Link to={to}>
                            <$Icon aria-hidden="true"><Icon /></$Icon>
                            {t(label)}
                        </$Link>
                    </li>
                ))}
            </$Navigation>
            <AnimationOverlay aria-hidden="true">
                {triangles.map(({ key, delay, flipped }) => (
                    <Triangle key={key} $delay={delay} $flipped={flipped} />
                ))}
            </AnimationOverlay>
        </Container>
    )
}
