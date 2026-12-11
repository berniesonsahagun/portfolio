import { useEffect, useState } from "react";

import { contact, profile, socials } from "@/content";

import styles from "./ContactView.module.css";

/** How long "Copied" shows before the button resets. */
const COPIED_MS = 2000;

/** Channels shown as chips: real links only, and not email (it has its own box). */
const channels = socials.filter((social) => social.url && !social.url.startsWith("mailto:"));

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

/** Contact window: email with copy-to-clipboard, then every social channel. */
export function ContactView() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), COPIED_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      // Clipboard blocked (e.g. insecure context): the mailto link still works.
    }
  }

  return (
    <div className={styles.contact}>
      <p className={styles.kicker}>{contact.kicker}</p>
      <p className={styles.headline}>
        {contact.headline.lead} <span className={styles.accent}>{contact.headline.accent}</span>
      </p>
      <p className={styles.body}>{contact.body}</p>

      <div className={styles.emailBox}>
        <a className={styles.email} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <button type="button" className={styles.copy} onClick={copyEmail} data-copied={copied || undefined}>
          {copied ? contact.copiedLabel : contact.copyLabel}
        </button>
        <span className={styles.srOnly} role="status">
          {copied ? `${contact.copiedLabel}: ${profile.email}` : ""}
        </span>
      </div>

      <ul className={styles.channels}>
        {channels.map((social) => (
          <li key={social.id}>
            <a
              className={styles.channel}
              data-accent={social.accent}
              href={social.url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.label}>{social.label}</span>
              <span className={styles.handle}>{social.handle}</span>
              <ArrowIcon />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
