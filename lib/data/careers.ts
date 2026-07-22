export type Job = {
  slug: string;
  title: string;
  team: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Contract';
  remote: boolean;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
};

export const jobs: Job[] = [
  {
    slug: 'senior-robotics-engineer',
    title: 'Senior Robotics Engineer',
    team: 'Robotics',
    location: 'San Francisco, CA',
    type: 'Full-time',
    remote: false,
    description:
      'Join the team building the Kepler Robotics SDK and the autonomy stacks that power fleets of robots in the field. You will own perception and planning components end to end, from simulation to production.',
    responsibilities: [
      'Design and ship perception and planning modules in ROS 2',
      'Build and maintain high-fidelity simulations in Isaac Sim',
      'Run sim-to-real validation loops and own field deployment',
      'Collaborate with hardware, firmware, and ML teams',
      'Mentor engineers and raise the bar for robotics engineering',
    ],
    requirements: [
      '5+ years building robotics software in production',
      'Deep experience with ROS 2, perception, and motion planning',
      'Strong C++ and Python; comfort with CUDA a plus',
      'Experience taking robots from prototype to field deployment',
    ],
    niceToHave: [
      'Experience with MoveIt 2 / Nav2',
      'Background in sim-to-real and domain randomization',
      'Contributions to open-source robotics projects',
    ],
  },
  {
    slug: 'ml-platform-engineer',
    title: 'ML Platform Engineer',
    team: 'Machine Learning',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    remote: true,
    description:
      'Build the Forge ML platform that takes models from notebook to reliable production. You will own the orchestration, feature store, and deployment infrastructure used by every ML team at Technike.',
    responsibilities: [
      'Design and operate ML pipelines on Kubernetes',
      'Build and maintain feature stores and model registries',
      'Implement drift detection, alerting, and automated retraining',
      'Own canary, shadow, and A/B deployment infrastructure',
      'Partner with ML engineers to improve velocity and reliability',
    ],
    requirements: [
      '4+ years building ML or data platforms in production',
      'Strong Kubernetes, Terraform, and Python skills',
      'Experience with MLflow, Kubeflow, or equivalent',
      'Solid understanding of MLOps best practices',
    ],
    niceToHave: [
      'Experience with Feast or Tecton',
      'Background in distributed systems',
      'Familiarity with cost optimization at scale',
    ],
  },
  {
    slug: 'computer-vision-researcher',
    title: 'Computer Vision Researcher',
    team: 'Research & Development',
    location: 'San Francisco, CA',
    type: 'Full-time',
    remote: false,
    description:
      'Conduct applied research in computer vision that transitions into production vision systems. You will publish, file patents, and ship — bridging academic research and commercial product.',
    responsibilities: [
      'Conduct applied research in detection, segmentation, and 3D vision',
      'Publish in top-tier venues (CVPR, ICCV, ECCV)',
      'Prototype and validate ideas with rigorous experiments',
      'Collaborate with product engineering to transition research',
      'Support patent drafting with technical disclosures',
    ],
    requirements: [
      'PhD in computer vision or related field, or equivalent experience',
      'Strong publication record in top venues',
      'Expertise in PyTorch and modern CV architectures',
      'Ability to ship research into production systems',
    ],
    niceToHave: [
      'Experience with edge deployment and model optimization',
      'Background in industrial or medical vision applications',
      'Open-source contributions to the CV community',
    ],
  },
  {
    slug: 'embedded-firmware-engineer',
    title: 'Embedded Firmware Engineer',
    team: 'Embedded Systems',
    location: 'Remote (US)',
    type: 'Full-time',
    remote: true,
    description:
      'Engineer the firmware that runs millions of devices in the field. You will work on RTOS-based systems, secure boot, OTA, and edge AI deployment for safety-critical products.',
    responsibilities: [
      'Develop RTOS-based firmware in C and Rust',
      'Implement secure boot, signed OTA, and runtime attestation',
      'Bring up new board designs and write production drivers',
      'Optimize for power, latency, and reliability',
      'Support safety certification with documented evidence',
    ],
    requirements: [
      '4+ years writing production embedded firmware',
      'Deep experience with ARM Cortex-M / A and RTOS',
      'Strong C; Rust experience a plus',
      'Experience with secure boot and OTA at scale',
    ],
    niceToHave: [
      'Experience with safety-critical certification (IEC 61508, ISO 26262)',
      'Background deploying neural networks on microcontrollers',
      'Familiarity with Zephyr or FreeRTOS internals',
    ],
  },
  {
    slug: 'cloud-platform-engineer',
    title: 'Cloud Platform Engineer',
    team: 'Cloud Solutions',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    remote: true,
    description:
      'Build and operate the cloud platforms that run our products at scale. You will own Kubernetes platform engineering, IaC, and observability across multi-cloud environments.',
    responsibilities: [
      'Design and operate Kubernetes platforms with golden paths',
      'Build reusable IaC modules and internal developer platforms',
      'Implement observability, SRE practices, and incident response',
      'Drive cost optimization and FinOps across workloads',
      'Partner with product teams on reliability and scale',
    ],
    requirements: [
      '4+ years building cloud platforms in production',
      'Expert Kubernetes, Terraform, and one major cloud',
      'Strong SRE and observability experience',
      'Experience operating multi-region, high-availability systems',
    ],
    niceToHave: [
      'Experience with Crossplane or platform engineering',
      'Background in FinOps and cost optimization',
      'Familiarity with multi-cloud architectures',
    ],
  },
  {
    slug: 'robotics-intern',
    title: 'Robotics Engineering Intern',
    team: 'Robotics',
    location: 'San Francisco, CA',
    type: 'Internship',
    remote: false,
    description:
      'A 12-week internship for students passionate about autonomous machines. You will work on a real Kepler feature, mentored by senior engineers, and ship to simulation or hardware.',
    responsibilities: [
      'Build a feature for the Kepler Robotics SDK',
      'Validate your work in simulation and on hardware',
      'Present your work at the end of the internship',
      'Collaborate with mentors and the broader robotics team',
    ],
    requirements: [
      'Enrolled in a CS, EE, or robotics degree program',
      'Coursework or projects in robotics, perception, or control',
      'Proficiency in Python and C++',
      'Curiosity and a bias toward building',
    ],
    niceToHave: [
      'Experience with ROS / ROS 2',
      'Personal robotics or autonomous projects',
    ],
  },
  {
    slug: 'ai-research-intern',
    title: 'AI Research Intern',
    team: 'Research & Development',
    location: 'San Francisco, CA',
    type: 'Internship',
    remote: false,
    description:
      'A 12-week research internship working on applied AI with our research team. You will run experiments, contribute to publications, and transition ideas toward product.',
    responsibilities: [
      'Run applied research experiments under mentorship',
      'Contribute to publications and technical disclosures',
      'Prototype ideas and validate with rigorous baselines',
      'Present research at the end of the internship',
    ],
    requirements: [
      'Enrolled in a graduate AI/ML program',
      'Strong PyTorch and ML fundamentals',
      'Ability to read and reproduce research papers',
      'A track record of independent projects',
    ],
    niceToHave: [
      'Prior publications or workshop papers',
      'Experience with foundation models or RL',
    ],
  },
];

export const benefits = [
  {
    title: 'Equity for Everyone',
    description:
      'Every full-time employee receives meaningful equity. We win together, not just in salary.',
  },
  {
    title: 'Learning Budget',
    description:
      '$4,000 annual budget for conferences, courses, and books. Stay sharp, on us.',
  },
  {
    title: 'Top-Tier Health',
    description:
      'Premium medical, dental, and vision — 100% covered for you and your dependents.',
  },
  {
    title: 'Flexible & Remote',
    description:
      'Hybrid or remote for most roles. We measure output, not hours in a seat.',
  },
  {
    title: 'Parental Leave',
    description:
      '16 weeks paid leave for all new parents, with a soft ramp-back on return.',
  },
  {
    title: 'Innovation Time',
    description:
      'One day a week to work on a project of your choosing. Many of our patents started here.',
  },
];

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug);
}
