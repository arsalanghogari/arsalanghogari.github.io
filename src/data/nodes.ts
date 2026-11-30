// Single source of truth for the graph and the node inspector.
// Each node is one thing on the site: a role, a project, or a meta node.

export type Artifact =
  | { kind: 'site'; href: string; poster: string; mode: 'live' | 'scroll' }
  | { kind: 'detect' } | { kind: 'gtsam' } | { kind: 'rag' } | { kind: 'microfactory' } | { kind: 'icp' }
  | { kind: 'viz'; viz: 'parley' | 'shroom' | 'postcards' | 'anchor' }
  | { kind: 'stack' } | { kind: 'contact' };

export interface GraphNode {
  id: string;
  name: string;            // ROS-style name shown on the graph and in the inspector
  kind: 'role' | 'proj' | 'meta';
  topic: string;           // label on the edge to /arsalan
  x: number; y: number;    // centre on the board, in percent
  title: string;
  line: string;            // one line on the graph card
  org?: string;
  orgHref?: string;
  date?: string;
  summary: string;
  bullets: string[];
  tags: string[];
  links?: { label: string; href: string }[];
  artifact?: Artifact;
  live?: boolean;
}

export const NODES: GraphNode[] = [
  // ---- roles
  {
    id: 'robosub', name: '/robosub', kind: 'role', topic: 'leads', x: 10.5, y: 48,
    title: 'Software Lead', line: 'AUV autonomy · 5–10 engineers',
    org: 'USC RoboSub (Barracuda AUV)', orgHref: 'https://uscfrl.com', date: 'Jan 2025 — Present',
    summary: "Lead the software team for the Barracuda AUV: vision, SLAM, planning, and mission control on ROS 2 and NVIDIA Jetson.",
    bullets: [
      'Promoted through Software Engineer → Perception Lead → Perception & Autonomy Lead → Software Lead in 18 months; now direct 5–10 engineers.',
      'Migrated the inherited 10,000+ line ROS 1 codebase to ROS 2, auditing undocumented legacy nodes and cutting dead code. The AUV now runs entirely on the new stack.',
      'Root-caused the sluggish surge response from 9 wet-test rosbags (75 GB): a thrust clamp set at 12 N instead of 30 N. Fixed the control config and retuned the GPU-parallel MPPI controller in CUDA/C++.',
    ],
    tags: ['Python', 'C++', 'CUDA', 'ROS 2', 'Jetson'],
    links: [{ label: 'see /perception', href: '#/perception' }, { label: 'see /localization', href: '#/localization' }, { label: 'uscfrl.com ↗', href: 'https://uscfrl.com' }],
    artifact: { kind: 'site', href: 'https://uscfrl.com', poster: '/images/robosub-site.jpg', mode: 'live' },
  },
  {
    id: 'ptdrone', name: '/ptdrone', kind: 'role', topic: 'leads', x: 10.5, y: 14,
    title: 'Software Lead', line: 'capstone · team of 5 · Blender',
    org: 'PTDrone (CSCI 401 Capstone)', orgHref: 'https://ptdrone.tech', date: 'Aug 2026 — Present', live: true,
    summary: 'Lead a five-person team building deployable drone manufacturing software for an outside stakeholder.',
    bullets: [
      'Scope and ship three things with the stakeholder: a drone ground-control station, an AI chatbot that answers parts questions and triggers on-demand manufacturing, and a simulated manufacturing cell.',
      'Designed the public site and modeled the Microfactory in Blender. That model is the one beside this: hover or tap to peel the shell away, drag to rotate.',
      'Set up the production pipeline: Next.js static export on Render, with preview-branch review gating deploys to ptdrone.tech.',
    ],
    tags: ['Next.js', 'TypeScript', 'React', 'Three.js', 'Blender', 'Render'],
    links: [{ label: 'ptdrone.tech ↗', href: 'https://ptdrone.tech' }],
    artifact: { kind: 'microfactory' },
  },
  {
    id: 'icp', name: '/usc_icp', kind: 'role', topic: 'builds', x: 10.5, y: 31,
    title: 'AI Engineer', line: 'construction client · NDA',
    org: 'USC Industry Collaboration Program', date: 'Sep 2026 — Present',
    summary: 'Sole AI engineer on a cross-functional student team building internal software for a Canadian construction company.',
    bullets: [
      'Own the AI engineering for automating a core internal workflow, from requirements through delivery.',
      'Details are under NDA, so this one stays a sketch.',
    ],
    tags: ['AI Engineering', 'LLMs', 'Product'],
    artifact: { kind: 'icp' },
  },
  {
    id: 'usg', name: '/usg', kind: 'role', topic: 'owns', x: 10.5, y: 65,
    title: 'Director of Digital Strategy', line: 'platform for 20,000+ students',
    org: 'USC Undergraduate Student Government', orgHref: 'https://usg.usc.edu', date: 'May 2025 — Present',
    summary: "Own USG's digital infrastructure, serving 20,000+ undergraduates. Invited back for a second year.",
    bullets: [
      'Made $352K in student-government spending publicly searchable across 40+ organizations, assemblies, and committees, cutting manual reporting 95% with automated Senate Bill, Legislative Project, and Funding trackers.',
      'Ship front-end features on the official WordPress site: dynamic announcements and interactive election interfaces.',
      "Built Ask USG, the organization's AI assistant.",
    ],
    tags: ['JavaScript', 'WordPress', 'Automation', 'Leadership'],
    links: [{ label: 'see /ask_usg', href: '#/askusg' }, { label: 'usg.usc.edu ↗', href: 'https://usg.usc.edu' }],
    artifact: { kind: 'site', href: 'https://usg.usc.edu', poster: '/images/usg-site.jpg', mode: 'live' },
  },
  {
    id: 'mesa', name: '/mesa_u', kind: 'role', topic: 'designs', x: 10.5, y: 82,
    title: 'Web Lead & Peer Mentor', line: 'full site redesign',
    org: 'C.E.N.T.R.I.C. · USC MESA University Program', orgHref: 'https://mesa-u.usc.edu/', date: 'Aug 2025 — Present',
    summary: "Redesigned the program's website end to end, and mentor students in its inaugural cohort.",
    bullets: [
      'Rebuilt mesa-u.usc.edu: new information architecture, a four-question eligibility check, a three-step enrollment flow, and resource pages.',
      "Built the program's application-tracking, mentor-matching, and scheduling workflows.",
      'Mentor first-generation and transfer students, coordinating with faculty, advisors, and residential staff.',
    ],
    tags: ['Web Design', 'WordPress', 'Mentorship'],
    links: [{ label: 'mesa-u.usc.edu ↗', href: 'https://mesa-u.usc.edu/' }],
    artifact: { kind: 'site', href: 'https://mesa-u.usc.edu/', poster: '/images/mesa-site.jpg', mode: 'scroll' },
  },

  // ---- projects
  {
    id: 'perception', name: '/perception', kind: 'proj', topic: 'detections', x: 89.5, y: 10,
    title: 'RoboSub Perception', line: 'mAP 0.40 → 0.90 · runs live',
    org: 'On-vehicle object detection',
    summary: 'The detector that lets the sub see the course. It is running beside this, in your browser, right now.',
    bullets: [
      'Built the annotated dataset from ROS bags and trained YOLO and RT-DETR, taking detection mAP from 0.40 to 0.90.',
      'Compiled ONNX → TensorRT (FP16/INT8) to hit real-time inference on the Jetson.',
      "What you're watching is the team's real weights, int8-quantized to 9.4 MB, on real pool frames the model never trained on.",
    ],
    tags: ['Python', 'PyTorch', 'YOLO', 'RT-DETR', 'ONNX', 'TensorRT'],
    links: [{ label: 'see /localization', href: '#/localization' }],
    artifact: { kind: 'detect' },
  },
  {
    id: 'localization', name: '/localization', kind: 'proj', topic: 'pose', x: 89.5, y: 23.5,
    title: 'RoboSub Localization', line: 'GTSAM · every landmark < 0.3 m',
    org: 'GTSAM factor-graph SLAM',
    summary: 'Where the sub is, and where everything else is, from four noisy sensors.',
    bullets: [
      'Fuses stereo (ZED) landmarks, IMU, DVL, and depth in a GTSAM factor graph that drives costmap navigation.',
      'Validated on rosbag replay against surveyed prop placement: every landmark under 0.3 m absolute error.',
      "The graph beside this is a real Levenberg–Marquardt run through the estimator's own association and factor code. Click it to replay.",
    ],
    tags: ['C++', 'Python', 'ROS 2', 'GTSAM'],
    links: [{ label: 'see /perception', href: '#/perception' }],
    artifact: { kind: 'gtsam' },
  },
  {
    id: 'askusg', name: '/ask_usg', kind: 'proj', topic: 'answers', x: 89.5, y: 37,
    title: 'Ask USG', line: 'RAG · answers 83% → 95%', live: true,
    org: 'Production RAG chatbot',
    summary: "A production chatbot for USC's 20,000+ undergraduates, launching campus-wide.",
    bullets: [
      'Unifies three source types on a weekly GitHub Actions schedule: 97 auto-discovered site pages, 2 multi-tab Google Sheets (1,000+ rows), and a live Google Calendar.',
      'Improved answer quality 83% → 95% by turning 1,100 real beta questions from 80+ USG officers into an automated eval pipeline, then fixing retrieval completeness, hallucination guards, and live-calendar grounding.',
      'Replaced pure vector search with hybrid retrieval (BM25 fused with pgvector) and cut time-to-first-token 92%, from 6.2 s to 0.5 s, with SSE streaming and no cold starts.',
      'Extended it into a LangGraph agent that routes between retrieval and live tools, hands crisis and academic-integrity requests to humans, and took zero hijacks across an 11-probe prompt-injection battery.',
    ],
    tags: ['Python', 'Node/Express', 'OpenAI', 'pgvector', 'LangGraph', 'Docker'],
    links: [{ label: 'demo ↗', href: 'https://arsalanghogari.github.io/usc-usg-ai-chatbot/' }],
    artifact: { kind: 'rag' },
  },
  {
    id: 'postcards', name: '/postcards', kind: 'proj', topic: 'frames', x: 89.5, y: 64,
    title: 'Postcards from Bristol', line: '3D photo carousel · vanilla JS', live: true,
    org: 'Interactive 3D photo carousel',
    summary: 'A drag-to-spin 3D photo ring from my exchange semester at the University of Bristol.',
    bullets: [
      'Pure HTML, CSS 3D transforms, and vanilla JS. Pointer, touch, and arrow-key driven, with momentum.',
      'Built as an incoming Bristol ambassador for the USC study-abroad team. The ring beside this is a small version: drag it.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'open the full carousel ↗', href: 'https://arsalanghogari.com/postcards-from-bristol/' }],
    artifact: { kind: 'viz', viz: 'postcards' },
  },
  {
    id: 'parley', name: '/parley', kind: 'proj', topic: 'bids', x: 89.5, y: 50.5,
    title: 'Parley', line: 'voice agent · $2,400 → $2,250',
    org: 'AI voice negotiation agent',
    summary: 'A voice agent that phones vendors and negotiates for you. Solo build for the ElevenLabs × Hack-Nation Global AI Hackathon.',
    bullets: [
      'Discovers vendors through live Google Places, calls them, and uses competing bids as leverage until one wins.',
      'Produced a real price drop on a real call: $2,400 → $2,250.',
      'Honesty tripwires in code keep it from inventing bids, backed by 41 CI-gated tests.',
    ],
    tags: ['Next.js', 'TypeScript', 'ElevenLabs', 'GPT-4o', 'Supabase'],
    links: [{ label: 'source ↗', href: 'https://github.com/arsalanghogari/the-negotiator' }],
    artifact: { kind: 'viz', viz: 'parley' },
  },
  {
    id: 'anchor', name: '/anchornotes', kind: 'proj', topic: 'notes', x: 89.5, y: 77.5,
    title: 'AnchorNotes', line: 'Android · top 2 of 37 teams',
    org: 'Collaborative note-taking app',
    summary: 'An Android notes app built around an original note-map view.',
    bullets: [
      'Selected as a top-2 implementation out of 37 teams for the note-map visualization.',
      '70% faster than peer implementations through Android Profiler-guided optimization, thread offloading, and database indexing.',
    ],
    tags: ['Java', 'XML', 'Android Studio'],
    links: [{ label: 'source ↗', href: 'https://github.com/arsalanghogari/AnchorNotes' }],
    artifact: { kind: 'viz', viz: 'anchor' },
  },
  {
    id: 'shroom', name: '/shroom', kind: 'proj', topic: 'spice', x: 89.5, y: 91,
    title: 'Shroom', line: 'ESP32 seasoning carousel',
    org: 'AI seasoning carousel',
    summary: 'A physical spice carousel that suggests a meal from whatever is on hand, then spins to the right jar.',
    bullets: [
      'ESP32 microcontroller driving the carousel, with a React and Tailwind interface.',
      'GPT pairs the available spices with a meal; the hardware turns to the jar it picked.',
    ],
    tags: ['React', 'Tailwind', 'GPT', 'ESP32'],
    links: [{ label: 'demo video ↗', href: 'https://drive.google.com/file/d/1geMPfQZohkX4E7bFGYwr2OUo8J_A4Rq-/view?usp=sharing' }],
    artifact: { kind: 'viz', viz: 'shroom' },
  },

  // ---- meta
  {
    id: 'status', name: '/status', kind: 'meta', topic: 'state', x: 50, y: 8,
    title: 'Seeking new-grad SWE roles', line: 'graduating May 2027 · Los Angeles',
    summary: 'Looking for new-grad software engineering roles starting after May 2027. Robotics, perception, and applied AI are where I do my best work.',
    bullets: ['Based in Los Angeles. Open to relocating.', 'The fastest way to reach me is email.'],
    tags: [],
    artifact: { kind: 'contact' },
  },
  {
    id: 'education', name: '/education', kind: 'meta', topic: 'tf', x: 37, y: 92,
    title: 'University of Southern California', line: 'CS + Business · 3.9 GPA',
    org: 'B.S. Computer Science / Business Administration', date: 'Expected May 2027',
    summary: 'Viterbi School of Engineering and Marshall School of Business, with a minor in Artificial Intelligence Applications.',
    bullets: [
      '3.9 GPA · Presidential Scholar · Viterbi Scholar · W.V.T. Rusch Honors.',
      'Study abroad at the University of Bristol, UK, Spring 2026: Embedded Systems and AI/ML.',
      'Coursework: Data Structures, Algorithms, Software Engineering, Discrete Methods.',
    ],
    tags: [],
    artifact: { kind: 'stack' },
  },
  {
    id: 'visitor', name: '/visitor', kind: 'meta', topic: 'handshake', x: 63, y: 92,
    title: 'And you are…?', line: 'label yourself →',
    summary: '', bullets: [], tags: [],
  },
];

export const byId = (id: string) => NODES.find((n) => n.id === id);
