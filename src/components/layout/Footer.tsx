"use client";

import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className={styles.content}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Anurag Ambuj. All rights reserved.
          </p>
          <div className={styles.socials}>
            <a href="https://github.com/AnuragAmbuj" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://x.com/nikallus" target="_blank" rel="noopener noreferrer">
              X (Twitter)
            </a>
            <a
              href="https://www.linkedin.com/in/anuragambuj/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="/Anurag_Ambuj_Resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
