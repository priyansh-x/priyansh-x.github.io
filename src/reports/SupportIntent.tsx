import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout, { Ext } from "@/components/Layout";
import { rows } from "./supportIntentData";

export const slug = "42-models-one-support-queue";
export const title = "42 models, one support queue, no switch";
export const date = "2026-12-21";

const STUDY = "https://github.com/priyansh-x/pord/blob/claude/practical-dirac-6bo2q7/case-studies/support-intent.md";
const SOURCE =
  "https://github.com/priyansh-x/pord/blob/claude/practical-dirac-6bo2q7/case-studies/sources/cursor-support-intent-benchmark-2026-12-21.md";

type Lang = "all" | "en" | "hi" | "hinglish";
const LANGS: [Lang, string][] = [
  ["all", "all"],
  ["en", "english"],
  ["hi", "hindi"],
  ["hinglish", "hinglish"],
];
const WHY: Record<string, string> = {
  base: "baseline",
  quality: "fell short",
  cost: "matched, costs more",
  price: "matched, no price",
  licence: "matched, licence",
};

const pts = (d: number) => {
  const p = Math.round(d * 1000) / 10;
  return `${p > 0 ? "+" : p < 0 ? "\u2212" : "\u00b1"}${Math.abs(p).toFixed(1)}`;
};

