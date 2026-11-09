'use client';

import { trackExternalLinkClicked } from '@/lib/analytics';
import { GitHubIcon, LinkedInIcon, ResumeButton, iconButtonClass } from './SiteHeaderBar';

const LINKEDIN_URL = 'https://www.linkedin.com/in/marcusriggall';
const GITHUB_URL = 'https://github.com/marcustroy';

// Mounted once in the root layout, so it closes every page. Hidden when printing (the resume PDF).
export default function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-border px-6 lg:px-10 2xl:px-16 print:hidden">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="type-small">Let&apos;s connect</p>
        <div className="-mx-1.5 flex items-center gap-1 sm:mx-0">
          <ResumeButton />
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconButtonClass()}
            onClick={() => trackExternalLinkClicked('footer-linkedin', LINKEDIN_URL)}
          >
            <LinkedInIcon />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconButtonClass()}
            onClick={() => trackExternalLinkClicked('footer-github', GITHUB_URL)}
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
