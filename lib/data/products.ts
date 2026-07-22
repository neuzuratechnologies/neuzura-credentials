import {
  Cpu,
  Bot,
  Eye,
  Radio,
  CircuitBoard,
  Boxes,
  type LucideIcon,
} from 'lucide-react';

export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  icon: LucideIcon;
  specs: { label: string; value: string }[];
  features: string[];
  benefits: string[];
};

const img = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const products: Product[] = [
  {
    slug: 'helix-vision',
    name: 'Helix Vision',
    category: 'Computer Vision',
    tagline: 'Edge-native vision platform for industrial inspection.',
    description:
      'Helix Vision is a turnkey computer vision platform that deploys to the edge for real-time defect detection, traceability, and analytics on production lines. Connect cameras, train models in hours, and ship to edge hardware with one command.',
    image: img('3825529'),
    icon: Eye,
    specs: [
      { label: 'Inference latency', value: '8 ms / frame' },
      { label: 'Supported cameras', value: 'GigE, USB3, CoaXPress' },
      { label: 'Edge hardware', value: 'Jetson Orin, x86' },
      { label: 'Model formats', value: 'ONNX, TensorRT, OpenVINO' },
      { label: 'Throughput', value: 'Up to 1,200 fps' },
      { label: 'Connectivity', value: 'MQTT, OPC UA, REST' },
    ],
    features: [
      'No-code model training studio',
      'Active-learning label prioritization',
      'Edge fleet management with OTA',
      'Real-time dashboards & alerts',
      'Traceability with part-level logging',
      'Integration with MES and SCADA',
    ],
    benefits: [
      'Catch 99.4% of defects before they leave the line',
      'Cut inspection labor costs by up to 70%',
      'Reduce false positives by 67% versus rule-based systems',
      'Roll out new inspection programs in days, not months',
    ],
  },
  {
    slug: 'atlas-iot',
    name: 'Atlas IoT',
    category: 'IoT Platform',
    tagline: 'Connect, ingest, and visualize millions of devices.',
    description:
      'Atlas IoT is an end-to-end platform for connecting devices at planetary scale — secure provisioning, time-series ingestion, edge analytics, and operator dashboards out of the box. From hundreds to millions of devices without re-platforming.',
    image: img('37352'),
    icon: Radio,
    specs: [
      { label: 'Devices supported', value: '10M+ per cluster' },
      { label: 'Messages / day', value: '1.2 billion' },
      { label: 'Ingestion latency', value: '<200 ms p95' },
      { label: 'Protocols', value: 'MQTT, CoAP, LoRaWAN, HTTP' },
      { label: 'Storage', value: 'TimescaleDB / InfluxDB' },
      { label: 'Dashboards', value: 'Grafana + custom builder' },
    ],
    features: [
      'Per-device cryptographic identity',
      'Edge agents with offline buffering',
      'Schema-evolution-safe ingestion',
      'Real-time alerting with routing',
      'Self-serve dashboard builder',
      'Fleet OTA with staged rollout',
    ],
    benefits: [
      'Onboard new device lines in a day, not a quarter',
      'Cut cloud ingest costs by 40% with edge filtering',
      'Never lose data during connectivity gaps',
      'Give operators live visibility without engineering tickets',
    ],
  },
  {
    slug: 'forge-ml',
    name: 'Forge ML',
    category: 'MLOps Platform',
    tagline: 'Production ML pipelines with drift detection built in.',
    description:
      'Forge ML is the MLOps platform that takes models from notebook to reliable production. Versioned feature stores, automated retraining, drift detection, and full lineage — so your models stay sharp and your team stays sane.',
    image: img('1181271'),
    icon: Cpu,
    specs: [
      { label: 'Orchestration', value: 'Kubeflow / Airflow' },
      { label: 'Feature store', value: 'Feast-compatible' },
      { label: 'Model registry', value: 'MLflow-native' },
      { label: 'Drift detection', value: 'KS / PSI / custom' },
      { label: 'Retraining', value: 'Scheduled + triggered' },
      { label: 'Deployment', value: 'Canary, shadow, A/B' },
    ],
    features: [
      'One-click notebook-to-pipeline conversion',
      'Automated drift detection with alerting',
      'Versioned features with point-in-time correctness',
      'Canary and shadow deployments',
      'Full lineage from data to deployment',
      'Cost & carbon tracking per pipeline',
    ],
    benefits: [
      'Cut time-to-production from months to weeks',
      'Catch model degradation before the business does',
      'Reproduce any past model decision in seconds',
      'Ship new models with confidence and instant rollback',
    ],
  },
  {
    slug: 'sentinel-edge',
    name: 'Sentinel Edge',
    category: 'Embedded Security',
    tagline: 'Secure boot, OTA, and firmware hardening for devices.',
    description:
      'Sentinel Edge is a firmware security suite for connected devices — secure boot, signed OTA, hardware root of trust, and runtime attestation. Ship devices you can patch for years without bricking a single one.',
    image: img('2582937'),
    icon: CircuitBoard,
    specs: [
      { label: 'Secure boot', value: 'TPM / HSM-backed' },
      { label: 'OTA', value: 'A/B with rollback' },
      { label: 'Signing', value: 'Ed25519 / ECDSA' },
      { label: 'Attestation', value: 'Runtime + remote' },
      { label: 'Supported MCUs', value: 'ARM Cortex-M/A, RISC-V' },
      { label: 'Footprint', value: 'From 64 KB flash' },
    ],
    features: [
      'Hardware root of trust integration',
      'Cryptographic firmware signing',
      'A/B partitions with atomic rollback',
      'Runtime attestation & tamper detection',
      'Staged fleet rollout with health gates',
      'CVE monitoring & patch automation',
    ],
    benefits: [
      'Pass security audits without emergency rework',
      'Patch field devices safely for years post-launch',
      'Prevent firmware tampering and cloning',
      'Cut security incident response from days to hours',
    ],
  },
  {
    slug: 'nimbus-orchestrator',
    name: 'Nimbus Orchestrator',
    category: 'Automation',
    tagline: 'Intelligent workflow orchestration across every system.',
    description:
      'Nimbus Orchestrator automates complex cross-system workflows with AI augmentation, human exception handling, and full audit trails. Connect legacy, SaaS, and on-prem systems into resilient pipelines your business can rely on.',
    image: img('325229'),
    icon: Boxes,
    specs: [
      { label: 'Engine', value: 'Temporal-based' },
      { label: 'Connectors', value: '300+ prebuilt' },
      { label: 'Throughput', value: '50K tasks / sec' },
      { label: 'SLA tracking', value: 'Per-workflow' },
      { label: 'Audit retention', value: '7 years' },
      { label: 'Deployment', value: 'Cloud or self-hosted' },
    ],
    features: [
      'Visual workflow designer with code escape hatches',
      'AI-augmented document processing',
      'Human exception queues with full context',
      'Per-step SLA and retry policies',
      'Immutable audit log with export',
      'Versioned workflows with safe rollback',
    ],
    benefits: [
      'Eliminate up to 82% of manual process work',
      'Cut end-to-end processing time by 91%',
      'Give auditors a trail with one click',
      'Adapt workflows without an engineering sprint',
    ],
  },
  {
    slug: 'kepler-robotics',
    name: 'Kepler Robotics SDK',
    category: 'Robotics',
    tagline: 'Perception and planning stack for autonomous machines.',
    description:
      'Kepler is a robotics SDK that brings production-grade perception, SLAM, and motion planning to your robot fleet. Sim-to-real workflows, fleet coordination, and OTA — so you can ship autonomous machines that work, safely.',
    image: img('2086361'),
    icon: Bot,
    specs: [
      { label: 'Framework', value: 'ROS 2 Humble+' },
      { label: 'Planning', value: 'MoveIt 2 / Nav2' },
      { label: 'Simulation', value: 'Isaac Sim / Gazebo' },
      { label: 'Compute', value: 'Jetson Orin, x86 GPU' },
      { label: 'Fleet size', value: 'Up to 500 / cluster' },
      { label: 'OTA', value: 'Staged with health gates' },
    ],
    features: [
      'Sim-to-real training pipelines',
      'Multi-robot fleet coordination',
      'Safety-rated collision avoidance',
      'Remote teleoperation with low latency',
      'Fleet OTA with staged rollout',
      'Live diagnostics and replay',
    ],
    benefits: [
      'Cut robot integration time from months to weeks',
      'Validate behavior in simulation before hardware',
      'Coordinate fleets without collisions or deadlock',
      'Patch and improve robots in the field, safely',
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
