import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ReCAPTCHA from "react-google-recaptcha";
import { ClipLoader } from "react-spinners";
import { siteKey } from "./Form.utils.js";
import { createBaseUrl } from "../../../../utils/api.js";
import {
  $Button,
  $Wrapper,
  $Form,
  $Input,
  $Label,
  $Status,
  $TextArea,
} from "./Form.styles.jsx";
import { navy } from "../../../../utils/colors.styles.jsx";

const REQUEST_TIMEOUT_MS = 15000;
const STATUS_VISIBLE_MS = 10000;

/* eslint-disable react/jsx-pascal-case */
export default function Form() {
  const recaptchaRef = useRef(null);
  const statusTimer = useRef(null);

  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState(null);
  const [captchaToken, setCaptchaToken] = useState(null);
  const { t, i18n } = useTranslation();

  useEffect(() => () => clearTimeout(statusTimer.current), []);

  const showStatus = (value) => {
    clearTimeout(statusTimer.current);
    setStatus(value);
    if (value !== "submitting") {
      statusTimer.current = setTimeout(() => setStatus(null), STATUS_VISIBLE_MS);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === "submitting") return;

    if (!captchaToken) {
      showStatus("captcha");
      return;
    }

    showStatus("submitting");

    try {
      const response = await fetch(`${createBaseUrl()}/api/sendEmail`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, topic, content, token: captchaToken }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (response.ok) {
        setEmail("");
        setTopic("");
        setContent("");
        showStatus("ok");
      } else {
        showStatus("error");
      }
    } catch {
      showStatus("error");
    } finally {
      // reCAPTCHA tokens are single-use, so every attempt needs a fresh one.
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    }
  };

  const busy = status === "submitting";

  return (
    <$Form onSubmit={handleSubmit}>
      <$Label>
        {t("contact_form_email")}
        <$Input
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          placeholder={t("contact_form_email").toLowerCase()}
          onChange={(e) => setEmail(e.target.value)}
          required
          maxLength={100}
        />
      </$Label>

      <$Label>
        {t("contact_form_topic")}
        <$Input
          type="text"
          name="topic"
          autoComplete="off"
          value={topic}
          placeholder={t("contact_form_topic").toLowerCase()}
          onChange={(e) => setTopic(e.target.value)}
          required
          maxLength={100}
        />
      </$Label>

      <$Label>
        {t("contact_form_content")}
        <$TextArea
          name="content"
          value={content}
          placeholder={t("contact_form_content").toLowerCase()}
          onChange={(e) => setContent(e.target.value)}
          required
          maxLength={2000}
        />
      </$Label>

      <$Wrapper>
        <ReCAPTCHA
          key={i18n.language}
          sitekey={siteKey}
          onChange={setCaptchaToken}
          onExpired={() => setCaptchaToken(null)}
          ref={recaptchaRef}
          hl={i18n.language}
        />
      </$Wrapper>

      <$Wrapper>
        <$Button type="submit" disabled={busy} aria-busy={busy}>
          {busy ? (
            <ClipLoader color={navy} size={18} aria-label="Loading Spinner" data-testid="loader" speedMultiplier={0.75} />
          ) : (
            t("contact_form_button")
          )}
        </$Button>
      </$Wrapper>

      <$Wrapper role="status" aria-live="polite">
        {status === "ok" && <$Status $ok>{t("contact_form_send_ok")}</$Status>}
        {status === "error" && <$Status>{t("contact_form_send_error")}</$Status>}
        {status === "captcha" && <$Status>{t("contact_form_captcha_required")}</$Status>}
      </$Wrapper>
    </$Form>
  );
}
