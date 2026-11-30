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
  layout?: 'banner';     // wide diagrams run across the top with the text beneath
}

export const NODES: GraphNode[] = [
  // ---- roles
  {
    id: 'robosub', name: '/robosub', kind: 'role', topic: 'leads', x: 10.5, y: 48,
    title: 'Software Lead', line: 'AUV autonomy · 5–10 engineers',
    org: 'USC RoboSub (Barracuda AUV)', orgHref: 'https://uscfrl.com', date: 'Jan 2025 — Present',
    summary: "Lead software for the Barracuda AUV: vision, SLAM, planning, and mission control on ROS 2 and Jetson.",
    bullets: ["Promoted three times in 18 months; now lead 5–10 engineers.", "Migrated 10,000+ lines from ROS 1 to ROS 2.", "Traced sluggish surge through 75 GB of wet-test data to a thrust clamp at 12 N instead of 30 N."],
    tags: ["Python", "C++", "CUDA", "ROS 2", "Jetson"],
    links: [{ label: 'see /perception', href: '#/perception' }, { label: 'see /localization', href: '#/localization' }, { label: 'uscfrl.com ↗', href: 'https://uscfrl.com' }],
    artifact: { kind: 'site', href: 'https://uscfrl.com', poster: '/images/robosub-site.jpg', mode: 'live' },
  },
  {
    id: 'ptdrone', name: '/ptdrone', kind: 'role', topic: 'leads', x: 10.5, y: 14,
    title: 'Software Lead', line: 'capstone · team of 5 · Blender',
    org: 'PTDrone (CSCI 401 Capstone)', orgHref: 'https://ptdrone.tech', date: 'Aug 2026 — Present', live: true,
    summary: "Lead a five-person capstone team building drone manufacturing software for an outside stakeholder.",
    bullets: ["Shipping a ground-control station, a parts chatbot, and a simulated manufacturing cell.", "Modeled the Microfactory in Blender. Hover or tap it to peel the shell.", "Next.js on Render with preview-branch gated deploys."],
    tags: ["Next.js", "TypeScript", "Three.js", "Blender"],
    links: [{ label: 'ptdrone.tech ↗', href: 'https://ptdrone.tech' }],
    artifact: { kind: 'microfactory' },
  },
  {
    id: 'icp', name: '/usc_icp', kind: 'role', topic: 'builds', x: 10.5, y: 31,
    title: 'AI Engineer', line: 'construction client · NDA',
    org: 'USC Industry Collaboration Program', date: 'Sep 2026 — Present',
    summary: "Sole AI engineer on a student team building internal software for a Canadian construction company.",
    bullets: ["Own the AI work for automating a core internal workflow, requirements to delivery.", "Details are under NDA."],
    tags: ["AI Engineering", "LLMs", "Product"],
    artifact: { kind: 'icp' },
  },
  {
    id: 'usg', name: '/usg', kind: 'role', topic: 'owns', x: 10.5, y: 65,
    title: 'Director of Digital Strategy', line: 'platform for 20,000+ students',
    org: 'USC Undergraduate Student Government', orgHref: 'https://usg.usc.edu', date: 'May 2025 — Present',
    summary: "Own USG's digital platform for 20,000+ undergraduates. Invited back for a second year.",
    bullets: ["Made $352K of spending searchable across 40+ organizations with automated trackers.", "Cut manual reporting 95%.", "Built Ask USG, the organization's AI assistant."],
    tags: ["JavaScript", "WordPress", "Automation"],
    links: [{ label: 'see /ask_usg', href: '#/askusg' }, { label: 'usg.usc.edu ↗', href: 'https://usg.usc.edu' }],
    artifact: { kind: 'site', href: 'https://usg.usc.edu', poster: '/images/usg-site.jpg', mode: 'live' },
  },
  {
    id: 'mesa', name: '/mesa_u', kind: 'role', topic: 'designs', x: 10.5, y: 82,
    title: 'Web Lead & Peer Mentor', line: 'full site redesign',
    org: 'C.E.N.T.R.I.C. · USC MESA University Program', orgHref: 'https://mesa-u.usc.edu/', date: 'Aug 2025 — Present',
    summary: "Redesigned the program's website end to end, and mentor its inaugural cohort.",
    bullets: ["New information architecture, eligibility check, and enrollment flow.", "Built application-tracking and mentor-matching workflows.", "Mentor first-generation and transfer students."],
    tags: ["Web Design", "WordPress", "Mentorship"],
    links: [{ label: 'mesa-u.usc.edu ↗', href: 'https://mesa-u.usc.edu/' }],
    artifact: { kind: 'site', href: 'https://mesa-u.usc.edu/', poster: '/images/mesa-site.jpg', mode: 'scroll' },
  },

  // ---- projects
  {
    id: 'perception', name: '/perception', kind: 'proj', topic: 'detections', x: 89.5, y: 10,
    title: 'RoboSub Perception', line: 'mAP 0.40 → 0.90 · runs live',
    org: 'On-vehicle object detection',
    summary: "The detector that lets the sub see. It's running here, in your browser.",
    bullets: ["Built the dataset from ROS bags; trained YOLO and RT-DETR.", "Detection mAP 0.40 → 0.90.", "Compiled to TensorRT (FP16/INT8) for real time on the Jetson."],
    tags: ["PyTorch", "YOLO", "RT-DETR", "ONNX", "TensorRT"],
    links: [{ label: 'see /localization', href: '#/localization' }],
    artifact: { kind: 'detect' },
  },
  {
    id: 'localization', name: '/localization', kind: 'proj', topic: 'pose', x: 89.5, y: 23.5,
    title: 'RoboSub Localization', line: 'GTSAM · every landmark < 0.3 m',
    org: 'GTSAM factor-graph SLAM',
    summary: "Where the sub is, worked out from four noisy sensors.",
    bullets: ["Fuses stereo, IMU, DVL, and depth in a GTSAM factor graph.", "Every landmark under 0.3 m on rosbag replay.", "This graph is a real optimizer run. Click it to replay."],
    tags: ["C++", "Python", "ROS 2", "GTSAM"],
    links: [{ label: 'see /perception', href: '#/perception' }],
    artifact: { kind: 'gtsam' },
  },
  {
    id: 'askusg', name: '/ask_usg', kind: 'proj', topic: 'answers', x: 89.5, y: 37,
    title: 'Ask USG', line: 'RAG · answers 83% → 95%', live: true,
    org: 'Production RAG chatbot',
    summary: "A production RAG chatbot for USC's 20,000+ undergraduates.",
    bullets: ["Indexes 97 site pages, two Google Sheets, and a live calendar every week.", "Answer quality 83% → 95% on 1,100 real beta questions.", "Hybrid BM25 + pgvector retrieval; time-to-first-token 6.2 s → 0.5 s.", "LangGraph agent with guardrails; zero hijacks across an 11-probe injection test."],
    tags: ["Python", "Node/Express", "OpenAI", "pgvector", "LangGraph"],
    links: [{ label: 'demo ↗', href: 'https://arsalanghogari.github.io/usc-usg-ai-chatbot/' }],
    artifact: { kind: 'rag' },
    layout: 'banner',
  },
  {
    id: 'postcards', name: '/postcards', kind: 'proj', topic: 'frames', x: 89.5, y: 64,
    title: 'Postcards from Bristol', line: '3D photo carousel · vanilla JS', live: true,
    org: 'Interactive 3D photo carousel',
    summary: "A drag-to-spin 3D photo ring from my semester at the University of Bristol.",
    bullets: ["CSS 3D transforms and vanilla JS, with momentum.", "Pointer, touch, and arrow-key driven."],
    tags: ["HTML", "CSS", "JavaScript"],
    links: [{ label: 'open the full carousel ↗', href: 'https://arsalanghogari.com/postcards-from-bristol/' }],
    artifact: { kind: 'viz', viz: 'postcards' },
  },
  {
    id: 'parley', name: '/parley', kind: 'proj', topic: 'bids', x: 89.5, y: 50.5,
    title: 'Parley', line: 'voice agent · $2,400 → $2,250',
    org: 'AI voice negotiation agent',
    summary: "A voice agent that phones vendors and negotiates for you. Solo hackathon build.",
    bullets: ["Finds vendors through Google Places and calls them.", "Uses competing bids as leverage: $2,400 → $2,250 on a real call.", "Honesty tripwires in code, backed by 41 CI-gated tests."],
    tags: ["Next.js", "TypeScript", "ElevenLabs", "GPT-4o", "Supabase"],
    links: [{ label: 'source ↗', href: 'https://github.com/arsalanghogari/the-negotiator' }],
    artifact: { kind: 'viz', viz: 'parley' },
    layout: 'banner',
  },
  {
    id: 'anchor', name: '/anchornotes', kind: 'proj', topic: 'notes', x: 89.5, y: 77.5,
    title: 'AnchorNotes', line: 'Android · top 2 of 37 teams',
    org: 'Collaborative note-taking app',
    summary: "An Android notes app built around an original note-map view.",
    bullets: ["Top 2 of 37 teams for the note-map visualization.", "70% faster than peers through profiling, thread offloading, and indexing."],
    tags: ["Java", "XML", "Android Studio"],
    links: [{ label: 'source ↗', href: 'https://github.com/arsalanghogari/AnchorNotes' }],
    artifact: { kind: 'viz', viz: 'anchor' },
    layout: 'banner',
  },
  {
    id: 'shroom', name: '/shroom', kind: 'proj', topic: 'spice', x: 89.5, y: 91,
    title: 'Shroom', line: 'ESP32 seasoning carousel',
    org: 'AI seasoning carousel',
    summary: "A spice carousel that picks a meal from what's on hand, then spins to the jar.",
    bullets: ["An ESP32 drives the carousel; the interface is React and Tailwind.", "GPT pairs the available spices with a meal."],
    tags: ["React", "Tailwind", "GPT", "ESP32"],
    links: [{ label: 'demo video ↗', href: 'https://drive.google.com/file/d/1geMPfQZohkX4E7bFGYwr2OUo8J_A4Rq-/view?usp=sharing' }],
    artifact: { kind: 'viz', viz: 'shroom' },
    layout: 'banner',
  },

  // ---- meta
  {
    id: 'status', name: '/status', kind: 'meta', topic: 'state', x: 50, y: 8,
    title: 'Seeking new-grad SWE roles', line: 'graduating May 2027 · Los Angeles',
    summary: "Looking for new-grad software roles starting after May 2027: robotics, perception, and applied AI.",
    bullets: ["Based in Los Angeles, open to relocating."],
    tags: [],
    artifact: { kind: 'contact' },
  },
  {
    id: 'education', name: '/education', kind: 'meta', topic: 'tf', x: 37, y: 92,
    title: 'University of Southern California', line: 'CS + Business · 3.9 GPA',
    org: 'B.S. Computer Science / Business Administration', date: 'Expected May 2027',
    summary: "Viterbi School of Engineering and Marshall School of Business, with a minor in AI Applications.",
    bullets: ["3.9 GPA · Presidential Scholar · Viterbi Scholar · Rusch Honors.", "Spring 2026 at the University of Bristol: embedded systems and AI/ML."],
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
