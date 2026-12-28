import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { IoChevronBack, IoChevronForward, IoPause, IoPlay } from "react-icons/io5";
import {
  $Arrow,
  $Controls,
  $Content,
  $Dot,
  $Dots,
  $Hero,
  $Actions,
  $PrimaryButton,
  $ProgressBar,
  $SecondaryButton,
  $Slide,
  $Toggle,
} from "./ImageSlider.styles.jsx";

import slide01 from "../../../../assets/slider/01_secure_it.jpeg";
import slide02 from "../../../../assets/slider/02_ci_cd.jpeg";
import slide03 from "../../../../assets/slider/03_me.jpg";

const SLIDE_MS = 10000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* eslint-disable react/jsx-pascal-case */
export default function ImageSlider() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);
  const [isHovered, setIsHovered] = useState(false);

  const slides = [
    { src: slide01, title: t("motto"), text: t("about_athena") },
    { src: slide02, title: t("methodology"), text: t("about_methodology") },
    { src: slide03, title: t("developer"), text: t("about_developer") },
  ];

  const go = useCallback(
    (next) => setIndex((prev) => (next + slides.length) % slides.length),
    [slides.length]
  );

  const running = !isPaused && !isHovered;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => go(index + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [running, index, go]);

  return (
    <$Hero
      aria-roledescription="carousel"
      aria-label={t("slider_label")}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {slides.map((slide, i) => (
        <$Slide
          key={slide.src}
          $active={i === index}
          aria-hidden={i !== index}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} / ${slides.length}`}
        >
          <img src={slide.src} alt="" loading={i === 0 ? "eager" : "lazy"} />
        </$Slide>
      ))}

      <$Content aria-live={running ? "off" : "polite"}>
        <h1>{slides[index].title}</h1>
        <p>{slides[index].text}</p>
        <$Actions>
          <$PrimaryButton as={Link} to="/contact">{t("cta_contact")}</$PrimaryButton>
          <$SecondaryButton as={Link} to="/projects">{t("cta_projects")}</$SecondaryButton>
        </$Actions>
      </$Content>

      <$Controls>
        <$Arrow type="button" onClick={() => go(index - 1)} aria-label={t("slider_prev")}>
          <IoChevronBack aria-hidden="true" />
        </$Arrow>
        <$Dots>
          {slides.map((slide, i) => (
            <$Dot
              key={slide.src}
              type="button"
              $active={i === index}
              aria-label={`${t("slider_go_to")} ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </$Dots>
        <$Arrow type="button" onClick={() => go(index + 1)} aria-label={t("slider_next")}>
          <IoChevronForward aria-hidden="true" />
        </$Arrow>
        <$Toggle
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? t("resume") : t("stop")}
        >
          {isPaused ? <IoPlay aria-hidden="true" /> : <IoPause aria-hidden="true" />}
        </$Toggle>
      </$Controls>

      {running && <$ProgressBar key={index} $duration={SLIDE_MS} />}
    </$Hero>
  );
}
