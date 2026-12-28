(() => {
  "use strict";

  const EMAIL = "asadullah.q.bhatti@gmail.com";

  // ---------------------------------------------------------------------------
  // Theme Toggle (Light warm paper default, Matte charcoal dark mode)
  // ---------------------------------------------------------------------------
  const themeBtn = document.getElementById("theme-toggle");

  function syncThemeLabel() {
    const theme = document.documentElement.getAttribute("data-theme") || "light";
    if (themeBtn) themeBtn.textContent = theme === "light" ? "Dark" : "Light";
  }

  themeBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("aqb-editorial-theme", next);
    } catch {}
    syncThemeLabel();
  });
  syncThemeLabel();

  // ---------------------------------------------------------------------------
  // Quiet Inline Copy Email (no floating toast)
  // ---------------------------------------------------------------------------
  document.querySelectorAll(".copy-email").forEach((btn) => {
    const original = btn.textContent;
    btn.addEventListener("click", () => {
      const text = btn.dataset.email || EMAIL;
      const done = () => {
        btn.textContent = "Copied email";
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {}
    ta.remove();
    cb();
  }

  // ---------------------------------------------------------------------------
  // Artifact 01: vlm-quant-lab 7-Regime Quantization Benchmark Explorer
  // Exact measured results from asadullahqb/vlm-quant-lab/results/vilt_vqa_benchmark.json
  // ---------------------------------------------------------------------------
  const VLM_REF = { overall: 68.89, yesno: 92.86, counting: 62.07, other: 54.55 };

  const VLM_REGIMES = [
    {
      id: "fp32",
      label: "FP32",
      overall: 68.89, yesno: 92.86, counting: 62.07, other: 54.55,
      ece: "0.076", size: "448.56 MB", ratio: "1.00×",
      gate: "REF", gateClass: "gate-ref",
      noteTitle: "FP32 reference baseline",
      noteBody: "Uncompressed dandelin/vilt-b32-finetuned-vqa baseline evaluated on 180 stratified merve/vqav2-small examples. Vertical ticks on each bar mark this reference.",
      file: "results/vilt_vqa_benchmark.json"
    },
    {
      id: "fp16",
      label: "FP16",
      overall: 68.89, yesno: 92.86, counting: 62.07, other: 54.55,
      ece: "0.076", size: "224.28 MB", ratio: "2.00×",
      gate: "FAIL (size)", gateClass: "gate-fail",
      noteTitle: "Exact accuracy, misses compression gate",
      noteBody: "Zero measurable drift across all slices, but 2.00× compression falls short of the ≥ 2.8× release target.",
      file: "results/vilt_vqa_benchmark.json"
    },
    {
      id: "int8_pertensor_naive",
      label: "INT8 Naive",
      overall: 69.44, yesno: 94.64, counting: 60.34, other: 56.06,
      ece: "0.074", size: "137.01 MB", ratio: "3.27×",
      gate: "PASS", gateClass: "gate-pass",
      noteTitle: "Passes gate with slight Counting drift",
      noteBody: "Compresses 3.27× with +0.55 pp overall accuracy, though naive per-tensor scaling dips Counting −1.73 pp vs. FP32.",
      file: "results/vilt_vqa_benchmark.json"
    },
    {
      id: "int8_perchannel_weight",
      label: "INT8 Per-Ch",
      overall: 69.44, yesno: 92.86, counting: 63.79, other: 54.55,
      ece: "0.072", size: "137.18 MB", ratio: "3.27×",
      gate: "PASS", gateClass: "gate-pass",
      noteTitle: "Best passing configuration",
      noteBody: "Per-channel scaling removes subtle Counting drift (+1.72 pp over FP32, best ECE at 0.072) while keeping 3.27× compression (137.18 MB).",
      file: "results/vilt_vqa_benchmark.json"
    },
    {
      id: "mixed_precision_sensitivity",
      label: "INT8/FP16",
      overall: 69.44, yesno: 92.86, counting: 63.79, other: 54.55,
      ece: "0.078", size: "160.22 MB", ratio: "2.80×",
      gate: "PASS", gateClass: "gate-pass",
      noteTitle: "Passes right on compression boundary",
      noteBody: "Matches INT8 Per-Channel slice accuracy while keeping sensitive layers in FP16 — trading 23 MB of footprint right at the 2.80× threshold.",
      file: "results/vilt_vqa_benchmark.json"
    },
    {
      id: "int4_pertensor_naive",
      label: "INT4 Naive",
      overall: 12.22, yesno: 32.14, counting: 6.90, other: 0.00,
      ece: "0.045", size: "93.38 MB", ratio: "4.80×",
      gate: "FAIL (acc)", gateClass: "gate-fail",
      noteTitle: "Catastrophic 4-bit collapse",
      noteBody: "Naive per-tensor INT4 drops overall accuracy −56.67 pp (68.89% → 12.22%) and collapses Other to 0.00%. Blocked immediately by accuracy gates.",
      file: "docs/assets/pareto_frontier.png"
    },
    {
      id: "int4_mixed_sensitivity",
      label: "INT4/FP16",
      overall: 64.44, yesno: 92.86, counting: 46.55, other: 56.06,
      ece: "0.074", size: "128.11 MB", ratio: "3.50×",
      gate: "FAIL (slice)", gateClass: "gate-fail",
      noteTitle: "+52.22 pp recovery — caught by slice gate",
      noteBody: "Protecting the top 15% (11 outlier-heavy layers, kurtosis ≥ 500 on encoder layers 6–9) restores Yes/No to exact FP32 (92.86%) and lifts Other to 56.06% at 3.50×. Counting still falls −15.52 pp, so the slice gate blocks release.",
      file: "docs/assets/layer_sensitivity.png · docs/assets/slice_breakdown.png"
    }
  ];

  const regimeTabs = document.getElementById("vlm-regime-tabs");
  const regimeSummary = document.getElementById("vlm-regime-summary");
  const regimeBars = document.getElementById("vlm-regime-bars");
  const regimeNote = document.getElementById("vlm-regime-note");

  function renderVlmRegimes(activeIdx = 6) {
    if (!regimeTabs || !regimeSummary || !regimeBars || !regimeNote) return;
    regimeTabs.innerHTML = "";
    VLM_REGIMES.forEach((r, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "regime-btn";
      btn.textContent = r.label;
      btn.setAttribute("aria-pressed", String(i === activeIdx));
      btn.addEventListener("click", () => renderVlmRegimes(i));
      regimeTabs.appendChild(btn);
    });

    const cur = VLM_REGIMES[activeIdx];
    regimeSummary.innerHTML = `
      <div class="reg-stat"><span>SIZE</span><strong>${escapeHtml(cur.size)}</strong></div>
      <div class="reg-stat"><span>RATIO</span><strong>${escapeHtml(cur.ratio)}</strong></div>
      <div class="reg-stat"><span>ECE</span><strong>${escapeHtml(cur.ece)}</strong></div>
      <div class="reg-stat"><span>RELEASE GATE</span><span class="gate-badge ${cur.gateClass}">${escapeHtml(cur.gate)}</span></div>
    `;

    const slices = [
      { key: "overall", label: "Overall", val: cur.overall, ref: VLM_REF.overall },
      { key: "yesno", label: "Yes / No", val: cur.yesno, ref: VLM_REF.yesno },
      { key: "counting", label: "Counting", val: cur.counting, ref: VLM_REF.counting },
      { key: "other", label: "Other", val: cur.other, ref: VLM_REF.other }
    ];

    regimeBars.innerHTML = "";
    slices.forEach((s) => {
      const delta = s.val - s.ref;
      const isDrop = cur.id !== "fp32" && delta < -3.0;
      const deltaStr = cur.id === "fp32" ? "ref" : `${delta >= 0 ? "+" : ""}${delta.toFixed(2)} pp`;
      const deltaCls = cur.id === "fp32" ? "" : delta < -3.0 ? "drop" : delta > 0.01 ? "gain" : "";
      const row = document.createElement("div");
      row.innerHTML = `
        <div class="reg-bar-head">
          <span class="reg-bar-name">${escapeHtml(s.label)}</span>
          <span class="reg-bar-nums"><strong>${s.val.toFixed(2)}%</strong><span class="reg-delta ${deltaCls}">${deltaStr}</span></span>
        </div>
        <div class="reg-bar-track">
          <span class="reg-bar-fill ${isDrop ? "reg-bar-drop" : ""}" style="width:${s.val}%"></span>
          <span class="reg-bar-ref" style="left:${s.ref}%" title="FP32 reference: ${s.ref}%"></span>
        </div>
      `;
      regimeBars.appendChild(row);
    });

    regimeNote.innerHTML = `
      <strong>${escapeHtml(cur.label)} — ${escapeHtml(cur.noteTitle)}</strong>
      <span>${escapeHtml(cur.noteBody)}</span>
      <div class="note-file">Source: ${escapeHtml(cur.file)}</div>
    `;
  }
  renderVlmRegimes(6);

  // ---------------------------------------------------------------------------
  // Artifact 02: loan-repayment-challenge Live Logistic PD Scorecard
  // Exact parameters from asadullahqb/loan-repayment-challenge/docs/model_scorecard.json
  // ---------------------------------------------------------------------------
  const SCORECARD = {
    baseRate: 0.602,
    intercept: -0.15653199983497676,
    numeric: {
      fraud: { label: "Clarity score", mean: 680.8551537613944, std: 120.46073840625185, coef: -0.5508187478947263, def: 689 },
      sched: { label: "Scheduled pay", mean: 1692.2229935891014, std: 1211.246143060494, coef: 0.4311538284724357, def: 1309 },
      apr: { label: "APR", mean: 527.6006204966587, std: 118.00091297994274, coef: 0.17887360861868046, def: 590 },
      amount: { label: "Loan amount", mean: 620.5925573474907, std: 460.4962370705178, coef: -0.1458287527310745, def: 500 }
    },
    leadCoefs: {
      bvMandatory: 0.9439125274464055,
      lead: 1.214155499876704,
      organic: 0.20315724478932895,
      express: -0.7918247458003552,
      rc_returning: -1.1091606209702602
    }
  };

  const inFraud = document.getElementById("in-fraud");
  const inSched = document.getElementById("in-sched");
  const inApr = document.getElementById("in-apr");
  const inAmount = document.getElementById("in-amount");
  const inLead = document.getElementById("in-lead");
  const contribWrap = document.getElementById("pd-contrib");

  function updateScorecard() {
    if (!inFraud || !inSched || !inApr || !inAmount || !inLead || !contribWrap) return;

    const vals = {
      fraud: Number(inFraud.value),
      sched: Number(inSched.value),
      apr: Number(inApr.value),
      amount: Number(inAmount.value)
    };
    const leadKey = inLead.value;
    const leadCoef = SCORECARD.leadCoefs[leadKey] ?? 0;

    document.getElementById("val-fraud").textContent = String(vals.fraud);
    document.getElementById("val-sched").textContent = `$${vals.sched.toLocaleString("en-US")}`;
    document.getElementById("val-apr").textContent = `${vals.apr}%`;
    document.getElementById("val-amount").textContent = `$${vals.amount.toLocaleString("en-US")}`;
    document.getElementById("val-lead-coef").textContent = `${leadCoef >= 0 ? "+" : ""}${leadCoef.toFixed(3)}`;

    const items = Object.keys(SCORECARD.numeric).map((k) => {
      const m = SCORECARD.numeric[k];
      const zFeat = (vals[k] - m.mean) / m.std;
      return { label: m.label, val: zFeat * m.coef };
    });
    items.push({ label: `Lead: ${leadKey}`, val: leadCoef });

    const logit = SCORECARD.intercept + items.reduce((acc, it) => acc + it.val, 0);
    const prob = 1 / (1 + Math.exp(-logit));
    const deltaPts = (prob - SCORECARD.baseRate) * 100;

    document.getElementById("pd-prob").textContent = `${(prob * 100).toFixed(1)}%`;
    document.getElementById("pd-logit").textContent = `${logit >= 0 ? "+" : ""}${logit.toFixed(3)}`;
    document.getElementById("pd-delta").textContent = `${deltaPts >= 0 ? "+" : ""}${deltaPts.toFixed(1)} pp`;

    const maxAbs = Math.max(1.25, ...items.map((i) => Math.abs(i.val)));
    contribWrap.innerHTML = "";
    items.forEach((it) => {
      const pct = (Math.abs(it.val) / maxAbs) * 50;
      const isPos = it.val >= 0;
      const row = document.createElement("div");
      row.className = "contrib-row";
      row.innerHTML = `
        <span class="contrib-name">${escapeHtml(it.label)}</span>
        <div class="contrib-bar-wrap">
          <span class="contrib-mid"></span>
          <span class="contrib-fill ${isPos ? "pos" : "neg"}" style="${
            isPos ? `left:50%;width:${pct}%` : `right:50%;width:${pct}%`
          }"></span>
        </div>
        <span class="contrib-val">${isPos ? "+" : ""}${it.val.toFixed(2)}</span>
      `;
      contribWrap.appendChild(row);
    });
  }

  [inFraud, inSched, inApr, inAmount, inLead].forEach((el) => {
    el?.addEventListener("input", updateScorecard);
  });

  document.getElementById("pd-reset")?.addEventListener("click", () => {
    if (inFraud) inFraud.value = String(SCORECARD.numeric.fraud.def);
    if (inSched) inSched.value = String(SCORECARD.numeric.sched.def);
    if (inApr) inApr.value = String(SCORECARD.numeric.apr.def);
    if (inAmount) inAmount.value = String(SCORECARD.numeric.amount.def);
    if (inLead) inLead.value = "bvMandatory";
    updateScorecard();
  });

  updateScorecard();

  // ---------------------------------------------------------------------------
  // Artifact 03: mlops-model-lifecycle Interactive Module Schematic
  // ---------------------------------------------------------------------------
  const MLOPS_MODULES = [
    {
      step: "01",
      file: "src/serve.py",
      role: "FastAPI inference",
      detail: "Serves the currently promoted model artifact behind GET /health and POST /predict with zero-downtime pointer swaps.",
      meta: "Endpoints: GET /health · POST /predict"
    },
    {
      step: "02",
      file: "src/data.py",
      role: "Batch refresh",
      detail: "Loads the bundled baseline dataset and runs refresh() to simulate scheduled arriving data batches.",
      meta: "Input: data/dataset.csv (deterministic)"
    },
    {
      step: "03",
      file: "src/evaluate.py",
      role: "Quality metrics",
      detail: "Computes configured regression metrics (R² primary, RMSE for reporting) on evaluation splits.",
      meta: "Metrics: R² · RMSE"
    },
    {
      step: "04",
      file: "src/drift.py",
      role: "Drift gates",
      detail: "Checks both model-quality drift (R² threshold) and covariate data drift (Population Stability Index) before deciding to retrain.",
      meta: "Triggers: R² drop · PSI breach"
    },
    {
      step: "05",
      file: "src/train.py",
      role: "Candidate training",
      detail: "Trains a GradientBoosting candidate on refreshed data and saves an immutable versioned artifact into models/.",
      meta: "Model: scikit-learn GradientBoosting"
    },
    {
      step: "06",
      file: "src/registry.py",
      role: "Atomic promotion",
      detail: "Tracks versioned artifacts and atomically promotes the candidate only when evaluation outperforms the active model.",
      meta: "Safety: atomic swap · rollback preserved"
    }
  ];

  const mlopsGrid = document.getElementById("mlops-schematic");
  const mlopsDetail = document.getElementById("mlops-module-detail");

  function renderMlops(activeIdx = 3) {
    if (!mlopsGrid || !mlopsDetail) return;
    mlopsGrid.innerHTML = "";
    MLOPS_MODULES.forEach((m, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mod-btn";
      btn.setAttribute("aria-pressed", String(i === activeIdx));
      btn.innerHTML = `
        <span class="mod-step">MODULE ${m.step}</span>
        <span class="mod-file">${escapeHtml(m.file)}</span>
        <span class="mod-role">${escapeHtml(m.role)}</span>
      `;
      btn.addEventListener("click", () => renderMlops(i));
      mlopsGrid.appendChild(btn);
    });

    const cur = MLOPS_MODULES[activeIdx];
    mlopsDetail.innerHTML = `
      <strong>${escapeHtml(cur.file)} — ${escapeHtml(cur.role)}</strong>
      <span>${escapeHtml(cur.detail)}</span>
      <div class="note-file">${escapeHtml(cur.meta)}</div>
    `;
  }
  renderMlops(3);

  // ---------------------------------------------------------------------------
  // Repository Index (11 additional public repos)
  // ---------------------------------------------------------------------------
  const REPO_INDEX = [
    {
      name: "Sovereign-AI-Proof-of-Concept",
      cat: "genai",
      catLabel: "GenAI & RAG",
      desc: "PDF ingestion, hybrid ChromaDB vector store, LangChain, dual OpenAI / Azure OpenAI routing.",
      detail: "Generates structured summaries and Plotly charts on upload with persistent local ChromaDB memory and Docker support.",
      repo: "https://github.com/asadullahqb/Sovereign-AI-Proof-of-Concept"
    },
    {
      name: "TelcoMLOpsPOC",
      cat: "mlops",
      catLabel: "MLOps",
      desc: "Customer churn pipeline with Azure ML SDK v2, LightGBM, MLflow, and managed online endpoints.",
      detail: "Defines compute jobs via pipeline_job.py, endpoint YAMLs, GitHub Actions CI/CD, and a Streamlit client.",
      repo: "https://github.com/asadullahqb/TelcoMLOpsPOC"
    },
    {
      name: "expense-categorizer-mlops",
      cat: "mlops",
      catLabel: "MLOps",
      desc: "OneDrive ingestion, hybrid rule/ML/LLM transaction categorization, Prefect, MLflow, FastAPI.",
      detail: "Includes Dockerfile, docker-compose, monitoring logs, unit tests, and Azure App Service deployment workflow.",
      repo: "https://github.com/asadullahqb/expense-categorizer-mlops"
    },
    {
      name: "Lattice",
      cat: "genai",
      catLabel: "GenAI & RAG",
      desc: "Resume and job matcher (React 18, TypeScript, OpenAI, Supabase, Vercel serverless).",
      detail: "Supports PDF/DOCX/TXT resume uploads, editable generated requirements, match score breakdown, and gap analysis.",
      repo: "https://github.com/asadullahqb/Lattice",
      demo: "https://project-315nd.vercel.app"
    },
    {
      name: "SEEK-Case-Study",
      cat: "ml",
      catLabel: "Applied ML",
      desc: "Zero-applicant risk prediction (XGBoost), liquidity forecasting, and semantic resume-job matching.",
      detail: "Streamlit pre-flight interface combining tabular risk scoring with HuggingFace Inference API simulation.",
      repo: "https://github.com/asadullahqb/SEEK-Case-Study"
    },
    {
      name: "medical-scribe-assistant",
      cat: "genai",
      catLabel: "GenAI & RAG",
      desc: "Browser speech-to-text paired with Qwen LLM SOAP clinical-note generation (Node.js PWA).",
      detail: "Lightweight proof of concept transforming live spoken dialogue into structured clinical note drafts.",
      repo: "https://github.com/asadullahqb/medical-scribe-assistant"
    },
    {
      name: "technical-assessment-submission-aqb",
      cat: "genai",
      catLabel: "GenAI & RAG",
      desc: "Pydantic JSON validator, local ChromaDB RAG, and DeepSeek multilingual summarizer.",
      detail: "Bundled as an interactive Streamlit app focused on zero-cost local retrieval and strict output validation.",
      repo: "https://github.com/asadullahqb/technical-assessment-submission-aqb"
    },
    {
      name: "CLIP_Demo",
      cat: "ml",
      catLabel: "Applied ML",
      desc: "Zero-shot image classification web app using openai/clip-vit-base-patch32.",
      detail: "Built with PyTorch, HuggingFace Transformers, Streamlit UI, and a runnable Google Colab notebook.",
      repo: "https://github.com/asadullahqb/CLIP_Demo"
    },
    {
      name: "open-science-challenge",
      cat: "ml",
      catLabel: "Applied ML",
      desc: "Urban Heat Islands geospatial ML challenge: feature engineering, XGBoost, GA selection.",
      detail: "Combines satellite/geospatial feature engineering with genetic-algorithm feature selection in Jupyter notebooks.",
      repo: "https://github.com/asadullahqb/open-science-challenge"
    },
    {
      name: "project-aries",
      cat: "ml",
      catLabel: "Applied ML",
      desc: "Time-series stock prediction and trading-signal backtesting with LSTM/BiLSTM and XGBoost.",
      detail: "Compares sequence neural architectures (Keras/TensorFlow) against gradient-boosted tabular baselines.",
      repo: "https://github.com/asadullahqb/project-aries"
    },
    {
      name: "TwoSumProblem",
      cat: "ml",
      catLabel: "Applied ML",
      desc: "Two Sum implemented in O(n²), O(n), and O(√n) using quantum Grover search.",
      detail: "Side-by-side Python complexity comparison bridging classical hash-map lookup and Grover amplitude amplification.",
      repo: "https://github.com/asadullahqb/TwoSumProblem"
    }
  ];

  const repoIndexEl = document.getElementById("repo-index");

  function renderRepoIndex(filter = "all") {
    if (!repoIndexEl) return;
    const rows = filter === "all" ? REPO_INDEX : REPO_INDEX.filter((r) => r.cat === filter);
    repoIndexEl.innerHTML = "";
    rows.forEach((r) => {
      const det = document.createElement("details");
      det.className = "index-row";
      det.innerHTML = `
        <summary>
          <span class="idx-name">${escapeHtml(r.name)}</span>
          <span class="idx-cat">${escapeHtml(r.catLabel)}</span>
          <span class="idx-desc">${escapeHtml(r.desc)}</span>
          <span class="idx-toggle">Details +</span>
        </summary>
        <div class="index-detail">
          <span>${escapeHtml(r.detail)}</span>
          <div class="idx-links">
            ${r.demo ? `<a href="${escapeHtml(r.demo)}" target="_blank" rel="noopener noreferrer">Live app &#8599;</a>` : ""}
            <a href="${escapeHtml(r.repo)}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
          </div>
        </div>
      `;
      det.addEventListener("toggle", () => {
        const label = det.querySelector(".idx-toggle");
        if (label) label.textContent = det.open ? "Close −" : "Details +";
      });
      repoIndexEl.appendChild(det);
    });
  }
  renderRepoIndex("all");

  document.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderRepoIndex(btn.dataset.filter || "all");
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
})();
