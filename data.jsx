// data.jsx — content for Sina's site

const SITE_DATA = {
  name: "Sina Rezaei",
  tagline: "Software Engineer · Munich",
  bio: "M.Sc. CS graduate @ TUM. Focused on building agentic AI and intelligent embedded systems.",
  photo: (window.__resources && window.__resources.photo) || "assets/sina.jpeg",
  email: "Sina.rezaei@tum.de",
  links: {
    linkedin: "https://linkedin.com/in/sina-rezaei",
    github: "https://github.com/sinarezaei",
  },
  fields: [
    { id: "linkedin", label: "LinkedIn", hint: "Professional", external: true },
    { id: "projects", label: "Projects", hint: "Selected work" },
    { id: "cv",       label: "CV",       hint: "Resume" },
    { id: "email",    label: "Email",    hint: "Get in touch" },
  ],
  projects: [
    {
      id: "malaria-forecasting",
      title: "Learned Geospatial Priors for Malaria Forecasting",
      period: "2026 · NeurIPS submission",
      blurb: "A unified forecasting framework combining count-aware statistics, sequence models, and AlphaEarth foundation-model embeddings for monthly malaria incidence across India and Nigeria (2000–2024).",
      result: "Foundation-model embeddings turn previously unexplained variance into structured environmental signal — and reduce effective over-dispersion in the ensemble.",
      tags: ["NeurIPS 2026", "Foundation Models", "LSTM", "Transformer", "Geospatial", "Public Health"],
      role: "Visiting Research Scholar · University of Oxford — Centre for Statistics in Medicine, Nuffield Department of Orthopaedics, Rheumatology and Musculoskeletal Sciences. Supervised by Prof. Sara Khalid.",
      stack: "Python · PyTorch · Google Earth Engine · ESA satellite products · AlphaEarth embeddings · Negative-binomial regression · LSTM + Transformer ensemble",
      images: 3,
      links: [
        { label: "Paper (PDF)", url: "" },
        { label: "GitHub", url: "" },
      ],
      sections: [
        { heading: "Problem", body: "Malaria is one of the leading communicable causes of death worldwide, with about half the global population at risk — concentrated across Africa and South Asia. Region-specific outbreak prediction is genuinely hard: incidence data are over-dispersed counts, and risk is shaped by complex spatio-temporal interactions between climate, environment and socio-demographics. Earlier approaches were largely climate-only, single-country and either classical statistical models or off-the-shelf ML — both struggle with this kind of data and don't generalize across regions." },
        { heading: "Goal", body: "Forecast monthly malaria incidence in different countries directly from climatic and environmental indicators, in a single framework that transfers across regions instead of being retuned per country. We evaluated on India and Nigeria using monthly data from 2000–2024." },
        { heading: "Data", body: "Most predictors come from satellite products pulled through Google Earth Engine and complementary ESA / public sources: rainfall (CHIRPS), land-surface temperature (ERA5-Land), vegetation index NDVI (MODIS), nighttime lights (DMSP/VIIRS), population counts and distance-to-water (WorldPop). Malaria case counts come from the Malaria Atlas Project (MAP) at ~5 km resolution. Everything is aligned to a common monthly spatial grid." },
        { heading: "Model", body: "Three layers stacked into one pipeline. (1) Lag-structured negative-binomial regression captures biologically grounded temporal effects and explicitly handles over-dispersion in the count data — this gives interpretable coefficients on each climate / socio-demographic driver. (2) An ensemble of LSTM and Transformer sequence models learns complementary temporal dynamics: the LSTM handles short-range autoregressive structure, the Transformer captures longer-range dependencies, and their predictions are combined. (3) Embeddings from the AlphaEarth geospatial foundation model are injected into both layers as a learned spatial prior, encoding high-dimensional satellite-derived environmental context that hand-engineered features can't easily express." },
        { heading: "Outcome", body: "Adding the foundation-model embeddings consistently improved predictive performance and reduced effective over-dispersion in the negative-binomial layer — turning previously unexplained variance into structured environmental signal. The pipeline is reproducible and transferable, and is intended as a step towards an early-warning framework for climate-sensitive infectious diseases beyond malaria." },
        { heading: "Context", body: "Submitted to the 40th Conference on Neural Information Processing Systems (NeurIPS 2026). Work conducted during my Visiting Research Scholar stay at the University of Oxford, Centre for Statistics in Medicine (Nuffield Department of Orthopaedics, Rheumatology and Musculoskeletal Sciences), supervised by Prof. Sara Khalid." },
      ],
    },
    {
      id: "android-agent",
      title: "LLM-Based Agent for Android Automation",
      period: "2025",
      blurb: "Multimodal LLM-based Android GUI agent on the AndroidWorld benchmark — persistent memory, loop detection, multimodal inputs for dynamic task handling.",
      result: "~40% success rate across 115 tasks.",
      tags: ["LLM", "Agents", "Python", "AndroidWorld"],
      role: "Lead developer · Research project",
      stack: "Python · LangChain · LangGraph · Vision-Language Models · AndroidWorld",
      images: 3,
      links: [
        { label: "Paper / Report", url: "" },
        { label: "GitHub", url: "" },
        { label: "Demo video", url: "" },
      ],
      sections: [
        { heading: "Context", body: "AndroidWorld is a benchmark of 115 realistic mobile tasks (calendar, banking, settings, multi-app workflows). Off-the-shelf LLM agents stumble on dynamic UI state and long-horizon planning." },
        { heading: "Approach", body: "Built a multimodal agent with a screen-understanding loop: vision model parses each frame, an LLM planner selects an action, persistent memory tracks what it has tried, and a loop detector breaks out when the agent gets stuck repeating itself." },
        { heading: "Outcome", body: "Reached ~40% success rate across all 115 tasks — competitive with much larger frontier-model baselines while using a smaller, cheaper stack." },
      ],
    },
    {
      id: "qswint",
      title: "Hybrid Quantum-AI for Image Classification",
      period: "2024",
      blurb: "QSwinT — hybrid Quantum Swin Transformer combining Swin and Variational Quantum Circuits for MNIST classification, in PyTorch.",
      result: "+7% accuracy and +4% AUC over QViT baselines.",
      tags: ["PyTorch", "Quantum ML", "Research"],
      role: "Master's thesis research",
      stack: "PyTorch · PennyLane · Quantum Circuits · Swin Transformer",
      images: 2,
      links: [
        { label: "Thesis PDF", url: "" },
        { label: "GitHub", url: "" },
      ],
      sections: [
        { heading: "Idea", body: "Replace selected attention layers in a Swin Transformer with Variational Quantum Circuits to test whether hybrid models can match or beat purely quantum vision baselines on small data." },
        { heading: "Result", body: "QSwinT outperformed QViT by up to 7% accuracy and 4% AUC on MNIST while keeping memory usage low — encouraging signal for hybrid architectures on near-term quantum hardware." },
      ],
    },
  ],
  cv: {
    education: [
      { school: "University of Oxford", detail: "Visiting Research Scholar", where: "Oxford, UK", when: "2026 – Now" },
      { school: "Technical University of Munich", detail: "M.Sc. Computer Science", where: "Munich, DE", when: "2024 – 2026" },
      { school: "Ludwig Maximilian University", detail: "B.Sc. Computer Science", where: "Munich, DE", when: "2021 – 2024" },
    ],
    experience: [
      { role: "AI Engineer", org: "Genpact", where: "", when: "2026 – Now",
        bullets: [
          "Prototyped and evaluated agentic AI solutions for supply chain and aftermarket operations.",
          "Explored AI-driven approaches for pricing and operational decision-making.",
        ] },
      { role: "Software Engineer", org: "Infineon Technologies", where: "", when: "2024 – 2026",
        bullets: [
          "Developed C/Python-based tooling for chip testing to enhance fault analysis of semiconductor components.",
          "Enabled hardware control for testing workflows by automating power, temperature, and test vector processes.",
        ] },
      { role: "Software Engineer", org: "BMW Group", where: "", when: "2023 – 2024",
        bullets: [
          "Developed and deployed a full-stack web tool using Python Flask and JavaScript with cloud-native infrastructure and automated CI/CD pipelines.",
        ] },
      { role: "Data Analyst", org: "Siemens", where: "", when: "2021 – 2022",
        bullets: [
          "Built scalable ETL and data processing pipelines using PySpark, Python, and SQL for large-scale M&A workflows.",
        ] },
      { role: "Data Analyst", org: "Daimler Truck", where: "", when: "2021",
        bullets: [
          "Built a Neo4j knowledge graph for engineering dependency analysis using Semantic Web standards.",
        ] },
    ],
    skills: [
      { group: "Programming",       items: "Python, C/C++, Java" },
      { group: "ML / AI",            items: "PyTorch, TensorFlow, LangChain (LangGraph)" },
      { group: "Embedded",           items: "ARM Microcontrollers, Bare-Metal, Edge AI (TinyML)" },
      { group: "DevOps / Cloud",     items: "Docker, Kubernetes, AWS" },
      { group: "Languages",          items: "German, English, Persian" },
    ],
  },
};

window.SITE_DATA = SITE_DATA;
