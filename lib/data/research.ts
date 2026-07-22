export type ResearchProject = {
  title: string;
  area: string;
  status: 'Active' | 'Completed' | 'In Transition';
  description: string;
  collaborators: string;
};

export const researchProjects: ResearchProject[] = [
  {
    title: 'Foundation Models for Industrial Inspection',
    area: 'Computer Vision',
    status: 'Active',
    description:
      'Pretraining vision foundation models on 40M industrial images to enable few-shot defect detection across entirely new product lines.',
    collaborators: 'Technike Innovation Lab, two university partners',
  },
  {
    title: 'Safe Reinforcement Learning for Robot Manipulation',
    area: 'Robotics',
    status: 'Active',
    description:
      'Constrained RL methods that learn contact-rich manipulation policies with formal safety guarantees for human-robot collaboration.',
    collaborators: 'Technike Robotics, national robotics lab',
  },
  {
    title: 'Ultra-Low-Power On-Device Inference',
    area: 'Edge AI',
    status: 'Active',
    description:
      'Quantization and architecture search techniques to run production neural networks on microcontrollers under 1mW average power.',
    collaborators: 'Technike Embedded, semiconductor partner',
  },
  {
    title: 'Time-Series Foundation Models for Predictive Maintenance',
    area: 'Machine Learning',
    status: 'In Transition',
    description:
      'Foundation models pretrained on industrial sensor time-series, enabling zero-shot forecasting across equipment types. Transitioning to Forge ML.',
    collaborators: 'Technike ML, energy sector partners',
  },
  {
    title: 'Swarm Coordination for Warehouse Fleets',
    area: 'Robotics',
    status: 'Completed',
    description:
      'Decentralized coordination algorithms enabling 500+ mobile robots to operate without deadlock or collision. Shipped in Kepler.',
    collaborators: 'Technike Robotics',
  },
  {
    title: 'Private Federated Learning for Medical Devices',
    area: 'Machine Learning',
    status: 'Completed',
    description:
      'Federated training across hospital-deployed devices without sharing patient data. Transitioned to a Pulse Diagnostics product.',
    collaborators: 'Technike ML, three hospital systems',
  },
];

export type Patent = {
  id: string;
  title: string;
  field: string;
  year: string;
  status: 'Granted' | 'Pending';
};

export const patents: Patent[] = [
  {
    id: 'US 11,842,901',
    title: 'Method and system for few-shot defect detection via vision foundation models',
    field: 'Computer Vision',
    year: '2024',
    status: 'Granted',
  },
  {
    id: 'US 11,721,440',
    title: 'Sim-to-real transfer with domain randomization for robotic grasping',
    field: 'Robotics',
    year: '2024',
    status: 'Granted',
  },
  {
    id: 'US 11,603,118',
    title: 'Secure boot and signed OTA for resource-constrained embedded devices',
    field: 'Embedded Systems',
    year: '2023',
    status: 'Granted',
  },
  {
    id: 'US 11,512,880',
    title: 'Decentralized multi-robot coordination with deadlock avoidance',
    field: 'Robotics',
    year: '2023',
    status: 'Granted',
  },
  {
    id: 'US 11,388,207',
    title: 'Time-series forecasting with degradation-aware survival models',
    field: 'Machine Learning',
    year: '2022',
    status: 'Granted',
  },
  {
    id: 'Pending',
    title: 'Federated learning for privacy-preserving medical device inference',
    field: 'Machine Learning',
    year: '2024',
    status: 'Pending',
  },
  {
    id: 'Pending',
    title: 'Ultra-low-power neural network inference on microcontrollers',
    field: 'Edge AI',
    year: '2024',
    status: 'Pending',
  },
  {
    id: 'Pending',
    title: 'Constrained reinforcement learning for safe human-robot collaboration',
    field: 'Robotics',
    year: '2024',
    status: 'Pending',
  },
];

export type Publication = {
  title: string;
  venue: string;
  year: string;
  authors: string;
};

export const publications: Publication[] = [
  {
    title:
      'IndustrialInspect: A Foundation Model for Few-Shot Defect Detection',
    venue: 'CVPR 2024',
    year: '2024',
    authors: 'Raman, P. et al.',
  },
  {
    title:
      'SafeContact: Constrained RL for Contact-Rich Manipulation in Shared Workspaces',
    venue: 'ICRA 2024',
    year: '2024',
    authors: 'Berg, J. et al.',
  },
  {
    title:
      'MicroNN: Sub-Milliwatt Neural Network Inference on Cortex-M Class Microcontrollers',
    venue: 'MLSys 2024',
    year: '2024',
    authors: 'Tanaka, H. et al.',
  },
  {
    title:
      'SwarmCoord: Deadlock-Free Decentralized Coordination for Warehouse Fleets',
    venue: 'RSS 2023',
    year: '2023',
    authors: 'Berg, J. et al.',
  },
  {
    title:
      'Degradation-Aware Survival Models for Predictive Maintenance',
    venue: 'NeurIPS 2023',
    year: '2023',
    authors: 'Chen, M. et al.',
  },
  {
    title:
      'PrivateFL: Federated Learning for Hospital-Deployed Diagnostic Devices',
    venue: 'CHIL 2023',
    year: '2023',
    authors: 'Raman, P. et al.',
  },
];

export const roadmap = [
  {
    year: '2024',
    title: 'Foundation Models',
    items: [
      'Industrial vision foundation model GA',
      'Time-series foundation model beta',
      'Kepler Robotics SDK public release',
    ],
  },
  {
    year: '2025',
    title: 'Autonomy at Scale',
    items: [
      'Multi-agent orchestration framework',
      'On-device LLM inference for industrial UIs',
      '10M connected devices milestone',
    ],
  },
  {
    year: '2026',
    title: 'Embodied AI',
    items: [
      'General-purpose manipulation policies',
      'Humanoid robotics partnership',
      'Autonomous field robotics platform',
    ],
  },
  {
    year: '2027',
    title: 'Self-Improving Systems',
    items: [
      'Closed-loop self-optimizing factories',
      'Autonomous R&D discovery pipelines',
      'Open embodied AI research initiative',
    ],
  },
];
