import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Banner from "./components/Banner/Banner.jsx";
import Main from "./components/Main/Main.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { SkipLink } from "./components/Main/Main.styles.jsx";

export default function Root() {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <SkipLink href="#content">{t("skip_to_content")}</SkipLink>
      <Banner />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </div>
  );
}
