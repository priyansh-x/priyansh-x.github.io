import { Link } from "react-router-dom";
import Layout, { Ext } from "@/components/Layout";
import { formatDate, posts, projects } from "@/content";

const Home = () => (
  <Layout>
    <section aria-labelledby="about">
      <h2 id="about">About</h2>
      <p>
        I study electrical engineering at <Ext href="https://www.bits-pilani.ac.in/pilani/">BITS Pilani</Ext>.
      </p>
      <p>
        I&rsquo;m a generalist intern at <Ext href="https://www.samora.ai/">Samora AI (YC W26)</Ext>, building AI agents
        that automate enterprise workflows. I also work on capital advisory and tech at{" "}
        <Ext href="https://www.conquestbits.org/">Conquest</Ext>, India&rsquo;s largest student-run startup accelerator.
      </p>
      <p>
        Rockets are what got me into all of this. I trekked to Everest Base Camp with my dad, play sport to stay sane, and
        follow geopolitics because the world is being written right now.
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

    <section aria-labelledby="writing">
      <h2 id="writing">Writing</h2>
      <ul className="rows">
        {posts.map((p) => (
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
