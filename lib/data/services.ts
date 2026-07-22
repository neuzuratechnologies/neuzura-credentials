import {
  Brain,
  Cpu,
  Bot,
  Eye,
  Workflow,
  CircuitBoard,
  Radio,
  Cloud,
  Code2,
  Smartphone,
  FlaskConical,
  Factory,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  short: string;
  overview: string;
  capabilities: string[];
  stack: string[];
  process: { title: string; desc: string }[];
  outcomes: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    tagline: 'Cognitive systems that reason, plan, and decide.',
    icon: Brain,
    short:
      'Foundation models, agentic workflows, and decision systems that bring human-level reasoning to mission-critical operations.',
    overview:
      'We design and deploy end-to-end AI systems — from custom foundation models fine-tuned on your proprietary data to multi-agent orchestration frameworks that automate complex reasoning tasks. Our AI practice spans natural language, predictive analytics, reinforcement learning, and autonomous decisioning, all built with observability, safety, and human-in-the-loop controls at the core.',
    capabilities: [
      'Custom foundation model fine-tuning',
      'Multi-agent orchestration frameworks',
      'Retrieval-augmented generation pipelines',
      'Real-time inference at the edge',
      'AI safety, alignment & evaluation',
      'Human-in-the-loop decision systems',
    ],
    stack: ['PyTorch', 'TensorRT', 'vLLM', 'LangGraph', 'Ray', 'Triton'],
    process: [
      {
        title: 'Discovery',
        desc: 'We map your data landscape, decision workflows, and success criteria to define the right model architecture.',
      },
      {
        title: 'Build',
        desc: 'Fine-tune or train models on your data with rigorous eval harnesses and safety guardrails.',
      },
      {
        title: 'Deploy',
        desc: 'Ship to production with monitoring, fallbacks, and rollback — edge, cloud, or hybrid.',
      },
      {
        title: 'Optimize',
        desc: 'Continuous evaluation, distillation, and cost tuning against your latency and accuracy SLAs.',
      },
    ],
    outcomes: [
      { label: 'Avg. inference latency', value: '42ms' },
      { label: 'Model accuracy lift', value: '+31%' },
      { label: 'Operational cost reduction', value: '−58%' },
      { label: 'Deployments shipped', value: '240+' },
    ],
    faqs: [
      {
        q: 'Do you train models from scratch or fine-tune existing ones?',
        a: 'Both. For most enterprise engagements we start from a strong base model and fine-tune on your data — far more cost-effective. We train from scratch when domain, latency, or privacy constraints demand it.',
      },
      {
        q: 'How do you handle AI safety and hallucinations?',
        a: 'Every system ships with an evaluation harness, grounding via retrieval, confidence thresholds, and optional human review for high-stakes outputs. We publish eval reports before any production rollout.',
      },
      {
        q: 'Can you deploy on-premise or air-gapped?',
        a: 'Yes. We support fully on-premise, air-gapped, and hybrid deployments with containerized inference servers and no external API dependencies.',
      },
    ],
  },
  {
    slug: 'machine-learning',
    title: 'Machine Learning',
    tagline: 'Models that learn from your data and keep improving.',
    icon: Brain,
    short:
      'Supervised, unsupervised, and reinforcement learning systems engineered for production scale and continuous improvement.',
    overview:
      'Our ML engineering practice turns raw data into reliable, production-grade predictive systems. We cover the full lifecycle — feature engineering, model selection, training pipelines, MLOps, drift detection, and retraining — so your models stay sharp as the world changes.',
    capabilities: [
      'Forecasting & time-series modeling',
      'Anomaly detection at scale',
      'Recommendation & ranking systems',
      'Reinforcement learning for control',
      'Automated retraining pipelines',
      'Drift monitoring & alerting',
    ],
    stack: ['scikit-learn', 'XGBoost', 'MLflow', 'Kubeflow', 'Feast', 'DVC'],
    process: [
      {
        title: 'Data audit',
        desc: 'Assess data quality, lineage, and availability to scope the right modeling approach.',
      },
      {
        title: 'Experiment',
        desc: 'Rapid baseline-to-benchmark iteration with automated tracking and reproducibility.',
      },
      {
        title: 'Productionize',
        desc: 'Package models into versioned, monitored services with CI/CD for retraining.',
      },
      {
        title: 'Govern',
        desc: 'Track drift, fairness, and business impact with dashboards and automated alerts.',
      },
    ],
    outcomes: [
      { label: 'Forecast accuracy', value: '94.2%' },
      { label: 'Avg. time to production', value: '6 wks' },
      { label: 'Model refresh cadence', value: 'Daily' },
      { label: 'Pipelines in production', value: '180+' },
    ],
    faqs: [
      {
        q: 'How do you prevent model drift over time?',
        a: 'We instrument every model with drift detection on inputs and outputs, automate retraining triggers, and expose dashboards so your team sees degradation before it impacts the business.',
      },
      {
        q: 'Do you own the models and code?',
        a: 'You do. All models, pipelines, and code are delivered as your intellectual property, documented and transferable to your team.',
      },
      {
        q: 'Can you work with our existing data warehouse?',
        a: 'Yes. We integrate with Snowflake, BigQuery, Databricks, Redshift, and custom warehouses — and can stand up feature stores where none exist.',
      },
    ],
  },
  {
    slug: 'robotics',
    title: 'Robotics',
    tagline: 'Autonomous machines that work alongside humans safely.',
    icon: Bot,
    short:
      'From manipulator arms to mobile robots — perception, planning, and control systems for the physical world.',
    overview:
      'We build the brains behind autonomous machines: perception stacks that understand their environment, motion planners that navigate safely, and control loops that execute with precision. Our robotics work spans manufacturing, logistics, agriculture, and field robotics.',
    capabilities: [
      'SLAM & spatial perception',
      'Motion planning & collision avoidance',
      'Manipulator control & grasp planning',
      'Multi-robot fleet coordination',
      'Sim-to-real transfer',
      'Safety-rated human-robot collaboration',
    ],
    stack: ['ROS 2', 'MoveIt 2', 'NVIDIA Isaac', 'Gazebo', 'MuJoCo', 'CUDA'],
    process: [
      {
        title: 'Simulate',
        desc: 'Build a high-fidelity digital twin to validate behavior before touching hardware.',
      },
      {
        title: 'Integrate',
        desc: 'Connect perception, planning, and control on real hardware with safety overlays.',
      },
      {
        title: 'Validate',
        desc: 'Run structured test suites in simulation and on the floor with logged telemetry.',
      },
      {
        title: 'Scale',
        desc: 'Roll out fleet management, OTA updates, and remote diagnostics.',
      },
    ],
    outcomes: [
      { label: 'Cycle time reduction', value: '−43%' },
      { label: 'Navigation accuracy', value: '±2cm' },
      { label: 'Fleet uptime', value: '99.6%' },
      { label: 'Robots deployed', value: '1,200+' },
    ],
    faqs: [
      {
        q: 'Do you build the robot hardware too?',
        a: 'We focus on the software stack — perception, planning, control — and integrate with hardware from major OEMs. We can specify and source hardware when needed.',
      },
      {
        q: 'How do you handle safety certification?',
        a: 'Our control stacks include safety-rated zones, speed monitoring, and e-stop integration aligned with ISO 10218 and ISO/TS 15066 for collaborative deployments.',
      },
      {
        q: 'Can you retrofit existing robots?',
        a: 'Yes. We frequently upgrade legacy manipulators and AGVs with modern perception and planning stacks via ROS 2 bridges.',
      },
    ],
  },
  {
    slug: 'computer-vision',
    title: 'Computer Vision',
    tagline: 'Pixel-perfect perception for inspection, safety, and analytics.',
    icon: Eye,
    short:
      'Real-time vision systems for defect detection, tracking, scene understanding, and spatial analytics.',
    overview:
      'We engineer computer vision systems that see — and act — in real time. From high-speed defect inspection on production lines to crowd analytics and autonomous navigation, our vision pipelines combine classical CV with deep learning for robustness in the messiest real-world conditions.',
    capabilities: [
      'Object detection & tracking',
      'Defect & anomaly inspection',
      'Semantic & instance segmentation',
      'OCR & document understanding',
      '3D reconstruction & depth sensing',
      'Edge-optimized inference',
    ],
    stack: ['OpenCV', 'PyTorch', 'TensorRT', 'OpenVINO', 'MediaPipe', 'ONNX'],
    process: [
      {
        title: 'Capture',
        desc: 'Design the imaging setup — lighting, optics, sync — to capture the right signal.',
      },
      {
        title: 'Annotate',
        desc: 'Build labeled datasets with active learning to prioritize edge cases.',
      },
      {
        title: 'Train',
        desc: 'Develop and optimize models for your target hardware and latency budget.',
      },
      {
        title: 'Deploy',
        desc: 'Ship to edge devices with remote model updates and live monitoring.',
      },
    ],
    outcomes: [
      { label: 'Defect detection rate', value: '99.4%' },
      { label: 'Inference at edge', value: '8ms' },
      { label: 'False-positive reduction', value: '−67%' },
      { label: 'Vision systems live', value: '340+' },
    ],
    faqs: [
      {
        q: 'Can your vision systems run on low-power edge devices?',
        a: 'Yes. We optimize models via quantization, pruning, and TensorRT/OpenVINO compilation to hit real-time budgets on Jetson, Coral, and custom edge boards.',
      },
      {
        q: 'How do you handle poor lighting or varied conditions?',
        a: 'We co-design the imaging hardware with the algorithm — controlled lighting, multi-exposure fusion, and augmentation during training for robustness across conditions.',
      },
      {
        q: 'Do you offer continuous labeling support?',
        a: 'We set up active-learning loops that surface uncertain examples for review, keeping annotation effort focused where it matters most.',
      },
    ],
  },
  {
    slug: 'automation',
    title: 'Automation',
    tagline: 'Eliminate repetitive work with intelligent orchestration.',
    icon: Workflow,
    short:
      'Process automation, RPA, and intelligent workflows that connect your systems and free your people.',
    overview:
      'We automate the workflows that drain your teams — from document processing and data entry to complex multi-system orchestration. Our automation practice blends RPA, AI, and custom integrations into resilient pipelines with human exceptions handling and full audit trails.',
    capabilities: [
      'Intelligent document processing',
      'Cross-system workflow orchestration',
      'RPA with AI augmentation',
      'API & legacy system integration',
      'Exception handling & human review',
      'End-to-end audit & compliance logging',
    ],
    stack: ['Temporal', 'Camunda', 'UiPath', 'n8n', 'Airflow', 'Kafka'],
    process: [
      {
        title: 'Map',
        desc: 'Document the as-is workflow, pain points, and automation opportunities.',
      },
      {
        title: 'Design',
        desc: 'Model the target state with exception paths, SLAs, and rollback logic.',
      },
      {
        title: 'Automate',
        desc: 'Build, integrate, and test against live systems in a staged rollout.',
      },
      {
        title: 'Operate',
        desc: 'Monitor throughput, exceptions, and ROI with continuous tuning.',
      },
    ],
    outcomes: [
      { label: 'Manual effort eliminated', value: '82%' },
      { label: 'Avg. processing time', value: '−91%' },
      { label: 'Error rate', value: '0.3%' },
      { label: 'Workflows automated', value: '560+' },
    ],
    faqs: [
      {
        q: 'How do you handle processes that need human judgment?',
        a: 'Every workflow includes configurable exception queues with context-rich review screens, so humans handle only the edge cases — with full audit trails.',
      },
      {
        q: 'Can you automate across legacy systems without APIs?',
        a: 'Yes. We combine RPA, screen scraping, database connectors, and custom adapters to bridge legacy systems that lack modern APIs.',
      },
      {
        q: 'What does pricing look like?',
        a: 'Engagements are scoped per workflow or as a platform retainer. We provide ROI modeling upfront so you see payback before we build.',
      },
    ],
  },
  {
    slug: 'embedded-systems',
    title: 'Embedded Systems',
    tagline: 'Firmware and hardware that run the physical world.',
    icon: CircuitBoard,
    short:
      'Low-power, real-time firmware and board-level engineering for devices that must never fail.',
    overview:
      'We design embedded systems from silicon to firmware — RTOS-based real-time control, low-power edge AI, secure boot, and over-the-air update infrastructure. Our embedded work powers industrial controllers, medical devices, and autonomous platforms where reliability is non-negotiable.',
    capabilities: [
      'RTOS-based real-time firmware',
      'Low-power edge AI deployment',
      'Secure boot & TPM integration',
      'OTA update infrastructure',
      'Board bring-up & driver development',
      'Safety-critical certification support',
    ],
    stack: ['Zephyr', 'FreeRTOS', 'Rust', 'C/C++', 'PlatformIO', 'Yocto'],
    process: [
      {
        title: 'Architect',
        desc: 'Select silicon, define the partition between hardware and software, and plan the update path.',
      },
      {
        title: 'Bring up',
        desc: 'Boot the board, validate peripherals, and stand up the toolchain and CI.',
      },
      {
        title: 'Harden',
        desc: 'Add secure boot, fault tolerance, and OTA with rollback and staged rollout.',
      },
      {
        title: 'Certify',
        desc: 'Support safety and regulatory certification with documented evidence.',
      },
    ],
    outcomes: [
      { label: 'Firmware uptime', value: '99.99%' },
      { label: 'Power draw', value: '−38%' },
      { label: 'OTA success rate', value: '99.8%' },
      { label: 'Devices in field', value: '2.1M+' },
    ],
    faqs: [
      {
        q: 'Do you work on safety-critical embedded systems?',
        a: 'Yes. We have experience supporting IEC 61508, ISO 26262, and IEC 62304 certification efforts with documented requirements, traceability, and test evidence.',
      },
      {
        q: 'Can you support our existing hardware platform?',
        a: 'We routinely inherit existing board designs and codebases — auditing, hardening, and extending them without a full redesign where possible.',
      },
      {
        q: 'Do you offer long-term firmware maintenance?',
        a: 'Yes. We offer sustained maintenance contracts covering security patches, dependency updates, and feature work on shipped devices.',
      },
    ],
  },
  {
    slug: 'iot',
    title: 'IoT',
    tagline: 'Connected devices and data at planetary scale.',
    icon: Radio,
    short:
      'End-to-end IoT platforms — from device firmware to cloud ingestion, analytics, and dashboards.',
    overview:
      'We build IoT systems that scale from hundreds to millions of devices. Our practice covers device connectivity, secure provisioning, time-series ingestion, edge analytics, and the dashboards your operators actually want to use.',
    capabilities: [
      'Device provisioning & identity',
      'MQTT & LoRaWAN connectivity',
      'Time-series ingestion & storage',
      'Edge analytics & filtering',
      'Real-time alerting & dashboards',
      'Fleet management & OTA',
    ],
    stack: ['MQTT', 'LoRaWAN', 'InfluxDB', 'TimescaleDB', 'Grafana', 'AWS IoT'],
    process: [
      {
        title: 'Connect',
        desc: 'Design the connectivity stack — protocol, network, and security model for your environment.',
      },
      {
        title: 'Ingest',
        desc: 'Stand up scalable ingestion with buffering, dedup, and schema evolution.',
      },
      {
        title: 'Analyze',
        desc: 'Build edge and cloud analytics pipelines with alerts and historical query.',
      },
      {
        title: 'Visualize',
        desc: 'Deliver operator dashboards and APIs tailored to each stakeholder.',
      },
    ],
    outcomes: [
      { label: 'Devices connected', value: '5M+' },
      { label: 'Messages / day', value: '1.2B' },
      { label: 'Ingestion latency', value: '<200ms' },
      { label: 'Downtime / year', value: '<8min' },
    ],
    faqs: [
      {
        q: 'How do you secure device identity at scale?',
        a: 'We use per-device cryptographic identities with secure provisioning, certificate rotation, and revocation — no shared credentials, ever.',
      },
      {
        q: 'Can you handle intermittent or low-bandwidth connectivity?',
        a: 'Yes. Our edge agents buffer, compress, and retry intelligently, syncing when connectivity returns without data loss.',
      },
      {
        q: 'Which clouds do you support?',
        a: 'AWS, Azure, GCP, and on-premise. We pick the right platform for your scale, compliance, and cost profile.',
      },
    ],
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    tagline: 'Scalable, resilient infrastructure for every workload.',
    icon: Cloud,
    short:
      'Cloud architecture, migration, and platform engineering built for scale, cost efficiency, and reliability.',
    overview:
      'We design and operate cloud platforms that scale — from greenfield architecture to complex migrations and platform engineering. Our cloud practice emphasizes infrastructure as code, observability, and cost discipline so your platform scales without surprises.',
    capabilities: [
      'Multi-cloud architecture & migration',
      'Kubernetes platform engineering',
      'Infrastructure as code',
      'Observability & SRE practices',
      'Cost optimization & FinOps',
      'Disaster recovery & multi-region',
    ],
    stack: ['Terraform', 'Kubernetes', 'ArgoCD', 'Crossplane', 'Datadog', 'Grafana'],
    process: [
      {
        title: 'Assess',
        desc: 'Audit current state, workloads, and costs to define the target architecture.',
      },
      {
        title: 'Design',
        desc: 'Architect for scale, resilience, and cost with IaC and golden paths.',
      },
      {
        title: 'Migrate',
        desc: 'Move workloads with zero-downtime cutover and rollback safety.',
      },
      {
        title: 'Operate',
        desc: 'Run SRE practices, FinOps reviews, and continuous platform improvement.',
      },
    ],
    outcomes: [
      { label: 'Avg. cost savings', value: '−44%' },
      { label: 'Deployment frequency', value: '12×/day' },
      { label: 'MTTR', value: '−72%' },
      { label: 'Uptime SLA achieved', value: '99.99%' },
    ],
    faqs: [
      {
        q: 'Can you help us go multi-cloud?',
        a: 'Yes. We design portable architectures with Kubernetes, IaC, and abstracted data layers so you can run across AWS, Azure, and GCP without lock-in.',
      },
      {
        q: 'Do you offer ongoing SRE support?',
        a: 'We provide embedded SRE and platform engineering on a retainer basis, with on-call coverage and quarterly reliability reviews.',
      },
      {
        q: 'How do you control cloud spend?',
        a: 'We implement FinOps from day one — right-sizing, savings plans, autoscaling, and quarterly cost reviews tied to unit economics.',
      },
    ],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    tagline: 'High-performance web platforms that convert.',
    icon: Code2,
    short:
      'Next-gen web applications with sub-second loads, flawless UX, and scalable backends.',
    overview:
      'We build web platforms that feel instant. From marketing sites to complex SaaS dashboards, our web practice combines modern frameworks, edge rendering, and thoughtful design to ship products users love and that scale with your business.',
    capabilities: [
      'Next.js & React architecture',
      'Edge rendering & CDN strategy',
      'Design systems & component libraries',
      'Real-time collaboration features',
      'Headless CMS integration',
      'Performance & Core Web Vitals',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'tRPC', 'Postgres'],
    process: [
      {
        title: 'Discover',
        desc: 'Define user journeys, success metrics, and the technical envelope.',
      },
      {
        title: 'Design',
        desc: 'Prototype, validate, and build a production design system.',
      },
      {
        title: 'Build',
        desc: 'Ship in vertical slices with weekly demos and continuous deployment.',
      },
      {
        title: 'Scale',
        desc: 'Optimize performance, observability, and conversion with real data.',
      },
    ],
    outcomes: [
      { label: 'Avg. Lighthouse score', value: '98' },
      { label: 'Time to interactive', value: '0.8s' },
      { label: 'Conversion lift', value: '+27%' },
      { label: 'Apps shipped', value: '90+' },
    ],
    faqs: [
      {
        q: 'Do you work with existing design systems?',
        a: 'Absolutely. We extend your existing tokens and components, and can audit and refactor systems that have grown unwieldy.',
      },
      {
        q: 'Can you take over an existing codebase?',
        a: 'Yes. We conduct a code audit, document the architecture, and ramp up without disrupting ongoing work.',
      },
      {
        q: 'Do you support after launch?',
        a: 'We offer maintenance and growth retainers covering bug fixes, performance, and feature work with clear SLAs.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    tagline: 'Native-quality apps for iOS, Android, and beyond.',
    icon: Smartphone,
    short:
      'Cross-platform and native mobile apps with offline-first sync and buttery performance.',
    overview:
      'We build mobile apps that feel native on every platform. Our practice covers React Native and native development, offline-first data sync, push, and the backend services that keep mobile products fast and reliable at scale.',
    capabilities: [
      'React Native & native iOS/Android',
      'Offline-first data synchronization',
      'Push notifications & deep linking',
      'App Store & Play Store strategy',
      'Mobile CI/CD pipelines',
      'In-app analytics & experimentation',
    ],
    stack: ['React Native', 'Swift', 'Kotlin', 'Expo', 'Firebase', 'Realm'],
    process: [
      {
        title: 'Define',
        desc: 'Map user flows, platform priorities, and offline requirements.',
      },
      {
        title: 'Design',
        desc: 'Craft platform-aware UX with shared design tokens and native patterns.',
      },
      {
        title: 'Build',
        desc: 'Ship weekly builds with feature flags and over-the-air updates.',
      },
      {
        title: 'Launch',
        desc: 'Manage store submissions, rollout, and post-launch iteration.',
      },
    ],
    outcomes: [
      { label: 'Avg. app store rating', value: '4.8' },
      { label: 'Cold start time', value: '1.1s' },
      { label: 'Crash-free sessions', value: '99.9%' },
      { label: 'Apps published', value: '45+' },
    ],
    faqs: [
      {
        q: 'React Native or native — how do you decide?',
        a: 'We recommend based on your team, timeline, and performance needs. Most business apps ship faster in React Native; performance-critical apps may warrant native.',
      },
      {
        q: 'Can you handle offline-first requirements?',
        a: 'Yes. We build robust local data layers with conflict resolution and background sync for field-use scenarios.',
      },
      {
        q: 'Do you handle store submissions?',
        a: 'We manage the full submission process — assets, metadata, review responses, and phased rollout.',
      },
    ],
  },
  {
    slug: 'research-development',
    title: 'Research & Development',
    tagline: 'De-risk the future with applied research.',
    icon: FlaskConical,
    short:
      'Applied R&D that turns emerging science into shippable products — prototyping, patents, and proofs of concept.',
    overview:
      'Our R&D practice takes you from whiteboard to working prototype. We conduct applied research, build proofs of concept, file patents, and transition novel technology into production — bridging the gap between academic research and commercial product.',
    capabilities: [
      'Applied research & prototyping',
      'Proof of concept development',
      'Patent drafting & IP strategy',
      'Technology roadmapping',
      'Academic & lab partnerships',
      'Innovation lab operations',
    ],
    stack: ['Python', 'JAX', 'WandB', 'LaTeX', 'Patent DBs', 'Prototyping'],
    process: [
      {
        title: 'Explore',
        desc: 'Survey the state of the art and identify viable research directions.',
      },
      {
        title: 'Prototype',
        desc: 'Build fast, throwaway proofs of concept to test core hypotheses.',
      },
      {
        title: 'Validate',
        desc: 'Run structured experiments with rigorous baselines and metrics.',
      },
      {
        title: 'Transition',
        desc: 'Hand off to product engineering with documentation and IP protection.',
      },
    ],
    outcomes: [
      { label: 'Patents filed', value: '38' },
      { label: 'Papers published', value: '52' },
      { label: 'PoCs → products', value: '74%' },
      { label: 'Active R&D partners', value: '12' },
    ],
    faqs: [
      {
        q: 'Do you file patents for clients?',
        a: 'We work with your IP counsel to draft technical disclosures and support patent applications arising from joint R&D, with clear ownership terms upfront.',
      },
      {
        q: 'Can you partner with our university research lab?',
        a: 'Yes. We routinely collaborate with academic labs, translating peer-reviewed research into commercial prototypes.',
      },
      {
        q: 'How do you measure R&D success?',
        a: 'Every R&D engagement defines success metrics at the start — a benchmark to beat, a PoC to demonstrate, or a patent to file — with clear go/no-go gates.',
      },
    ],
  },
  {
    slug: 'industrial-consulting',
    title: 'Industrial Consulting',
    tagline: 'Strategy and execution for industrial transformation.',
    icon: Factory,
    short:
      'Digital transformation strategy, Industry 4.0 roadmaps, and operational consulting for manufacturers.',
    overview:
      'We help industrial operators navigate digital transformation end to end — from strategy and roadmap to implementation and change management. Our consultants blend deep technical expertise with shop-floor reality to deliver transformations that stick.',
    capabilities: [
      'Industry 4.0 strategy & roadmap',
      'Digital transformation assessment',
      'Operational technology integration',
      'Lean & continuous improvement',
      'Workforce upskilling programs',
      'Vendor selection & governance',
    ],
    stack: ['Value Stream Mapping', 'MES', 'SCADA', 'OPC UA', 'Lean Six Sigma'],
    process: [
      {
        title: 'Diagnose',
        desc: 'Assess current state — operations, technology, and culture — against benchmarks.',
      },
      {
        title: 'Strategize',
        desc: 'Define the transformation roadmap with phased value and risk.',
      },
      {
        title: 'Execute',
        desc: 'Deliver quick wins while building toward the target state in waves.',
      },
      {
        title: 'Sustain',
        desc: 'Embed change with training, governance, and continuous improvement.',
      },
    ],
    outcomes: [
      { label: 'OEE improvement', value: '+22%' },
      { label: 'Operating cost', value: '−19%' },
      { label: 'Time-to-value', value: '12 wks' },
      { label: 'Transformation programs', value: '40+' },
    ],
    faqs: [
      {
        q: 'Do you only consult, or do you also implement?',
        a: 'Both. We are unique in that our consulting team is backed by full engineering delivery — strategy doesn\'t stall at the slide deck.',
      },
      {
        q: 'Which industries do you specialize in?',
        a: 'Manufacturing, energy, logistics, agriculture, and infrastructure. We bring benchmarks and patterns from across heavy industry.',
      },
      {
        q: 'How do you ensure transformations stick?',
        a: 'We co-create with your teams, invest in upskilling, and establish governance and KPIs so improvement continues after we leave.',
      },
    ],
  },
];

export const servicesMega = services.map(({ slug, title, tagline, icon }) => ({
  slug,
  title,
  tagline,
  icon,
}));

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
