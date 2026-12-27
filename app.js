(() => {
  "use strict";

  const EMAIL = "asadullah.q.bhatti@gmail.com";
  const GITHUB_URL = "https://github.com/asadullahqb";
  const LINKEDIN_URL = "https://www.linkedin.com/in/aqb16";

  // ---------------------------------------------------------------------------
  // Verified Data: Flagship Public Systems
  // ---------------------------------------------------------------------------
  const PROJECTS = [
    {
      id: "mlops-model-lifecycle",
      title: "mlops-model-lifecycle",
      category: "mlops",
      categoryLabel: "MLOps & Cloud",
      badgeType: "repo",
      badgeText: "REFERENCE SYSTEM",
      summary:
        "Self-contained closed-loop MLOps platform automating serving, scheduled data refresh, drift detection, retraining, and atomic model promotion.",
      metric: "R² + PSI drift gates · Atomic versioned promotion",
      highlights: [
        "Runs end-to-end locally with zero external dependencies using a deterministic synthetic tabular regression dataset.",
        "FastAPI serving layer (`GET /health`, `POST /predict`) paired with APScheduler closed-loop orchestration.",
        "Tracks both model-quality drift (R² threshold) and data drift (PSI) before triggering retrain and conditional promotion.",
        "Containerized with Docker + docker-compose, pytest unit/integration suite, and GitHub Actions CI."
      ],
      guardrails:
        "Atomic registry promotion prevents partial/broken model swaps; candidate models are only promoted if evaluation beats the active baseline.",
      stack: ["Python", "FastAPI", "Docker", "APScheduler", "scikit-learn", "GitHub Actions"],
      repoUrl: "https://github.com/asadullahqb/mlops-model-lifecycle",
      demoUrl: null
    },
    {
      id: "retail-agentic-demo-hub",
      title: "retail-agentic-demo-hub",
      category: "agentic",
      categoryLabel: "Agentic AI & RAG",
      badgeType: "live",
      badgeText: "LIVE DEMO",
      summary:
        "Browser-only retail agentic AI suite showcasing 3 interactive operational loops: Loyalty Offer Concierge, Store Ops Copilot, and Promo-Abuse Investigation Graph.",
      metric: "3 live interactive agentic workflows · Zero-cost Vercel",
      highlights: [
        "Loyalty Offer Concierge (`/offers`): consent-aware offer recommendations with explicit A/B testing notes and guardrails.",
        "Store Ops Tasking Copilot (`/store-ops`): scenario sliders (footfall, shelf gaps, delivery delay, staffing) outputting prioritized shift plans and handover notes.",
        "Promotion Abuse Investigation Graph (`/promo-graph`): entity network visualization with evidence cards and structured escalation narratives."
      ],
      guardrails:
        "Synthetic data only with explicit consent guardrails, audit-ready decision memos, and human-in-the-loop escalation artifacts.",
      stack: ["React", "TypeScript", "Vercel", "Agentic AI", "Decision Intelligence"],
      repoUrl: "https://github.com/asadullahqb/retail-agentic-demo-hub",
      demoUrl: "https://retail-agentic-demo-hub.vercel.app"
    },
    {
      id: "loan-repayment-challenge",
      title: "loan-repayment-challenge",
      category: "risk",
      categoryLabel: "Credit & Risk",
      badgeType: "live",
      badgeText: "LIVE SIMULATOR",
      summary:
        "Credit-risk underwriting and profitability engine modeling probability of default (PD), expected profit curves, and an interactive scorecard simulator.",
      metric: "Logistic Scorecard AUC 0.706 · Interactive GH Pages",
      highlights: [
        "Decomposes short-term consumer installment underwriting into eligibility rules, third-party fraud signals, PD modeling, and LGD/EAD framing.",
        "Joins application, ACH repayment attempt, and Clarity underwriting tables cleanly inside a reusable `src/tht/` package.",
        "Publishes live interactive GitHub Pages reports, backtest JSON outputs, and a real-time logistic PD scorecard simulator."
      ],
      guardrails:
        "Raw datasets strictly gitignored; separates fraud vendor signals from core PD modeling and evaluates thresholds directly on expected profitability.",
      stack: ["Python", "LightGBM", "XGBoost", "scikit-learn", "GitHub Pages"],
      repoUrl: "https://github.com/asadullahqb/loan-repayment-challenge",
      demoUrl: "https://asadullahqb.github.io/loan-repayment-challenge/"
    },
    {
      id: "vlm-quant-lab",
      title: "vlm-quant-lab",
      category: "vision",
      categoryLabel: "Research & Vision",
      badgeType: "repo",
      badgeText: "VLM QUANTIZATION",
      summary:
        "Post-training quantization (FP16/INT8/INT4), activation-kurtosis sensitivity profiling, and slice-aware release gates for multimodal VQA models.",
      metric: "448.6 MB → 128.1 MB (3.50×) · +52.22 pp INT4 recovery",
      highlights: [
        "Benchmarks 7 precision regimes (FP32, FP16, INT8 per-tensor/per-channel, INT4 naive, and mixed-precision sensitivity) on ViLT-B32 (`merve/vqav2-small`).",
        "Profiles per-layer activation excess kurtosis, uncovering heavy-tailed outliers (kurtosis ≥ 500) concentrated in `vilt.encoder.layer.{6,7,8,9}.output.dense`.",
        "Recovers INT4 accuracy from 12.22% → 64.44% (+52.22 pp at 3.50× compression) by keeping top-sensitivity layers in FP16, while INT8 per-channel holds 69.44% (3.27×)."
      ],
      guardrails:
        "Enforces slice-aware release gates across `yes/no`, `counting`, and `other` question slices so aggregate accuracy cannot mask `counting` tail-slice degradation (46.55% on INT4 mixed).",
      stack: ["PyTorch 2", "ViLT-B32", "INT8/INT4 PTQ", "Mixed Precision", "VQAv2"],
      repoUrl: "https://github.com/asadullahqb/vlm-quant-lab",
      demoUrl: null
    },
    {
      id: "Sovereign-AI-Proof-of-Concept",
      title: "Sovereign-AI-Proof-of-Concept",
      category: "agentic",
      categoryLabel: "Agentic AI & RAG",
      badgeType: "repo",
      badgeText: "ENTERPRISE RAG",
      summary:
        "Enterprise RAG and document analytics platform supporting PDF ingestion, smart chunking, hybrid ChromaDB persistence, and dual OpenAI / Azure OpenAI routing.",
      metric: "Dual OpenAI + Azure OpenAI · Local vector persistence",
      highlights: [
        "Automated extraction of executive summaries, sentiment, and key entities with Plotly analytics dashboards.",
        "Persistent ChromaDB vector store with conversational memory and a consultant-style response persona.",
        "Lazy loading keeps Streamlit startup fast, with Docker support for portable enterprise deployment."
      ],
      guardrails:
        "Supports Azure OpenAI for enterprise data residency requirements and isolates secrets cleanly via `.env` templates.",
      stack: ["LangChain", "ChromaDB", "Azure OpenAI", "OpenAI", "Streamlit", "Docker"],
      repoUrl: "https://github.com/asadullahqb/Sovereign-AI-Proof-of-Concept",
      demoUrl: null
    },
    {
      id: "TelcoMLOpsPOC",
      title: "TelcoMLOpsPOC",
      category: "mlops",
      categoryLabel: "MLOps & Cloud",
      badgeType: "repo",
      badgeText: "AZURE ML V2",
      summary:
        "End-to-end Azure MLOps POC for customer churn prediction using Azure ML SDK v2, LightGBM, MLflow tracking, Managed Online Endpoints, and GitHub Actions.",
      metric: "Azure ML SDK v2 · Managed Online Endpoints",
      highlights: [
        "Modular training (`src/train.py`), scoring (`src/score.py`), and synthetic data generation pipelines.",
        "Orchestrates compute-cluster jobs declaratively via `pipeline_job.py` and endpoint/deployment YAMLs.",
        "Includes an interactive Streamlit dashboard supporting both local inference and live Azure endpoints."
      ],
      guardrails:
        "Pinned Conda environment definitions and CI/CD workflows separate training reproducibility from serving deployments.",
      stack: ["Azure ML v2", "LightGBM", "MLflow", "GitHub Actions", "Streamlit"],
      repoUrl: "https://github.com/asadullahqb/TelcoMLOpsPOC",
      demoUrl: null
    },
    {
      id: "expense-categorizer-mlops",
      title: "expense-categorizer-mlops",
      category: "mlops",
      categoryLabel: "MLOps & Cloud",
      badgeType: "repo",
      badgeText: "FULL PIPELINE",
      summary:
        "Production MLOps pipeline ingesting transactions from OneDrive via Microsoft Graph API, classifying with hybrid rule/ML/LLM routing, and serving via FastAPI.",
      metric: "Prefect + MLflow + FastAPI + Azure CI/CD",
      highlights: [
        "Automated OneDrive ingestion pipeline orchestrated with Prefect and tracked in MLflow.",
        "Multi-model categorization blending deterministic rules, supervised ML, and GPT fallback.",
        "Containerized FastAPI inference service with monitoring, alerting logs, unit tests, and Azure App Service CI/CD."
      ],
      guardrails:
        "Rule-based fast path reduces LLM calls while structured monitoring logs flag anomalies and runtime errors.",
      stack: ["Python", "Prefect", "MLflow", "FastAPI", "Docker", "Azure"],
      repoUrl: "https://github.com/asadullahqb/expense-categorizer-mlops",
      demoUrl: null
    },
    {
      id: "Lattice",
      title: "Lattice",
      category: "agentic",
      categoryLabel: "Agentic AI & RAG",
      badgeType: "live",
      badgeText: "LIVE APP",
      summary:
        "AI-powered resume and job matcher featuring dynamic requirement generation, visual match scoring, gap analysis, and PDF/DOCX/TXT ingestion.",
      metric: "React 18 + TS + OpenAI · Live on Vercel",
      highlights: [
        "Parses uploaded resumes and generates editable job requirements from a job title alone.",
        "Color-coded visual match score paired with granular met vs. missing requirement breakdowns.",
        "Optional Supabase PostgreSQL persistence and Vercel serverless scoring endpoint (`/api/calculate-match`)."
      ],
      guardrails:
        "Privacy-focused design keeps uploads scoped to the analysis session with no resale or third-party ad sharing.",
      stack: ["React 18", "TypeScript", "TailwindCSS", "OpenAI", "Supabase", "Vercel"],
      repoUrl: "https://github.com/asadullahqb/Lattice",
      demoUrl: "https://project-315nd.vercel.app"
    },
    {
      id: "oral-vqa-slr",
      title: "oral-vqa-slr",
      category: "vision",
      categoryLabel: "Research & Vision",
      badgeType: "research",
      badgeText: "ELSEVIER '26",
      summary:
        "Supplementary artifacts for a PRISMA 2020 systematic review submitted to Computer Methods and Programs in Biomedicine (Elsevier, 2026) on edge-cloud oral lesion VQA.",
      metric: "451 screened → 28 studies · 0% faithfulness eval",
      highlights: [
        "Searched 4 databases (Scopus, PubMed, arXiv, Google Scholar) covering January 2021 – May 2026.",
        "Quantified the Architecture-Deployment Paradox: 54% VLM/LLM (n=15) & 46% PEFT (n=13), yet only 29% edge hardware validation (n=8).",
        "Quality assessment via QUADAS-2 found 39% low risk of bias in Patient Selection and 0% evaluating VLM explanation faithfulness."
      ],
      guardrails:
        "Open-science reproducibility: full PRISMA 2020 checklist, scripts (MIT), and dataset documentation (CC BY 4.0).",
      stack: ["PRISMA 2020", "QUADAS-2", "LaTeX", "VLMs", "Edge-Cloud"],
      repoUrl: "https://github.com/asadullahqb/oral-vqa-slr",
      demoUrl: null
    }
  ];

  // ---------------------------------------------------------------------------
  // Verified Data: Interactive Architecture Lab Blueprints
  // ---------------------------------------------------------------------------
  const ARCHITECTURES = {
    mlops: {
      title: "Closed-Loop MLOps Lifecycle",
      badge: "Zero-downtime promotion",
      repoUrl: "https://github.com/asadullahqb/mlops-model-lifecycle",
      demoUrl: null,
      nodes: [
        {
          stage: "STAGE 01",
          title: "Scheduled Data Refresh",
          sub: "Deterministic ingestion & schema validation",
          role: "Periodically ingests new production batches via APScheduler (portable to S3/EventBridge or Azure pipelines) while maintaining baseline parity.",
          guardrail: "Validates column schemas, missing values, and batch volume before allowing downstream evaluation to run.",
          stack: ["APScheduler", "Python", "config.yaml", "CSV / S3"]
        },
        {
          stage: "STAGE 02",
          title: "Live Evaluation & Drift Monitor",
          sub: "Model quality (R²) + data drift (PSI)",
          role: "Computes both target performance metrics (R² & RMSE) and Population Stability Index (PSI) to detect silent covariate shift before users notice.",
          guardrail: "Triggers retraining only when configurable quality or PSI thresholds breach — avoiding noisy thrashing.",
          stack: ["R² / RMSE", "PSI", "pytest", "Telemetry"]
        },
        {
          stage: "STAGE 03",
          title: "Automated Retraining & Registry",
          sub: "Versioned candidate artifacts",
          role: "Trains a fresh GradientBoosting candidate on refreshed windows and logs parameters, metrics, and artifact versions into a local or MLflow-compatible registry.",
          guardrail: "Never overwrites the active production artifact in place; immutable versions preserve instant rollback.",
          stack: ["scikit-learn", "MLflow", "Versioned Registry", "Docker"]
        },
        {
          stage: "STAGE 04",
          title: "Atomic Promotion & FastAPI Serve",
          sub: "Beat-baseline gate + live health checks",
          role: "Atomically promotes the candidate only if it outperforms the incumbent model on held-out evaluation, exposing `GET /health` and `POST /predict`.",
          guardrail: "GitHub Actions CI enforces unit and integration tests on every change prior to containerized deployment.",
          stack: ["FastAPI", "Docker Compose", "GitHub Actions", "Atomic Swap"]
        }
      ]
    },
    agentic: {
      title: "Regulated Agentic AI & RAG",
      badge: "GxP / HITL ready",
      repoUrl: "https://github.com/asadullahqb/retail-agentic-demo-hub",
      demoUrl: "https://retail-agentic-demo-hub.vercel.app",
      nodes: [
        {
          stage: "STAGE 01",
          title: "Document & Context Ingestion",
          sub: "PDF chunking + hybrid vector indexing",
          role: "Ingests enterprise documents, policies, or operational telemetry into persistent vector stores (ChromaDB / Databricks) with smart context-preserving chunking.",
          guardrail: "Metadata tagging enforces access boundaries, data residency (Azure OpenAI), and synthetic/non-PII isolation in demos.",
          stack: ["Databricks", "ChromaDB", "LangChain", "Azure OpenAI"]
        },
        {
          stage: "STAGE 02",
          title: "Stateful Graph Orchestration",
          sub: "LangGraph multi-step tool routing",
          role: "Replaces brittle single-prompt chatbots with explicit state graphs controlling retrieval, tool execution, structured validation, and branching logic.",
          guardrail: "Strict Pydantic schema checks block malformed LLM outputs before downstream systems consume them.",
          stack: ["LangGraph", "Pydantic", "Tool Routing", "State Machine"]
        },
        {
          stage: "STAGE 03",
          title: "Human-in-the-Loop Governance",
          sub: "Consent guardrails & approval gates",
          role: "Pairs every agent recommendation with transparent evidence chains, controllable overrides, and explicit approval checkpoints required in GxP / retail ops.",
          guardrail: "Produces auditable escalation narratives and A/B test guardrails rather than opaque autonomous side effects.",
          stack: ["HITL Gates", "GxP Audit", "Consent Controls", "Overrides"]
        },
        {
          stage: "STAGE 04",
          title: "Decision Artifact Delivery",
          sub: "Action memos, shift plans & triage graphs",
          role: "Delivers structured artifacts directly inside operational UIs (offer concierge, store ops handover notes, promo-abuse entity network triage).",
          guardrail: "Full run/extend documentation and knowledge transfer ensure client engineering teams own the platform sustainably.",
          stack: ["React", "TypeScript", "FastAPI", "Vercel"]
        }
      ]
    },
    credit: {
      title: "Credit Risk & Profit Engine",
      badge: "AUC 0.706 · Live Sim",
      repoUrl: "https://github.com/asadullahqb/loan-repayment-challenge",
      demoUrl: "https://asadullahqb.github.io/loan-repayment-challenge/",
      nodes: [
        {
          stage: "STAGE 01",
          title: "Underwriting Data Joins",
          sub: "Application + ACH + Clarity fraud",
          role: "Joins `loan.parquet`, ACH repayment attempts (`payment.parquet`), and third-party underwriting reports (`clarity_underwriting_variables.parquet`) cleanly.",
          guardrail: "Strict key validation and gitignored raw parquet files prevent leakage or accidental sensitive-data commits.",
          stack: ["Python", "Parquet", "Pandas", "src/tht/"]
        },
        {
          stage: "STAGE 02",
          title: "Pipeline Decomposition",
          sub: "Eligibility → Fraud → PD → LGD/EAD",
          role: "Separates policy rules and vendor fraud checks from the core Probability of Default (PD) modeling task so credit risk stays interpretable.",
          guardrail: "Prevents double-counting vendor signals and mirrors real-world consumer lending governance requirements.",
          stack: ["Credit Policy", "Feature Engineering", "Clarity Score"]
        },
        {
          stage: "STAGE 03",
          title: "PD Model Benchmarking",
          sub: "Logistic scorecard vs GBDTs",
          role: "Benchmarks an interpretable standardized logistic scorecard (AUC 0.706) against LightGBM and XGBoost baselines across risk segments.",
          guardrail: "Calibration and out-of-sample checks ensure scores remain rank-ordered and decision-ready across loan amounts and APRs.",
          stack: ["scikit-learn", "LightGBM", "XGBoost", "AUC 0.706"]
        },
        {
          stage: "STAGE 04",
          title: "Profitability Simulator & Backtest",
          sub: "Interactive GitHub Pages dashboard",
          role: "Translates raw PD scores directly into expected profit cutoffs and publishes an interactive browser simulator for stakeholder sensitivity checks.",
          guardrail: "Aligns model thresholds with unit economics rather than arbitrary accuracy metrics.",
          stack: ["Backtesting", "JSON Scorecard", "GitHub Pages"]
        }
      ]
    },
    edge: {
      title: "Edge VLM Quantization Lab",
      badge: "Slice-aware release gates",
      repoUrl: "https://github.com/asadullahqb/vlm-quant-lab",
      demoUrl: null,
      nodes: [
        {
          stage: "STAGE 01",
          title: "Multimodal VQA Evaluation Suite",
          sub: "VQAv2-small slices (yes/no, counting, other)",
          role: "Evaluates `dandelin/vilt-b32-finetuned-vqa` across 180 eval and 32 calibration samples with slice-level accuracy and ECE tracking.",
          guardrail: "Stratifies evaluation across `yes/no`, `counting`, and `other` slices so majority slices cannot mask minority-slice collapse.",
          stack: ["PyTorch 2", "ViLT-B32", "VQAv2-small", "Slice ECE"]
        },
        {
          stage: "STAGE 02",
          title: "Activation Kurtosis Profiler",
          sub: "Per-layer outlier sensitivity",
          role: "Registers forward hooks to measure excess kurtosis across transformer linear projections during calibration.",
          guardrail: "Flags heavy-tailed activation layers (excess kurtosis ≥ 500 in `vilt.encoder.layer.{6,7,8,9}.output.dense`) for precision protection.",
          stack: ["Forward Hooks", "Excess Kurtosis", "Sensitivity Ranking", "FP32"]
        },
        {
          stage: "STAGE 03",
          title: "Mixed-Precision PTQ Engine",
          sub: "FP16, INT8 & sensitivity-guided INT4",
          role: "Compares naive INT4 (`12.22%`, `4.80×`) against mixed INT4/FP16 (`64.44%`, `+52.22 pp`, `3.50×`) and per-channel INT8 (`69.44%`, `3.27×`).",
          guardrail: "Retains the top sensitivity-ranked layers in FP16 to eliminate dynamic-range clipping without sacrificing edge compression.",
          stack: ["FP16", "INT8 Per-Channel", "INT4 Mixed", "PyTorch 2"]
        },
        {
          stage: "STAGE 04",
          title: "Slice-Aware Release Gates",
          sub: "Automated ship/no-ship CI verdict",
          role: "Checks overall accuracy, worst question-slice accuracy, calibration ECE, and compression ratios against automated thresholds.",
          guardrail: "Blocks promotion whenever any question slice (such as `counting` at 46.55% on INT4 mixed), ECE, or compression target fails release limits.",
          stack: ["Release Gates", "pytest", "GitHub Actions CI", "Edge Readiness"]
        }
      ]
    }
  };

  // ---------------------------------------------------------------------------
  // Toast Helper
  // ---------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // ---------------------------------------------------------------------------
  // Copy Email Handlers
  // ---------------------------------------------------------------------------
  function copyEmail() {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(
        () => showToast(`Copied ${EMAIL}`),
        () => fallbackCopy(EMAIL)
      );
    } else {
      fallbackCopy(EMAIL);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`Copied ${text}`);
    } catch {
      showToast(text);
    }
    ta.remove();
  }

  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", copyEmail);
  });

  // ---------------------------------------------------------------------------
  // Theme Toggle
  // ---------------------------------------------------------------------------
  const themeToggle = document.getElementById("theme-toggle");
  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("aqb-theme", next);
    } catch {}
    drawCanvasStaticOrResume();
    showToast(`Switched to ${next} theme`);
  }
  themeToggle?.addEventListener("click", toggleTheme);

  // ---------------------------------------------------------------------------
  // Modern Web Guidance: Top-Layer Exit Fallback + closedby Fallback
  // ---------------------------------------------------------------------------
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayer(dialog) {
    if (!dialog?.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 1200))
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function setupDialogFallbacks(dialog) {
    if (!dialog) return;

    // Reset returnValue on close so stale values never leak
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
      dialog.removeAttribute("data-closing");
    });

    // Smooth exit on Esc / native cancel requests
    dialog.addEventListener("cancel", (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    // Safari / missing closedBy light-dismiss fallback (pointerdown + pointerup outside check)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e)) closeTopLayer(dialog);
      });
    }
  }

  const projectModal = document.getElementById("project-modal");
  const cmdPalette = document.getElementById("cmd-palette");
  setupDialogFallbacks(projectModal);
  setupDialogFallbacks(cmdPalette);

  // ---------------------------------------------------------------------------
  // Render Flagship Projects + Filtering + Deep Dive Modal
  // ---------------------------------------------------------------------------
  const projectsGrid = document.getElementById("projects-grid");
  let activeFilter = "all";

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    projectsGrid.innerHTML = "";

    filtered.forEach((p) => {
      const card = document.createElement("article");
      card.className = "project-card spotlight reveal-card";

      const badgeClass = p.badgeType === "live" ? "live-pill" : p.badgeType === "research" ? "research-pill" : "tag";

      const top = document.createElement("div");
      top.className = "project-card-top";
      top.innerHTML = `<span class="project-domain">${escapeHtml(p.categoryLabel)}</span><span class="${badgeClass}">${escapeHtml(p.badgeText)}</span>`;

      const title = document.createElement("h3");
      title.textContent = p.title;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = p.summary;

      const metric = document.createElement("div");
      metric.className = "project-metric";
      metric.textContent = p.metric;

      const stackRow = document.createElement("div");
      stackRow.className = "pill-row";
      p.stack.slice(0, 4).forEach((s) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = s;
        stackRow.appendChild(tag);
      });

      const actions = document.createElement("div");
      actions.className = "project-actions";

      if (p.demoUrl) {
        const demo = document.createElement("a");
        demo.className = "btn btn-primary btn-sm";
        demo.href = p.demoUrl;
        demo.target = "_blank";
        demo.rel = "noopener noreferrer";
        demo.textContent = "Live Demo ↗";
        actions.appendChild(demo);
      }

      const repo = document.createElement("a");
      repo.className = "btn btn-secondary btn-sm";
      repo.href = p.repoUrl;
      repo.target = "_blank";
      repo.rel = "noopener noreferrer";
      repo.textContent = "GitHub";
      actions.appendChild(repo);

      const deepBtn = document.createElement("button");
      deepBtn.type = "button";
      deepBtn.className = "btn btn-ghost btn-sm";
      deepBtn.textContent = "Deep Dive";
      deepBtn.addEventListener("click", () => openProjectModal(p));
      actions.appendChild(deepBtn);

      card.append(top, title, desc, metric, stackRow, actions);
      projectsGrid.appendChild(card);
    });

    bindSpotlightCards();
    observeRevealFallback();
  }

  function openProjectModal(p) {
    if (!projectModal) return;
    document.getElementById("modal-category").textContent = p.categoryLabel;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-summary").textContent = p.summary;
    document.getElementById("modal-guardrails").textContent = p.guardrails;

    const metricsWrap = document.getElementById("modal-metrics");
    metricsWrap.innerHTML = "";
    const parts = p.metric.split("·").map((s) => s.trim());
    parts.forEach((part, i) => {
      const box = document.createElement("div");
      box.className = "modal-metric-box";
      box.innerHTML = `<strong>${escapeHtml(part)}</strong><span>${i === 0 ? "KEY PROOF" : "CAPABILITY"}</span>`;
      metricsWrap.appendChild(box);
    });

    const ul = document.getElementById("modal-highlights");
    ul.innerHTML = "";
    p.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });

    const stackEl = document.getElementById("modal-stack");
    stackEl.innerHTML = "";
    p.stack.forEach((s) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = s;
      stackEl.appendChild(span);
    });

    const actionsEl = document.getElementById("modal-actions");
    actionsEl.innerHTML = "";
    if (p.demoUrl) {
      const demo = document.createElement("a");
      demo.className = "btn btn-primary";
      demo.href = p.demoUrl;
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      demo.textContent = "Launch Live Demo ↗";
      actionsEl.appendChild(demo);
    }
    const repo = document.createElement("a");
    repo.className = "btn btn-secondary";
    repo.href = p.repoUrl;
    repo.target = "_blank";
    repo.rel = "noopener noreferrer";
    repo.textContent = "View Source on GitHub ↗";
    actionsEl.appendChild(repo);

    projectModal.showModal();
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects(activeFilter);
    });
  });

  // ---------------------------------------------------------------------------
  // Architecture Lab Tabs & Inspector
  // ---------------------------------------------------------------------------
  let activeArchKey = "mlops";
  let activeNodeIndex = 0;

  function renderArch(key, nodeIdx = 0) {
    const data = ARCHITECTURES[key];
    if (!data) return;
    activeArchKey = key;
    activeNodeIndex = nodeIdx;

    document.getElementById("arch-title").textContent = data.title;
    document.getElementById("arch-badge").textContent = data.badge;
    document.getElementById("arch-stage-panel").setAttribute("aria-labelledby", `tab-${key}`);

    const nodesWrap = document.getElementById("arch-nodes");
    nodesWrap.innerHTML = "";
    data.nodes.forEach((node, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "arch-node";
      btn.setAttribute("aria-pressed", String(idx === nodeIdx));
      btn.innerHTML = `
        <div class="arch-node-left">
          <span class="arch-step-num">${escapeHtml(node.stage)}</span>
          <div>
            <div class="arch-node-title">${escapeHtml(node.title)}</div>
            <div class="arch-node-sub">${escapeHtml(node.sub)}</div>
          </div>
        </div>
        <span class="arch-node-arrow" aria-hidden="true">${idx === nodeIdx ? "●" : "→"}</span>
      `;
      btn.addEventListener("click", () => renderArch(key, idx));
      nodesWrap.appendChild(btn);
    });

    const selected = data.nodes[nodeIdx];
    document.getElementById("inspector-stage").textContent = `${data.title.toUpperCase()} · ${selected.stage}`;
    document.getElementById("inspector-title").textContent = selected.title;
    document.getElementById("inspector-role").textContent = selected.role;
    document.getElementById("inspector-guardrail").textContent = selected.guardrail;

    const stackEl = document.getElementById("inspector-stack");
    stackEl.innerHTML = "";
    selected.stack.forEach((s) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = s;
      stackEl.appendChild(tag);
    });

    const actEl = document.getElementById("inspector-actions");
    actEl.innerHTML = "";
    if (data.demoUrl) {
      const demo = document.createElement("a");
      demo.className = "btn btn-primary btn-sm";
      demo.href = data.demoUrl;
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      demo.textContent = "Live Demo ↗";
      actEl.appendChild(demo);
    }
    const repo = document.createElement("a");
    repo.className = "btn btn-secondary btn-sm";
    repo.href = data.repoUrl;
    repo.target = "_blank";
    repo.rel = "noopener noreferrer";
    repo.textContent = "Open Repository ↗";
    actEl.appendChild(repo);
  }

  document.querySelectorAll(".arch-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".arch-tab").forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      renderArch(tab.dataset.arch, 0);
    });
  });

  // ---------------------------------------------------------------------------
  // Command Palette (⌘K / Ctrl+K)
  // ---------------------------------------------------------------------------
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  let cmdIndex = 0;

  const COMMANDS = [
    { group: "Navigate", label: "Impact Telemetry", action: () => jumpTo("#impact") },
    { group: "Navigate", label: "System Architecture Lab", action: () => jumpTo("#architecture") },
    { group: "Navigate", label: "Flagship Systems & Live Demos", action: () => jumpTo("#systems") },
    { group: "Navigate", label: "Enterprise Track Record", action: () => jumpTo("#experience") },
    { group: "Navigate", label: "Technical Command Matrix", action: () => jumpTo("#stack") },
    { group: "Navigate", label: "Contact / Hire Asad", action: () => jumpTo("#contact") },
    { group: "Live Demo", label: "Retail Agentic AI Demo Hub", action: () => openExternal("https://retail-agentic-demo-hub.vercel.app") },
    { group: "Live Demo", label: "Loan Repayment Scorecard Simulator", action: () => openExternal("https://asadullahqb.github.io/loan-repayment-challenge/") },
    { group: "Live Demo", label: "Lattice AI Resume Matcher", action: () => openExternal("https://project-315nd.vercel.app") },
    ...PROJECTS.map((p) => ({
      group: "Deep Dive",
      label: `${p.title} — ${p.categoryLabel}`,
      action: () => openProjectModal(p)
    })),
    { group: "Action", label: `Copy Email (${EMAIL})`, action: copyEmail },
    { group: "Action", label: "Open GitHub Profile", action: () => openExternal(GITHUB_URL) },
    { group: "Action", label: "Open LinkedIn Profile", action: () => openExternal(LINKEDIN_URL) },
    { group: "Action", label: "Toggle Light / Dark Theme", action: toggleTheme },
    { group: "Action", label: "Pause / Resume Background Motion", action: toggleMotion }
  ];

  function jumpTo(selector) {
    document.querySelector(selector)?.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
  }

  function openExternal(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function getFilteredCommands() {
    const q = (cmdInput?.value || "").trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
  }

  function renderCommands() {
    if (!cmdList) return;
    const items = getFilteredCommands();
    if (cmdIndex >= items.length) cmdIndex = 0;
    cmdList.innerHTML = "";

    if (items.length === 0) {
      const li = document.createElement("li");
      li.className = "cmd-item";
      li.textContent = "No matching commands.";
      cmdList.appendChild(li);
      return;
    }

    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "cmd-item";
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(idx === cmdIndex));
      li.innerHTML = `<span>${escapeHtml(item.label)}</span><span class="cmd-item-group">${escapeHtml(item.group)}</span>`;
      li.addEventListener("click", () => {
        closeTopLayer(cmdPalette).then(() => item.action());
      });
      cmdList.appendChild(li);
    });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    if (cmdInput) cmdInput.value = "";
    cmdIndex = 0;
    renderCommands();
    cmdPalette.showModal();
  }

  document.getElementById("open-cmd-btn")?.addEventListener("click", openCmdPalette);
  document.getElementById("hero-cmd-btn")?.addEventListener("click", openCmdPalette);

  cmdInput?.addEventListener("input", () => {
    cmdIndex = 0;
    renderCommands();
  });

  cmdInput?.addEventListener("keydown", (e) => {
    const items = getFilteredCommands();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cmdIndex = (cmdIndex + 1) % Math.max(1, items.length);
      renderCommands();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      cmdIndex = (cmdIndex - 1 + Math.max(1, items.length)) % Math.max(1, items.length);
      renderCommands();
    } else if (e.key === "Enter" && items[cmdIndex]) {
      e.preventDefault();
      const selected = items[cmdIndex];
      closeTopLayer(cmdPalette).then(() => selected.action());
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdPalette?.open) closeTopLayer(cmdPalette);
      else openCmdPalette();
    }
  });

  // ---------------------------------------------------------------------------
  // Spotlight Mouse Tracking
  // ---------------------------------------------------------------------------
  function bindSpotlightCards() {
    if (prefersReduced()) return;
    document.querySelectorAll(".spotlight").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Motion Controls & Hero Neural Canvas (with content-visibility gating)
  // ---------------------------------------------------------------------------
  const reducedMotionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionToggle = document.getElementById("motion-toggle");
  const motionToggleText = document.getElementById("motion-toggle-text");
  const statusDot = document.querySelector(".status-dot");
  const canvasWrap = document.getElementById("hero-canvas-wrap");
  const canvas = document.getElementById("neural-canvas");
  const ctx = canvas?.getContext("2d");

  let userPaused = false;
  let canvasSkipped = false;
  let rafId = null;
  let particles = [];
  let pointer = { x: -9999, y: -9999 };

  function prefersReduced() {
    return reducedMotionMQ.matches;
  }

  function shouldAnimate() {
    return !userPaused && !prefersReduced() && !canvasSkipped && !document.hidden;
  }

  function syncMotionButton() {
    const paused = userPaused || prefersReduced();
    if (motionToggle) {
      motionToggle.setAttribute("data-paused", String(paused));
      motionToggle.setAttribute(
        "aria-label",
        paused ? "Resume background animation" : "Pause background animation"
      );
    }
    if (motionToggleText) {
      motionToggleText.textContent = paused ? "Resume motion" : "Pause motion";
    }
    statusDot?.classList.toggle("paused", paused);
  }

  function toggleMotion() {
    userPaused = !userPaused;
    syncMotionButton();
    drawCanvasStaticOrResume();
  }

  motionToggle?.addEventListener("click", toggleMotion);
  reducedMotionMQ.addEventListener("change", () => {
    syncMotionButton();
    drawCanvasStaticOrResume();
  });

  function initCanvasSize() {
    if (!canvas || !canvasWrap) return;
    const rect = canvasWrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(58, Math.max(24, Math.floor((rect.width * rect.height) / 18000)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.5 + Math.random() * 1.8,
      hue: i % 3 === 0 ? "amber" : i % 3 === 1 ? "cyan" : "emerald"
    }));
  }

  function drawFrame(advance) {
    if (!canvas || !ctx || !canvasWrap) return;
    const rect = canvasWrap.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    ctx.clearRect(0, 0, w, h);

    const colors = isLight
      ? { amber: "rgba(180,83,9,0.5)", cyan: "rgba(14,116,144,0.45)", emerald: "rgba(4,120,87,0.42)", line: "rgba(15,23,42," }
      : { amber: "rgba(252,211,77,0.65)", cyan: "rgba(103,232,249,0.6)", emerald: "rgba(110,231,183,0.55)", line: "rgba(148,163,184," };

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (advance) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 130) {
          p.x -= (dx / dist) * 0.25;
          p.y -= (dy / dist) * 0.25;
        }
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 135) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `${colors.line}${(1 - d / 135) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = colors[p.hue];
      ctx.fill();
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick() {
    if (!shouldAnimate()) {
      stopLoop();
      return;
    }
    drawFrame(true);
    rafId = requestAnimationFrame(tick);
  }

  function drawCanvasStaticOrResume() {
    stopLoop();
    if (shouldAnimate()) {
      tick();
    } else {
      drawFrame(false);
    }
  }

  if (canvasWrap) {
    canvasWrap.addEventListener("pointermove", (e) => {
      const r = canvasWrap.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    });
    canvasWrap.addEventListener("pointerleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    // Efficient Background Processing: contentvisibilityautostatechange + IO fallback
    if ("contentVisibility" in document.documentElement.style) {
      canvasWrap.addEventListener("contentvisibilityautostatechange", (event) => {
        canvasSkipped = Boolean(event.skipped);
        drawCanvasStaticOrResume();
      });
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          canvasSkipped = !entries[0]?.isIntersecting;
          drawCanvasStaticOrResume();
        },
        { rootMargin: "120px" }
      );
      io.observe(canvasWrap);
    }
  }

  document.addEventListener("visibilitychange", drawCanvasStaticOrResume);
  window.addEventListener("resize", () => {
    initCanvasSize();
    drawCanvasStaticOrResume();
  });

  // ---------------------------------------------------------------------------
  // Scroll Reveal Fallback (only when native view-timeline isn't supported)
  // ---------------------------------------------------------------------------
  const supportsViewTimeline = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  let revealIO = null;

  function observeRevealFallback() {
    if (supportsViewTimeline || prefersReduced() || !("IntersectionObserver" in window)) return;
    if (!revealIO) {
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("io-hidden");
              entry.target.classList.add("io-visible");
              revealIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
    }

    document.querySelectorAll(".reveal-card:not(.io-visible)").forEach((el) => {
      el.classList.add("io-hidden");
      revealIO.observe(el);
    });
  }

  // ---------------------------------------------------------------------------
  // Impact Counter Roll-Up (instant under reduced motion)
  // ---------------------------------------------------------------------------
  function initCounters() {
    const els = document.querySelectorAll("[data-count-target]");
    if (prefersReduced() || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          const target = Number(el.dataset.countTarget);
          const prefix = el.dataset.countPrefix || "";
          const suffix = el.dataset.countSuffix || "";
          const useComma = el.dataset.countFormat === "comma";
          const start = performance.now();
          const duration = 900;

          function step(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = Math.round(target * eased);
            const formatted = useComma ? val.toLocaleString("en-US") : String(val);
            el.textContent = `${prefix}${formatted}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 }
    );

    els.forEach((el) => io.observe(el));
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // ---------------------------------------------------------------------------
  // Initialize
  // ---------------------------------------------------------------------------
  syncMotionButton();
  initCanvasSize();
  drawCanvasStaticOrResume();
  renderArch("mlops", 0);
  renderProjects("all");
  bindSpotlightCards();
  observeRevealFallback();
  initCounters();
})();
