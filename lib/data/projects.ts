export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  tags: string[];
  image: string;
};

const img = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const projects: Project[] = [
  {
    slug: 'autonomous-warehouse-fleet',
    title: 'Autonomous Warehouse Fleet',
    client: 'Vellum Logistics',
    industry: 'Logistics',
    service: 'Robotics',
    year: '2024',
    summary:
      'Deployed a fleet of 180 autonomous mobile robots across a 1.2M sq ft distribution center with zero-downtime cutover.',
    challenge:
      'Vellum ran a high-SKU fulfillment operation with manual cart picking that couldn\'t keep up with peak demand. Labor costs were rising 18% YoY and throughput targets were slipping. They needed autonomy without halting operations.',
    solution:
      'We deployed Kepler-powered AMRs with a fleet coordination layer, integrating with their WMS for dynamic task allocation. A sim-to-real pipeline validated behavior on a digital twin before a single robot touched the floor, and a phased rollout kept the facility running throughout.',
    results: [
      { label: 'Throughput increase', value: '+38%' },
      { label: 'Labor cost reduction', value: '−31%' },
      { label: 'Pick accuracy', value: '99.7%' },
      { label: 'ROI achieved', value: '9 months' },
    ],
    tags: ['Robotics', 'Fleet Coordination', 'WMS Integration', 'Sim-to-Real'],
    image: img('4488649'),
  },
  {
    slug: 'vision-based-defect-inspection',
    title: 'Vision-Based Defect Inspection',
    client: 'Meridian Aerospace',
    industry: 'Aerospace Manufacturing',
    service: 'Computer Vision',
    year: '2024',
    summary:
      'Replaced manual inspection of turbine blade castings with a Helix Vision system catching 99.4% of defects.',
    challenge:
      'Meridian inspected every turbine blade by hand — a slow, inconsistent process that created a bottleneck and let defects slip through to assembly. They needed consistent, auditable inspection at line speed.',
    solution:
      'We designed a custom imaging cell with controlled lighting and multi-angle capture, trained a segmentation model on 40,000 labeled images with active learning, and deployed to Jetson Orin edge hardware with full traceability into their MES.',
    results: [
      { label: 'Defect detection', value: '99.4%' },
      { label: 'Inspection time', value: '−74%' },
      { label: 'Escaped defects', value: '−96%' },
      { label: 'Audit prep time', value: '−88%' },
    ],
    tags: ['Computer Vision', 'Edge AI', 'Aerospace', 'Quality'],
    image: img('3825529'),
  },
  {
    slug: 'predictive-maintenance-platform',
    title: 'Predictive Maintenance Platform',
    client: 'Northwind Energy',
    industry: 'Energy',
    service: 'Machine Learning',
    year: '2023',
    summary:
      'Built a predictive maintenance platform across 2,400 wind turbines that cut unplanned downtime by 41%.',
    challenge:
      'Northwind operated 2,400 turbines with time-based maintenance that either over-serviced healthy machines or missed failures entirely. Unplanned outages cost an average of $48K per incident.',
    solution:
      'We ingested SCADA and vibration data into Atlas IoT, built forecasting models for 14 failure modes, and deployed Forge ML pipelines that retrain weekly. Field technicians now receive ranked work orders 5-21 days before predicted failure.',
    results: [
      { label: 'Unplanned downtime', value: '−41%' },
      { label: 'Maintenance cost', value: '−23%' },
      { label: 'Lead time to failure', value: '5-21 days' },
      { label: 'Annual savings', value: '$11.4M' },
    ],
    tags: ['Machine Learning', 'IoT', 'Energy', 'Predictive Maintenance'],
    image: img('4148374'),
  },
  {
    slug: 'intelligent-document-processing',
    title: 'Intelligent Document Processing',
    client: 'Atlas Financial',
    industry: 'Financial Services',
    service: 'Automation',
    year: '2024',
    summary:
      'Automated loan document processing for a top-20 bank, cutting cycle time from 3 days to 22 minutes.',
    challenge:
      'Atlas Financial processed 12,000 loan applications per week with manual document review — slow, inconsistent, and a constant compliance headache. They needed automation without sacrificing accuracy or auditability.',
    solution:
      'We built a Nimbus Orchestrator workflow combining LLM-based extraction, rule validation, and human exception queues. The system classifies, extracts, and validates 240 document types with full audit trails and per-field confidence scoring.',
    results: [
      { label: 'Cycle time', value: '3 days → 22 min' },
      { label: 'Manual effort', value: '−82%' },
      { label: 'Error rate', value: '0.3%' },
      { label: 'Audit findings', value: '0' },
    ],
    tags: ['Automation', 'AI', 'Financial Services', 'Compliance'],
    image: img('325229'),
  },
  {
    slug: 'smart-factory-transformation',
    title: 'Smart Factory Transformation',
    client: 'Hanse Steel',
    industry: 'Heavy Manufacturing',
    service: 'Industrial Consulting',
    year: '2023',
    summary:
      'Led an Industry 4.0 transformation across three steel plants, lifting OEE by 22 points in 14 months.',
    challenge:
      'Hanse Steel ran three legacy plants with siloed OT systems, paper-based reporting, and OEE stuck at 58%. Leadership wanted a digital transformation but didn\'t know where to start without disrupting production.',
    solution:
      'We ran a 12-week diagnostic, defined a phased roadmap, and delivered quick wins first — OEE dashboards, automated shift handovers, and predictive mill scheduling. We then modernized OT integration with an OPC UA backbone and trained 400 operators.',
    results: [
      { label: 'OEE lift', value: '+22 pts' },
      { label: 'Operating cost', value: '−19%' },
      { label: 'Operators upskilled', value: '400' },
      { label: 'Time to first value', value: '12 weeks' },
    ],
    tags: ['Industry 4.0', 'Manufacturing', 'OT Integration', 'OEE'],
    image: img('2079438'),
  },
  {
    slug: 'edge-ai-medical-device',
    title: 'Edge AI Medical Device',
    client: 'Pulse Diagnostics',
    industry: 'Medical Devices',
    service: 'Embedded Systems',
    year: '2024',
    summary:
      'Engineered the firmware and edge AI stack for a portable cardiac monitor cleared by regulators.',
    challenge:
      'Pulse Diagnostics needed a portable ECG monitor that ran arrhythmia detection on-device, with multi-year battery life and a regulatory-grade audit trail — on a tight silicon budget.',
    solution:
      'We architected a Zephyr RTOS firmware with secure boot via Sentinel Edge, deployed a quantized CNN that runs inference in 12ms on a Cortex-M7, and built an OTA pipeline with A/B rollback. We supported their IEC 62304 submission with full traceability.',
    results: [
      { label: 'Inference on MCU', value: '12 ms' },
      { label: 'Battery life', value: '4.2 years' },
      { label: 'OTA success', value: '99.8%' },
      { label: 'Regulatory clearance', value: 'Granted' },
    ],
    tags: ['Embedded', 'Edge AI', 'Medical', 'Regulatory'],
    image: img('263343'),
  },
];

export const industries = [
  'Manufacturing',
  'Logistics',
  'Energy',
  'Aerospace',
  'Financial Services',
  'Healthcare',
  'Agriculture',
  'Retail',
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
