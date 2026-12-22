import { Link } from "react-router-dom";
import Layout, { Ext } from "@/components/Layout";
import { feats, formatDate, posts, projects } from "@/content";
import * as report from "@/reports/SupportIntent";
import * as massive from "@/reports/Massive";

const writing = [...posts.map((p) => ({ slug: p.slug, title: p.title, date: p.date })), report, massive].sort((a, b) =>
  b.date.localeCompare(a.date),
);

const Home = () => (
  <Layout>
    <section aria-labelledby="about">
      <h2 id="about">About</h2>
      <p>
        I study electrical engineering at <Ext href="https://www.bits-pilani.ac.in/pilani/">BITS Pilani</Ext>.
      </p>
      <p>
        I work on capital advisory and tech at <Ext href="https://www.conquestbits.org/">Conquest</Ext>, India&rsquo;s
        largest student-run startup accelerator. Before that, I was a generalist intern at{" "}
        <Ext href="https://www.samora.ai/">Samora AI (YC W26)</Ext>, building AI agents for enterprise workflows.
      </p>
      <p>I want to do hard things.</p>
    </section>

    <section aria-labelledby="projects">
      <h2 id="projects">Projects</h2>
      <ul className="rows">
        {projects.map((p) => (
          <li key={p.name}>
            <span>
              <Ext href={p.href}>{p.name}</Ext>
              <span className="muted"> &mdash; {p.blurb}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="done">
      <h2 id="done">Misc</h2>
      <ul className="rows">
        {feats.map((f) => (
          <li key={f.text}>{f.href ? <Ext href={f.href}>{f.text}</Ext> : <span>{f.text}</span>}</li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="writing">
      <h2 id="writing">Writing</h2>
      <ul className="rows">
        {writing.map((p) => (
          <li key={p.slug}>
            <Link to={`/writing/${p.slug}`}>{p.title}</Link>
            <span className="meta">{formatDate(p.date)}</span>
          </li>
        ))}
      </ul>
    </section>
  </Layout>
);

export default Home;
