export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: 'AI' | 'Robotics' | 'Automation' | 'Industry Insights';
  author: string;
  date: string;
  readTime: string;
  image: string;
  content: { heading?: string; body: string }[];
};

const img = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const posts: BlogPost[] = [
  {
    slug: 'the-end-of-inspection-as-usual',
    title: 'The End of Inspection as Usual',
    excerpt:
      'Why rule-based machine vision is finally giving way to learning-based systems — and what it means for quality organizations.',
    category: 'Industry Insights',
    author: 'Dr. Priya Raman',
    date: '2024-11-18',
    readTime: '8 min',
    image: img('3825529'),
    content: [
      {
        body: 'For thirty years, factory inspection meant hand-tuned rule-based vision systems — fragile, narrow, and expensive to maintain. Every new defect class meant another engineer on a ladder tweaking thresholds. That era is ending.',
      },
      {
        heading: 'Why rules finally broke',
        body: 'Modern manufacturing defects are subtle and variable. A hairline crack in a turbine blade casting looks different under every lighting condition and at every angle. Rule-based systems, by definition, can only catch what you knew to look for. Learning-based systems catch what you didn\'t.',
      },
      {
        heading: 'The economics flipped',
        body: 'Two things changed the calculus. First, labeled data became cheap thanks to active learning — you label only the examples the model is uncertain about. Second, edge inference became fast enough to run neural nets at line speed on commodity hardware. The combination means a vision system you can retrain in an afternoon and deploy by tomorrow.',
      },
      {
        heading: 'What quality organizations should do now',
        body: 'Treat inspection as a data product, not a static fixture. Instrument your lines, capture everything, and build the muscle to retrain on edge cases. The quality teams that win the next decade will be the ones that treat their defect data as a strategic asset — because it is.',
      },
      {
        body: 'At Technike we\'ve shipped 340+ vision systems across aerospace, automotive, and electronics. The pattern is the same everywhere: the first model is good, the fiftieth retrain is extraordinary. The compounding is the point.',
      },
    ],
  },
  {
    slug: 'sim-to-real-is-not-a-buzzword',
    title: 'Sim-to-Real Is Not a Buzzword',
    excerpt:
      'How high-fidelity simulation de-risks robotics deployments — and the common mistakes teams make on the way.',
    category: 'Robotics',
    author: 'Jonas Berg',
    date: '2024-10-22',
    readTime: '10 min',
    image: img('4488649'),
    content: [
      {
        body: 'Every robotics team talks about sim-to-real. Few do it well. The gap between a robot that looks great in simulation and one that works on your floor is where most autonomy projects die.',
      },
      {
        heading: 'Simulation is about finding failures, not proving success',
        body: 'The most common mistake is using simulation to confirm your robot works. The right use of simulation is to find every way it can fail — without breaking anything expensive. You build a digital twin not to celebrate, but to stress-test.',
      },
      {
        heading: 'Fidelity lives in the failure modes',
        body: 'A simulation that perfectly renders a robot picking a box is useless if it doesn\'t model sensor noise, latency, friction variation, and the box being slightly wet. Fidelity isn\'t about pretty graphics — it\'s about faithfully reproducing the failure modes that matter.',
      },
      {
        heading: 'The pipeline that actually works',
        body: 'We train in simulation, validate on a small physical cell, and only then scale to the fleet. Every real-world failure gets logged, reproduced in sim, fixed, and re-validated before the OTA rollout. This loop — real failure to sim to fix to fleet — is what makes autonomy safe to ship.',
      },
      {
        body: 'When Vellum Logistics deployed 180 AMRs with us, every behavior was validated in a digital twin of their DC first. The day we cut over, zero collisions, zero downtime. That\'s what sim-to-real is for.',
      },
    ],
  },
  {
    slug: 'predictive-maintenance-actually-works',
    title: 'Predictive Maintenance Actually Works Now',
    excerpt:
      'For decades predictive maintenance over-promised and under-delivered. Here\'s what changed — and how to get it right.',
    category: 'AI',
    author: 'Marcus Chen',
    date: '2024-09-30',
    readTime: '7 min',
    image: img('4148374'),
    content: [
      {
        body: 'Predictive maintenance has been five years away for twenty years. The sensors were there, the analytics weren\'t. That has finally changed, and the results are quietly transforming heavy industry.',
      },
      {
        heading: 'The old approach was statistical, not predictive',
        body: 'Classic condition monitoring set thresholds on vibration or temperature. It caught failures that were already happening. What it couldn\'t do was tell you a bearing would fail in 14 days while it still felt fine. That requires learning the trajectory of degradation, not just the endpoint.',
      },
      {
        heading: 'What changed: models that learn degradation curves',
        body: 'Modern ML models — especially survival analysis and sequence models — can learn degradation trajectories from years of sensor history. Feed them enough labeled failures and they predict time-to-failure with useful lead time. At Northwind Energy we now warn technicians 5 to 21 days before failure across 2,400 turbines.',
      },
      {
        heading: 'The unsexy part that matters',
        body: 'The model is 20% of the work. The other 80% is data quality, feature engineering, drift detection, and retraining. The teams that succeed treat predictive maintenance as a product with an owner, not a one-off data science project.',
      },
      {
        body: 'Northwind saved $11.4M in a year. The lesson isn\'t that the algorithm is magic — it\'s that the discipline of operating it as a living system is what unlocks the value.',
      },
    ],
  },
  {
    slug: 'the-automation-imperative',
    title: 'The Automation Imperative',
    excerpt:
      'Why automation is no longer a cost-cutting exercise but a survival strategy — and how to approach it without breaking your organization.',
    category: 'Automation',
    author: 'Amara Okafor',
    date: '2024-08-14',
    readTime: '6 min',
    image: img('325229'),
    content: [
      {
        body: 'For most of the last decade, automation was framed as cost reduction. That framing is now dangerously incomplete. Automation has become a survival strategy — the question is no longer whether, but how fast and how well.',
      },
      {
        heading: 'Capacity, not just cost',
        body: 'The organizations winning right now aren\'t automating to cut headcount — they\'re automating to unlock capacity their people can\'t scale to. Atlas Financial didn\'t fire loan officers; they redeployed them to complex cases the automation surfaces. Throughput went up, and so did job satisfaction.',
      },
      {
        heading: 'Start with the exception, not the happy path',
        body: 'Most automation projects fail because teams automate the easy 80% and ignore the hard 20% that actually breaks in production. Design the exception flow first. Where does a human step in? With what context? How is it audited? Get that right and the happy path takes care of itself.',
      },
      {
        heading: 'Auditability is the moat',
        body: 'In regulated industries the audit trail isn\'t a nice-to-have — it\'s the product. Atlas Financial\'s automation shipped with immutable logging from day one, and their next audit was the first in memory with zero findings. That\'s the real ROI.',
      },
      {
        body: 'Automation done well makes your people more valuable, not less. The organizations that understand this will pull ahead. The ones that treat it as headcount reduction will find their best people leaving for the ones that do.',
      },
    ],
  },
  {
    slug: 'edge-ai-on-a-microcontroller',
    title: 'Edge AI on a Microcontroller',
    excerpt:
      'How we run arrhythmia detection in 12 milliseconds on a Cortex-M7 — and the engineering choices that made it possible.',
    category: 'AI',
    author: 'Hiroshi Tanaka',
    date: '2024-07-02',
    readTime: '9 min',
    image: img('263343'),
    content: [
      {
        body: 'Running neural networks on microcontrollers used to be a research curiosity. It is now a production discipline — and for medical devices, a regulatory one. Here\'s how we run arrhythmia detection on a Cortex-M7 in 12ms.',
      },
      {
        heading: 'The constraints define the architecture',
        body: 'A portable cardiac monitor runs on a coin cell for years, fits in a pocket, and must clear IEC 62304. That means no GPU, no OS in the conventional sense, and every joule and every byte is accounted for. The model architecture is chosen as much for the silicon budget as for accuracy.',
      },
      {
        heading: 'Quantization is where the magic is',
        body: 'We trained in float32, then quantized to int8 with quantization-aware training. The accuracy drop was 0.4 percentage points — acceptable for the 8× latency and 4× power improvement. Aggressive pruning removed 60% of weights with no measurable accuracy loss.',
      },
      {
        heading: 'The firmware matters as much as the model',
        body: 'A Zephyr RTOS schedule that prioritizes inference, secure boot that doesn\'t add boot-time latency, and an OTA pipeline that can patch the model without bricking a device in the field. The model is 30% of the work. The rest is making it live reliably on a tiny machine for years.',
      },
      {
        body: 'Pulse Diagnostics\' monitor cleared regulators and has run flawlessly in the field for 18 months. Edge AI on a microcontroller isn\'t a demo anymore — it\'s a product category, and the engineering discipline to ship it safely is rare.',
      },
    ],
  },
  {
    slug: 'why-industry-4-0-stalled-and-how-to-unstick-it',
    title: 'Why Industry 4.0 Stalled — and How to Unstick It',
    excerpt:
      'Most factories bought the buzzword and stalled on the execution. A field guide to getting digital transformation past the pilot stage.',
    category: 'Industry Insights',
    author: 'Hiroshi Tanaka',
    date: '2024-05-19',
    readTime: '11 min',
    image: img('2079438'),
    content: [
      {
        body: 'Industry 4.0 was supposed to transform manufacturing. Instead, most plants ran a few pilots, printed some dashboards, and stalled. The technology wasn\'t the problem. The approach was.',
      },
      {
        heading: 'The pilot trap',
        body: 'The classic failure: a high-profile pilot in one corner of one plant, celebrated in a press release, never scaled. Pilots that don\'t have a path to production are theater. Every transformation we run starts with the question: what does the rollout to plant seven look like? If you can\'t answer that, don\'t start.',
      },
      {
        heading: 'OT is the real work',
        body: 'The sexy part of Industry 4.0 is the cloud and the AI. The hard part is the operational technology — the PLCs, the SCADA, the decades of bespoke integrations. Until you build a sane OT integration layer (we use OPC UA), every cloud project drowns in custom connectors.',
      },
      {
        heading: 'Operators are the users',
        body: 'The most overlooked stakeholder is the shift operator. If your dashboards and tools don\'t make their job easier, they\'ll work around your transformation and it will fail. We co-design with operators, train them, and measure adoption. At Hanse Steel we upskilled 400 operators — that\'s why the OEE lift stuck.',
      },
      {
        heading: 'Quick wins fund the long game',
        body: 'A 14-month transformation is a hard sell. A 12-week quick win that pays for the next phase isn\'t. We always deliver measurable value in the first quarter — usually automated shift handovers or OEE visibility — and use that credibility to fund the deeper work.',
      },
      {
        body: 'Hanse Steel lifted OEE by 22 points in 14 months. The technology was the easy part. The discipline of sequencing, OT integration, and operator adoption was the hard part — and the part most consultancies skip.',
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export const blogCategories = [
  'All',
  'AI',
  'Robotics',
  'Automation',
  'Industry Insights',
] as const;
