import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { EMAIL, RESUME_URL, socials } from "@/content";

export const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="wrap">
    <header className="head">
      <h1 className="name">
        <Link to="/">Priyansh Joshi</Link>
      </h1>
      <nav className="socials" aria-label="Elsewhere">
        {socials.map((s) => (
          <Ext key={s.label} href={s.href}>
            {s.label}
          </Ext>
        ))}
      </nav>
    </header>

    <main>{children}</main>

    <footer className="foot">
      <a href={`mailto:${EMAIL}`}>f20250479 [at] pilani [dot] bits-pilani [dot] ac [dot] in</a>
      <Ext href={RESUME_URL}>resume</Ext>
    </footer>
  </div>
);

export default Layout;
