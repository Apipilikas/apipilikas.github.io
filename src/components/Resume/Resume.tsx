import React, { ReactNode } from "react";
import { Language } from "../../contexts";
import { experiences, LiferoadProps, skills } from "../../pages/config";
import { resolveTranslation, TranslationKey } from "../../../scripts/resume/resolver";
import * as sass from "sass";
import path from "node:path";
import fs from "node:fs";
// import './ResumeStyles.scss';

const tk = (id: string) => new TranslationKey(id);


const { css: styles } = sass.compile(
  path.resolve("src/components/Resume/ResumeStyles.scss"),
  { style: "compressed" }
);

interface SectionProps {
  resolve: <T = string>(id: string) => T;
}

export function Resume({language}: {language: Language}) {
  
  const resolve = <T = string,>(id: string) => resolveTranslation<T>(tk(id), language);

  return (
    <html lang={language.id}>
      <head>
        <meta charSet="UTF-8" />
        <style dangerouslySetInnerHTML={{ __html: styles }} />
      </head>
      <body>
        <HeaderSection resolve={resolve}/>

        <main>
          <AboutmeSection resolve={resolve}/>          
          <WorkExperienceSection resolve={resolve}/>
          <EducationSection resolve={resolve}/>
          <TechnicalSkillsSection resolve={resolve}/>
          <SoftSkillsSection resolve={resolve}/>
          <LanguagesSection resolve={resolve}/>
        </main>
      </body>
    </html>
  );
}

function filterArray(array: string[], exclude: number[]) {
  return array.filter((_, index) => {
            if (exclude && exclude.includes(index)) return false;
            return true;
        })
}

function HeaderSection({resolve}: SectionProps) {

  const getImage = () => {
    const imgPath = path.resolve("public/images/me.png");
    if (!fs.existsSync(imgPath)) {
      throw new Error(`Avatar image not found at ${imgPath}`);
    }

    const buf = fs.readFileSync(imgPath);
    return `data:image/png;base64,${buf.toString("base64")}`;
  }

  return (
    <header>
      <img className="avatar" src={getImage()} alt="" />
      <div className="header-main">
        <h1 className="name">{resolve("cv.fullName")}</h1>
        <div className="headline">{resolve("cv.description")}</div>

        <div className="meta">
          <LabelContainer label="Email:" caption="apipilikas@gmail.com" />
          <LabelContainer label={`${resolve("cv.phoneLabel")}:`} caption="+30 6978069602" />
          <LinkContainer label={`${resolve("cv.websiteLabel")}`} link="https://apipilikas.github.io/" caption="apipilikas.github.io"/>
          <LinkContainer label="LinkedIn:" link="https://www.linkedin.com/in/aggelos-pipilikas/" caption="aggelos-pipilikas"/>
          <LinkContainer label="GitHub:" link="https://github.com/Apipilikas" caption="Apipilikas" />
          <LabelContainer label={`${resolve("cv.locationLabel")}:`} caption={resolve("cv.location")} />
        </div>
      </div>
    </header>
  )
}

function AboutmeSection({resolve}: SectionProps) {
  return (
    <ResumeSection title={resolve("cv.aboutMeLabel")}>
      <p className="summary-text">{resolve("cv.aboutMe")}</p>
    </ResumeSection>
  )
}

function WorkExperienceSection({resolve}: SectionProps) {

  const experiences = resolve<LiferoadProps[]>("home.liferoadSectionContent").filter(liferoad => liferoad.type == 1);
  const renderedExperiences = experiences.map((experience, index) => {
    return (
      <ExperienceContainer
      key={index}
      description=""
        title={experience.title}
        subtitle={experience.subtitle}
        timeline={experience.timeline}
        details={experience.details}
      >
        <LabelContainer label={`${resolve("cv.cityLabel")}:`} caption={experience.meta.city} />
        <LabelContainer label={`${resolve("cv.countryLabel")}:`} caption={experience.meta.country} />
      </ExperienceContainer>
    );
  });

  return (
    <ResumeSection title={resolve("cv.workExperienceSection")}>
      {renderedExperiences}
    </ResumeSection>
  )
}

function EducationSection({resolve}: SectionProps) {

  const educations = resolve<LiferoadProps[]>("home.liferoadSectionContent").filter(liferoad => liferoad.type == 0);
  const renderedEducations = educations.map((education, index) => {

    const detailsOptions = education.meta.detailsOptions;

    return (
      <ExperienceContainer
        key={index}
        description=""
          title={education.title}
          subtitle={
            <>
              {education.subtitle}
              <a href={education.meta.url}>{education.meta.url}</a>
            </>
          }
          timeline={education.timeline}
          details={filterArray(education.details, detailsOptions?.exclude)}
          extraContent={
            education.meta.thesis && 
            <div className="thesis-box">
              <div>
                <strong>{resolve("cv.thesisLabel")}:</strong> {education.meta.thesis.title}
              </div>
              <div>
                <strong>{resolve("cv.thesisUrlLabel")}:</strong> <a href={education.meta.thesis.url}>{education.meta.thesis.url}</a>
              </div>
            </div>
          }
        >
          <LabelContainer label={`${resolve("cv.cityLabel")}:`} caption={education.meta.city} />
          <LabelContainer label={`${resolve("cv.countryLabel")}:`} caption={education.meta.country} />
          <LabelContainer label={`${resolve("cv.gradeLabel")}`} caption={education.meta.grade} />
      </ExperienceContainer>
    );
  })

  return (
    <ResumeSection title={resolve("cv.educationSection")}>
      {renderedEducations}        
    </ResumeSection>
  )
}