const Chart = () => {
  const [lang, setLang] = useState<Lang>("all");
  const [all, setAll] = useState(false);
  const base = rows.find((r) => r.why === "base")!;
  const b = base[lang];
  const sorted = useMemo(
    () => [base, ...rows.filter((r) => r !== base).sort((x, y) => y[lang] - x[lang])],
    [lang, base],
  );
  const shown = all ? sorted : sorted.slice(0, 12);

  return (
    <figure className="chart">
      <div className="chart-top">
        <span className="meta">accuracy on 300 held-out tickets</span>
        <span className="seg" role="group" aria-label="Language">
          {LANGS.map(([k, t]) => (
            <button key={k} aria-pressed={lang === k} onClick={() => setLang(k)}>
              {t}
            </button>
          ))}
        </span>
      </div>
      <ul className="bars" style={{ ["--b" as string]: `${b * 100}%` }}>
        {shown.map((r) => (
          <li key={r.id} className={r.why}>
            <span className="bar-name">
              {r.id}
              <small>{r.where}</small>
            </span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${r[lang] * 100}%` }} />
              <span className="bar-mark" />
            </span>
            <span className="bar-val">
              {r[lang].toFixed(3)}
              <small>{r.why === "base" ? r.cost : `${pts(r[lang] - b)} pts, ${r.cost}`}</small>
            </span>
            <span className="bar-why">{WHY[r.why]}</span>
          </li>
        ))}
      </ul>
      <button className="more" onClick={() => setAll(!all)}>
        {all ? "show the top 12" : `show all ${rows.length} models`}
      </button>
      <figcaption className="meta">
        The line is the baseline. Gap in percentage points; cost in rupees per 1,000 requests. Self-hosted cost uses
        pord&rsquo;s default GPU table, not a measured bill.
      </figcaption>
    </figure>
  );
};

const SupportIntent = () => {
  useEffect(() => {
    document.title = `${title} \u00b7 Priyansh Joshi`;
    return () => {
      document.title = "Priyansh Joshi";
    };
  }, []);

  return (
    <Layout>
      <article className="post report">
        <h2 className="post-title">{title}</h2>
        <p className="meta">Dec 2026 &middot; a pord case study</p>

        <p className="lede">
          Can a cheaper model sort customer-support messages in English, Hindi and Hinglish as well as the frontier model
          already doing it? We scored 42 models through{" "}
          <Ext href="https://github.com/priyansh-x/pord">pord</Ext>. None passed. The answer is <b>do not switch</b>.
        </p>

        <p className="note">
          A public, synthetic practice set, not a real startup&rsquo;s traffic. This is a result about this dataset and
          these runs, not a decision about anyone&rsquo;s product.
        </p>

        <h3>The setup</h3>
        <ul className="facts">
          <li>
            <b>Task.</b> Put each message into one of 10 intents, such as <code>cancel_order</code> or{" "}
            <code>payment_failed</code>.
          </li>
          <li>
            <b>Data.</b> 300 held-out tickets from a public dataset: 142 English, 60 Hindi, 98 Hinglish.
          </li>
          <li>
            <b>Baseline.</b> Gemini 3.5 Flash-Lite, hosted by Google: 0.940 accuracy, &#8377;3.42 per 1,000 requests.
          </li>
          <li>
            <b>The rule.</b> A cheaper model passes only if it is within 2 points of the baseline overall and in every
            language, and costs less. Miss one language and it fails.
          </li>
        </ul>

        <Chart />

        <h3>Four matched it. Each was stopped by something else.</h3>
        <ul className="facts">
          <li>
            <b>Qwen3-8B fine-tuned with LoRA</b> (Colab T4): 0.963, at or above the baseline in every language. Fails on
            cost: about 10 times more per request on the default GPU table.
          </li>
          <li>
            <b>Gemini 3.1 Flash-Lite</b> (hosted): 0.945 and cheaper. pord stopped it because it reads &ldquo;Gemini API
            terms&rdquo; as an unclear licence.
          </li>
          <li>
            <b>Gemma 4 26B and 31B</b> (hosted): 0.960 and 0.965. Google publishes no paid price, so cost could not be
            compared.
          </li>
        </ul>

        <h3>What the CPU models showed</h3>
        <p>
          35 of the 42 ran on a plain laptop CPU, including keyword rules. The best was Gemma 4 E2B at 0.898, 4.2 points
          short. Next were Granite 4.0 H Micro (0.860) and Qwen2.5-3B (0.833). Every one was more than 2 points behind in
          at least one language, and for 19 of the 35, Hindi was where they fell furthest.
        </p>
        <p>
          The Indian open models did worst on this task: sarvam-1 at 0.441, Navarasa 2B at 0.057, and Bharat-Tiny at 0.052
          or less.
        </p>

        <h3>What fine-tuning did</h3>
        <p>
          The same Qwen3-8B went from 0.843 untrained to 0.963 after a LoRA adapter trained on the public training split.
          That is the only open-weight model that reached the baseline, and it needed a GPU. It still failed, because
          pord&rsquo;s default table prices a self-hosted GPU at &#8377;35.56 per 1,000 requests, against &#8377;3.42 for
          the hosted baseline. A measured serving cost could change that line. We do not have one yet.
        </p>

        <h3>Where it ran</h3>
        <ul className="facts">
          <li>
            <b>Local CPU:</b> keyword rules and 34 open models.
          </li>
          <li>
            <b>Colab T4 GPU:</b> Qwen3-4B, Qwen3-8B 4-bit, Qwen3-8B + LoRA.
          </li>
          <li>
            <b>Hosted by Google:</b> the baseline, Gemini 3.1 Flash-Lite, Gemma 4 26B and 31B.
          </li>
          <li>
            <b>Not scored:</b> 32 more models, blocked by free-tier quotas, gated downloads or no GPU. A partial run is
            not a score.
          </li>
        </ul>

        <h3>Limits</h3>
        <ul className="facts">
          <li>The tickets are synthetic, and their labels were written by a model. No person has checked them.</li>
          <li>Hindi has only 60 held-out examples, so its numbers are noisy.</li>
          <li>The baseline prompt was not tuned. A tuned baseline would set a higher bar.</li>
          <li>GPU costs come from a default price table, not a quote or a measurement.</li>
        </ul>

        <h3>Opinion</h3>
        <p>
          Off the shelf, no small model replaced the frontier model here. Fine-tuning closed the quality gap, which moves
          the real question to serving cost. That is the number to measure next.
        </p>

        <p className="meta credits">
          Runs by Cursor using pord; write-up from the pord case-study research. Full study:{" "}
          <Ext href={STUDY}>support-intent.md</Ext>. Every figure comes from{" "}
          <Ext href={SOURCE}>the saved benchmark report</Ext>.
        </p>

        <p className="back">
          <Link to="/">&larr; back</Link>
        </p>
      </article>
    </Layout>
  );
};

export default SupportIntent;
