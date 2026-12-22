import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout, { Ext } from "@/components/Layout";
import Bars, { type BarRow } from "./Bars";

export const slug = "tune-the-baseline-first";
export const title = "Tune the baseline first: 60 intents in English and Hindi";
export const date = "2026-12-22";

const BASE = "https://github.com/priyansh-x/pord/blob/claude/practical-dirac-6bo2q7/case-studies/";

// Figures from github.com/priyansh-x/pord, case-studies/massive-hindi/results/reports/report.md
// and report-untuned-haiku-baseline.md, scored with pord on 5,948 held-out requests.
const rows: BarRow[] = [
  { id: "Haiku 5.5 + 10 examples", where: "Hosted, Anthropic", all: 0.879, en: 0.885, hi: 0.873, cost: "\u20b918.43", why: "base" },
  { id: "e5-small classifier", where: "CPU", all: 0.848, en: 0.858, hi: 0.838, cost: "\u20b90", why: "quality" },
  { id: "char n-gram classifier", where: "CPU", all: 0.828, en: 0.836, hi: 0.819, cost: "\u20b90", why: "quality" },
  { id: "Haiku 5.5, no examples", where: "Hosted, Anthropic", all: 0.724, en: 0.704, hi: 0.744, cost: "\u20b917.98", why: "trap" },
  { id: "Qwen3-8B 4-bit, forced labels", where: "Colab T4 GPU", all: 0.696, en: 0.735, hi: 0.657, cost: "\u20b935.56", why: "quality" },
  { id: "Qwen3-8B 4-bit", where: "Colab T4 GPU", all: 0.693, en: 0.733, hi: 0.654, cost: "\u20b935.56", why: "quality" },
  { id: "Qwen3-4B, forced labels", where: "Colab T4 GPU", all: 0.615, en: 0.667, hi: 0.563, cost: "\u20b935.56", why: "quality" },
  { id: "Qwen3-4B", where: "Colab T4 GPU", all: 0.611, en: 0.663, hi: 0.559, cost: "\u20b935.56", why: "quality" },
];

const LANGS: [string, string][] = [
  ["all", "all"],
  ["en", "english"],
  ["hi", "hindi"],
];

const Massive = () => {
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
          Can a cheaper model route voice-assistant requests into 60 intents, in English and Hindi, as well as Claude
          Haiku shown a few solved examples? We scored six candidates through{" "}
          <Ext href="https://github.com/priyansh-x/pord">pord</Ext>. None passed. The answer is <b>do not switch</b>. The
          more useful finding is how close we came to the opposite answer.
        </p>

        <p className="note">
          Amazon&rsquo;s public MASSIVE dataset, not a real startup&rsquo;s traffic. A result about this dataset and these
          runs, not a decision about anyone&rsquo;s product. Fine-tuning runs are not finished yet.
        </p>

        <h3>The setup</h3>
        <ul className="facts">
          <li>
            <b>Task.</b> Put each request into one of 60 intents, such as <code>alarm_set</code> or{" "}
            <code>datetime_convert</code>.
          </li>
          <li>
            <b>Data.</b> 5,948 held-out requests, 2,974 in each language. Every English request has a Hindi version
            written by people, and the labels are human.
          </li>
          <li>
            <b>Baseline.</b> Claude Haiku 5.5, shown the 10 most similar training requests as examples. The number of
            examples was chosen on a separate dev set and frozen before the test set was touched.
          </li>
          <li>
            <b>The rule.</b> Within 2 points of the baseline overall and in each language, and cheaper. Miss one and it
            fails.
          </li>
        </ul>

        <Bars rows={rows} langs={LANGS} label="accuracy on 5,948 held-out requests" />

        <h3>The trap: an untuned baseline</h3>
        <p>
          Our first baseline was Haiku with no examples. It scored 0.724, and pord said{" "}
          <b>&ldquo;switch to the n-gram classifier&rdquo;</b>. Adding 10 retrieved examples raised Haiku to 0.879 and
          reversed the verdict. Same model, same data, one prompt change, opposite decision.
        </p>
        <p>
          If you compare a cheap model against a frontier model you have not tuned, the cheap model is only beating a weak
          prompt. Tune the baseline before you trust a &ldquo;switch&rdquo;.
        </p>

        <h3>What the CPU classifiers showed</h3>
        <p>
          Two small classifiers trained on 22,557 labelled examples came closest. A multilingual-e5-small embedding with
          logistic regression scored 0.848, 3.1 points short, at about 12 ms a request on a 4-core CPU. A plain character
          n-gram model scored 0.828 in under 1 ms. Both are effectively free to run, and both fail on quality in both
          languages.
        </p>

        <h3>What the GPU models showed</h3>
        <p>
          Untrained Qwen3 models on a Colab T4 did worse than the CPU classifiers: 0.611 for the 4B, 0.693 for the 8B in
          4-bit, and lowest in Hindi, up to 10 points below English. They also cost more on pord&rsquo;s default GPU table.
        </p>
        <p>
          Forcing the output to be a valid label removed every malformed answer (154 for the 4B, 56 for the 8B) but added
          only 0.3 to 0.4 points. Their mistakes are wrong labels, not formatting.
        </p>

        <h3>Fine-tuning: not finished</h3>
        <p>
          Four fine-tuning runs are planned: Qwen3-4B with LoRA and Qwen3-8B with QLoRA, each with and without forced
          labels. The first started on a 6,000-per-language subsample and stopped at step 24 of 375 when Colab&rsquo;s
          free GPU limit was reached. No fine-tuned model is scored. In a{" "}
          <Link to="/writing/42-models-one-support-queue">separate support-ticket study</Link>, LoRA lifted Qwen3-8B from
          0.843 to 0.963, but that task had 10 labels, not 60.
        </p>

        <h3>Where it ran</h3>
        <ul className="facts">
          <li>
            <b>CPU:</b> both classifiers, on a 4-core cloud container.
          </li>
          <li>
            <b>Hosted by Anthropic:</b> Haiku, called through headless Claude Code, not the raw API.
          </li>
          <li>
            <b>Colab T4 GPU:</b> the four Qwen3 runs.
          </li>
        </ul>

        <h3>Limits</h3>
        <ul className="facts">
          <li>Short voice commands, Hindi only in Devanagari. No Hinglish.</li>
          <li>
            Claude Code adds its own setup text to each call, so the baseline&rsquo;s token count and cost are higher than
            a direct API call. That favours the cheap models, which still fail on quality.
          </li>
          <li>CPU models are priced at zero. A real server costs money.</li>
          <li>GPU cost is a default price table, not a measured bill.</li>
        </ul>

        <h3>Opinion</h3>
        <p>
          With 22,000 labelled examples, a tiny classifier beat 4B and 8B general models by 13 to 24 points at almost no
          cost, but it still could not reach a tuned frontier baseline. The open question is whether fine-tuning closes
          the last few points, and whether a measured GPU cost can then beat the API.
        </p>

        <p className="meta credits">
          Runs by the pord case-study research and a Colab helper. Full study:{" "}
          <Ext href={`${BASE}massive-hindi.md`}>massive-hindi.md</Ext>. Every figure comes from{" "}
          <Ext href={`${BASE}massive-hindi/results/reports/report.md`}>pord&rsquo;s saved report</Ext>.
        </p>

        <p className="back">
          <Link to="/">&larr; back</Link>
        </p>
      </article>
    </Layout>
  );
};

export default Massive;