function TechnicalSkillsSection({resolve}: SectionProps) {

  return (
    <ResumeSection title={resolve("cv.technicalSkillsSection")}>
      <div className="skills-groups">
        <SkillsContainer
          title={resolve("cv.programmingLanguagesSection")}
          skills={skills.map(skill => skill.caption)}
        />
        <SkillsContainer
          title={resolve("cv.frameworkSection")}
          skills={experiences}
        />
      </div>
    </ResumeSection>
  );
}

function SoftSkillsSection({resolve}: SectionProps) {
  return (
    <ResumeSection title={resolve("cv.softSkillsSection")}>
      {/* <div className="soft-skills-grid">
        <SoftSkillItem title="{SOFT_SKILL_1}" description="{SOFT_SKILL_1_DESC}" />
        <SoftSkillItem title="{SOFT_SKILL_2}" description="{SOFT_SKILL_2_DESC}" />
      </div> */}
      <div className="skills-groups">
      <SkillsContainer
        skills={resolve("aboutme.softSkillsSectionContent")}
      />
      </div>
    </ResumeSection>
  )
}

function LanguagesSection({resolve}: SectionProps) {
  return (
    <ResumeSection title={resolve("cv.languageSection")}>
      <div className="lang-block">
        <div className="lang-summary">
          <span>
            <strong>{resolve("cv.nativeLanguageLabel")}:</strong> {resolve("cv.greekLanguage")}
          </span>
          <span>
            <strong>{resolve("cv.foreignLanguageLabel")}:</strong> {resolve("cv.englishLanguage")}
          </span>
        </div>
        {/* <div className="cefr-legend">{"{CEFR_LEGEND_TEXT}"}</div> */}
      </div>
    </ResumeSection>
  );
}

function ProjectsSection({resolve}: SectionProps) {
  return (
    <ResumeSection title="{PROJECTS_SECTION_TITLE}">
      <ProjectItem
        title="{PROJECT_TITLE}"
        tag="{PERSONAL_OR_ACADEMIC}"
        timeline="2024 – Now"
        description="{PROJECT_DESCRIPTION}"
      />
    </ResumeSection>
  )
}

function ResumeSection({ title, children }: { title: string, children: ReactNode }) {
  return (
    <section className="section">
      <div className="label">
        <h2>{title}</h2>
      </div>
      <div className="content">{children}</div>
    </section>
  );
}

function BaseContainer({ label, children }: { label: string, children: ReactNode }) {
  return (
    <span className="label">
      <strong>{label}</strong> {children}
    </span>
  );
}

function LabelContainer({ label, caption }: { label: string, caption: string }) {
  return <BaseContainer label={label}>{caption}</BaseContainer>;
}

function LinkContainer({ label, link, caption }: { label: string, link: string, caption: string }) {
  return (
    <BaseContainer label={label}>
      <a href={link}>{caption}</a>
    </BaseContainer>
  )
}

type ExperienceContainerProps = Omit<LiferoadProps, "subtitle"> & {
  subtitle: ReactNode;
  children?: ReactNode;
  extraContent?: ReactNode;
};

function ExperienceContainer({
  title,
  subtitle,
  timeline,
  children,
  extraContent,
  details,
}: ExperienceContainerProps) {
  return (
    <div className="experience-container">
      <div className="header">
        <div className="title">{title}</div>
        <div className="date">
          [ {timeline.from} – {timeline.to} ]
        </div>
        <div className="subtitle">{subtitle}</div>
      </div>

      {children && <div className="meta">{children}</div>}
      {extraContent}

      <ul className="bullets">
        {details.map((detail, idx) => (
          <li key={idx}>{detail}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectItem({
  title,
  tag,
  timeline,
  description,
}: {
  title: string;
  tag: string;
  timeline: string;
  description: string;
}) {
  return (
    <div className="project-item">
      <div className="project-top">
        <div className="project-title">
          {title}
          <span className="project-tag">{tag}</span>
        </div>
        <div className="project-date">{timeline}</div>
      </div>
      <p className="project-desc">{description}</p>
    </div>
  );
}

function SkillsContainer({ title, skills }: { title?: string; skills: string[] }) {
  return (
    <div className="skills-container">
      {title && <div className="title">{title}</div>}
      <div className="content">
        {skills.map((skill, idx) => (
          <span className="skill-tag" key={idx}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function SoftSkillItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="soft-skill-item">
      <div className="soft-title">{title}</div>
      <div className="soft-desc">{description}</div>
    </div>
  );
}