import { useTranslation } from "react-i18next";
import { $Page, $PageHeader } from "../Page.styles.jsx";
import { projects } from "./Project.data.js";
import { $Body, $Card, $Grid, $Link, $Tags, $Thumb } from "./Project.styles.jsx";

/* eslint-disable react/jsx-pascal-case */
export default function Project() {
  const { t } = useTranslation();

  return (
    <$Page>
      <$PageHeader>
        <h1>{t("projects_title")}</h1>
        <p>{t("about_projects")}</p>
      </$PageHeader>
      <$Grid>
        {projects.map((project) => (
          <$Card key={project.id}>
            <$Thumb
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img src={project.image} alt="" loading="lazy" width="1280" height="800" />
            </$Thumb>
            <$Body>
              <h2>{project.title}</h2>
              <p>{t(project.descriptionKey)}</p>
              <$Tags aria-label={t("project_tech")}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </$Tags>
              <$Link href={project.url} target="_blank" rel="noopener noreferrer">
                {t("project_visit")} →
              </$Link>
            </$Body>
          </$Card>
        ))}
      </$Grid>
    </$Page>
  );
}
