import type { ReactNode } from "react";

import { AssetImage } from "@/components/AssetImage/AssetImage";
import { about, profile, type Experience } from "@/content";
import { assetUrl } from "@/lib/assets";

import type { ViewProps } from "../ViewWindow";
import styles from "./AboutView.module.css";

const monthFormat = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

/** "2024-02" → "Feb 2024". */
function formatMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return monthFormat.format(new Date(Date.UTC(year, month - 1, 1)));
}

function formatRange({ start, end }: Experience): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
}

/** Small arrow used on links that leave the window. */
function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

/** Circuit traces in the top-right corner of the hero, as in Figma. */
function Circuit() {
  return (
    <svg className={styles.circuit} viewBox="0 0 96 120" aria-hidden="true">
      <path d="M8 120V56l40-40h44M28 120V72l60-60M60 120v-24l28-28M76 120v-12l12-12" />
      <circle cx="28" cy="72" r="3.5" className={styles.nodeTeal} />
      <circle cx="60" cy="88" r="3.5" className={styles.nodeMagenta} />
    </svg>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className={styles.section} aria-label={label}>
      <h3 className={styles.sectionLabel}>{`// ${label}`}</h3>
      {children}
    </section>
  );
}

/** About window: hero from Figma, then bio, experience, skills, education and interests. */
export function AboutView({ onNavigate }: ViewProps) {
  return (
    <div className={styles.about}>
      <header className={styles.hero}>
        <Circuit />
        <p className={styles.kicker}>
          <span className={styles.kickerBox} aria-hidden="true">
            +
          </span>
          {about.kicker}
        </p>
        <p className={styles.headline}>
          {about.headline.lead}
          <br />
          <span className={styles.accent}>{about.headline.accent}</span>
        </p>
        <p className={styles.intro}>{about.intro}</p>
        <div className={styles.actions}>
          <button type="button" className={styles.cta} onClick={() => onNavigate(about.cta.view)}>
            {about.cta.label}
            <ArrowIcon />
          </button>
          <span className={styles.ctaNote}>{about.cta.note}</span>
        </div>
      </header>

      <Section label="PROFILE">
        <div className={styles.profile}>
          <AssetImage image={profile.photo} className={styles.photo} />
          <div className={styles.profileText}>
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.meta}>
              {profile.role}
              {profile.location ? ` // ${profile.location}` : null}
            </p>
            <a className={styles.resume} href={assetUrl(profile.resume.file)} target="_blank" rel="noopener">
              {profile.resume.label}
              <ArrowIcon />
            </a>
          </div>
        </div>
        {about.bio.map((paragraph) => (
          <p key={paragraph} className={styles.text}>
            {paragraph}
          </p>
        ))}
      </Section>

      <Section label="EXPERIENCE">
        <ol className={styles.timeline}>
          {about.experience.map((job) => (
            <li key={`${job.company}-${job.start}`} className={styles.job}>
              <p className={styles.dates}>{formatRange(job)}</p>
              <h4 className={styles.jobTitle}>
                {job.title} <span className={styles.company}>@ {job.company}</span>
              </h4>
              <p className={styles.meta}>
                {job.location}
                {job.employment ? ` // ${job.employment}` : null}
              </p>
              <p className={styles.text}>{job.summary}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="SKILLS">
        {about.skills.intro.slice(0, 1).map((paragraph) => (
          <p key={paragraph} className={styles.text}>
            {paragraph}
          </p>
        ))}
        <div className={styles.skillGroups}>
          {about.skills.groups.map((group) => (
            <div key={group.name}>
              <h4 className={styles.groupName}>{group.name}</h4>
              <ul className={styles.skills}>
                {group.items.map((skill) => (
                  <li key={skill.name} className={styles.skill}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span
                      className={styles.meter}
                      role="meter"
                      aria-label={skill.name}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={skill.level}
                    >
                      <span className={styles.meterFill} style={{ width: `${skill.level}%` }} />
                    </span>
                    <span className={styles.level} aria-hidden="true">
                      {String(skill.level).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className={styles.chips} aria-label="Soft skills">
          {about.skills.soft.map((skill) => (
            <li key={skill} className={styles.chip}>
              {skill}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="EDUCATION">
        {about.education.map((school) => (
          <div key={school.school} className={styles.job}>
            <h4 className={styles.jobTitle}>
              {school.degree}
              {school.honors ? <span className={styles.company}> // {school.honors}</span> : null}
            </h4>
            <p className={styles.meta}>{school.school}</p>
            <p className={styles.text}>{school.summary}</p>
          </div>
        ))}
      </Section>

      <Section label="OFF THE CLOCK">
        <ul className={styles.chips}>
          {about.interests.map((interest) => (
            <li key={interest} className={styles.chip}>
              {interest}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
