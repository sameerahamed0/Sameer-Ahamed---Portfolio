export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface HighlightItem {
  id: string;
  icon: 'school' | 'workspace_premium' | 'work_history' | 'article' | 'hub';
  accent: 'primary' | 'secondary';
  text: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon:
    | 'code'
    | 'query_stats'
    | 'neurology'
    | 'visibility'
    | 'database'
    | 'bar_chart'
    | 'auto_awesome'
    | 'cloud';
  tint: 'cyan' | 'blue';
  items: string[];
}

export interface PipelineStage {
  label: string;
  variant: 'default' | 'cyan' | 'blue' | 'primary-text';
  detail: string;
}

export interface ProjectItem {
  id: string;
  category: 'Data Engineering' | 'Computer Vision';
  kicker: string;
  badge: string;
  badgeTone: 'cyan' | 'blue';
  title: string;
  summary: string;
  githubUrl: string;
  pipelineLabel?: string;
  pipelineArrowColor?: 'primary' | 'secondary';
  pipeline?: PipelineStage[];
  contributions: string[];
  notesTitle?: string;
  notesBody?: string;
  notesToggleLabel?: string;
  paperUrl?: string;
  paperFileName?: string;
  paperTitle?: string;
  paperVenue?: string;
  paperAbstract?: string;
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  accent: 'primary' | 'secondary';
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  accent: 'primary' | 'secondary';
}

export const PROFILE_DATA = {
  name: 'Sameer Ahamed S.',
  roleLine: 'Sameer Ahamed S. · AI/ML Engineer | Computer Vision | Deep Learning | Data Science',
  availability: 'Open to AI/ML Engineering Opportunities',
  headline: 'Building Intelligent Systems That Solve Real-World Problems.',
  lead: 'AI & Data Science graduate with hands-on experience building machine learning pipelines, computer vision systems, and data-driven applications. Passionate about developing practical AI solutions and intelligent systems.',
  degreeShort: 'B.Tech (Hons) AI & Data Science',
  cgpa: 'CGPA 8.2',
  location: 'Bengaluru, India',
  email: 'sameeahamed1@gmail.com',
  phone: '+91-8870928999',
  githubUrl: 'https://github.com/sameerahamed0',
  linkedinUrl: 'https://www.linkedin.com/in/sameer-ahamed-s-405485278/',
  resumeUrl: `${import.meta.env.BASE_URL}assets/aistudio/Sameer_Ahamed_AIML_Engineer_Resume_9e7f7c99.pdf`,
  resumeFileName: 'Sameer_Ahamed_AIML_Engineer_Resume.pdf',
  portraitUrl: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-05_at_11.43.45_PM_0e61118a.jpeg`,
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Sameer Ahamed S., an Artificial Intelligence and Data Science graduate passionate about building intelligent applications using Machine Learning, Deep Learning, Computer Vision, and Data Engineering.",
  'I have experience working on AI/ML projects, data preprocessing pipelines, model training, evaluation, data analytics, and real-world problem-solving.',
  'My interests include Generative AI, Retrieval-Augmented Generation, autonomous AI agents, computer vision, and scalable data systems.',
  'I enjoy learning new technologies and transforming technical ideas into practical applications.',
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'honors',
    icon: 'school',
    accent: 'primary',
    text: 'B.Tech Honors in Artificial Intelligence & Data Science.',
  },
  {
    id: 'apprenticeship',
    icon: 'workspace_premium',
    accent: 'primary',
    text: '6 Months AI/Data Science Apprenticeship.',
  },
  {
    id: 'internships',
    icon: 'work_history',
    accent: 'secondary',
    text: '3 Internship Experiences.',
  },
  {
    id: 'research',
    icon: 'article',
    accent: 'primary',
    text: 'Published Research Project.',
  },
  {
    id: 'projects',
    icon: 'hub',
    accent: 'secondary',
    text: 'Hands-on AI and Data Engineering Projects.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'code',
    tint: 'cyan',
    items: ['Python', 'SQL', 'PostgreSQL'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    icon: 'query_stats',
    tint: 'blue',
    items: ['Scikit-learn', 'Regression', 'Classification', 'Clustering', 'Time Series Forecasting'],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    icon: 'neurology',
    tint: 'cyan',
    items: ['PyTorch', 'TensorFlow', 'Keras', 'Neural Networks'],
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    icon: 'visibility',
    tint: 'blue',
    items: ['OpenCV', 'YOLO', 'Object Detection', 'Face Recognition', 'Real-Time Video Analytics'],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    icon: 'database',
    tint: 'cyan',
    items: [
      'Pandas',
      'NumPy',
      'ETL Pipelines',
      'Apache Parquet',
      'Google BigQuery',
      'Data Validation',
      'Feature Engineering',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    icon: 'bar_chart',
    tint: 'blue',
    items: ['Power BI', 'Advanced Excel', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    icon: 'auto_awesome',
    tint: 'cyan',
    items: ['Generative AI', 'RAG fundamentals', 'LLM applications'],
  },
  {
    id: 'tools-cloud',
    title: 'Tools & Cloud',
    icon: 'cloud',
    tint: 'blue',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'Google Colab', 'AWS', 'IBM Cloud'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'retailpulse',
    category: 'Data Engineering',
    kicker: 'PROJECT 01 · DATA ENGINEERING',
    badge: 'Medallion Architecture',
    badgeTone: 'cyan',
    title: 'RETAILPULSE – E-COMMERCE DATA ENGINEERING PIPELINE',
    summary:
      'An end-to-end data engineering project built using the Brazilian Olist e-commerce dataset.',
    githubUrl: 'https://github.com/sameerahamed0',
    pipelineLabel: 'Pipeline Architecture',
    pipelineArrowColor: 'primary',
    pipeline: [
      {
        label: 'Raw CSV',
        variant: 'default',
        detail: 'Ingests multi-table Brazilian Olist e-commerce CSV exports (orders, items, payments, customers).',
      },
      {
        label: 'Bronze',
        variant: 'default',
        detail: 'Stores raw immutable source snapshots with ingestion metadata and audit timestamps.',
      },
      {
        label: 'Silver',
        variant: 'default',
        detail: 'Enforces schemas, cleans null/malformed records, and reconciles order-to-payment totals.',
      },
      {
        label: 'Gold',
        variant: 'cyan',
        detail: 'Builds curated dimensional and fact tables serialized to columnar Apache Parquet files.',
      },
      {
        label: 'BigQuery',
        variant: 'blue',
        detail: 'Loads Gold Parquet datasets into Google BigQuery tables partitioned for analytical queries.',
      },
      {
        label: 'Analytics',
        variant: 'primary-text',
        detail: 'Serves reconciled revenue, fulfillment latency, and cohort KPIs to downstream BI dashboards.',
      },
    ],
    contributions: [
      'Built a Bronze-Silver-Gold data architecture.',
      'Developed data transformation pipelines using Python and Pandas.',
      'Stored processed datasets using Apache Parquet.',
      'Integrated Google BigQuery for analytical storage.',
      'Implemented data quality validation and financial reconciliation.',
      'Created analytics-ready dimensional and fact tables.',
    ],
    notesTitle: 'Architecture & Data Modeling Notes',
    notesBody:
      'Raw Olist CSV files are ingested into the Bronze layer, standardized and validated in Silver (handling nulls, schema enforcement, and financial reconciliation), and modeled into dimensional and fact tables in the Gold layer stored as Apache Parquet before loading into Google BigQuery for downstream analytics.',
    notesToggleLabel: 'View Architecture Notes',
    stack: ['Python', 'Pandas', 'Apache Parquet', 'Google BigQuery', 'SQL'],
  },
  {
    id: 'minesafe',
    category: 'Computer Vision',
    kicker: 'PROJECT 02 · COMPUTER VISION',
    badge: 'Published in IJSART',
    badgeTone: 'blue',
    title: 'YOLO-MINESAFE – MINING WORKER FALL DETECTION AND ALERT SYSTEM',
    summary:
      'A real-time computer vision system designed to detect abnormal falls and improve worker safety in hazardous mining environments.',
    githubUrl: 'https://github.com/sameerahamed0',
    paperUrl: `${import.meta.env.BASE_URL}assets/aistudio/YOLO_Mine_Safe__Paper__5c7e3085.pdf`,
    paperFileName: 'YOLO-MineSafe_IJSART_Research_Paper.pdf',
    paperTitle:
      'YOLO-MineSafe: A Vision-Based Abnormal Fall Detection and Emergency Alert Framework for Isolated Mining Workers',
    paperVenue: 'IJSART · ISSN [ONLINE]: 2395-1052',
    paperAbstract:
      'Processes continuous mine surveillance video through a fine-tuned YOLOv8n model with posture-motion analysis, a 20-frame confirmation window at ≥0.4 confidence, and automated multi-channel alerts (annotated email, SMS, and local audio alarm).',
    pipelineLabel: 'Real-Time Inference Workflow',
    pipelineArrowColor: 'secondary',
    pipeline: [
      {
        label: 'Camera Feed',
        variant: 'default',
        detail: 'Streams continuous live surveillance video from underground or hazardous site cameras.',
      },
      {
        label: 'Frame Processing',
        variant: 'default',
        detail: 'OpenCV captures, resizes, and normalizes incoming video frames for low-latency inference.',
      },
      {
        label: 'YOLO Detection',
        variant: 'blue',
        detail: 'YOLOv8 detects personnel bounding boxes and tracks worker positions across sequential frames.',
      },
      {
        label: 'Fall Analysis',
        variant: 'default',
        detail: 'Evaluates bounding-box aspect ratio, vertical drop velocity, and multi-frame confirmation.',
      },
      {
        label: 'Emergency Alert',
        variant: 'cyan',
        detail: 'Dispatches automated email and SMS notifications via Flask when a confirmed fall occurs.',
      },
    ],
    contributions: [
      'Implemented YOLO-based object detection.',
      'Used OpenCV for real-time video processing.',
      'Developed fall detection and posture analysis logic.',
      'Implemented fall confirmation logic.',
      'Integrated automated email and SMS alerts.',
      'Published research in IJSART.',
    ],
    notesTitle: 'Safety Logic & Alerting',
    notesBody:
      'Continuous video frames are captured via OpenCV, passed through YOLOv8 for worker detection, and evaluated with posture and fall confirmation logic to filter transient motion before dispatching automated email and SMS emergency alerts through a Flask backend.',
    notesToggleLabel: 'View System Notes',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Deep Learning', 'Computer Vision', 'Flask'],
  },
  {
    id: 'attendance',
    category: 'Computer Vision',
    kicker: 'PROJECT 03 · FACE RECOGNITION',
    badge: 'Demonstrated at CMTI, Bengaluru',
    badgeTone: 'cyan',
    title: 'AI ATTENDANCE MANAGEMENT SYSTEM',
    summary:
      'A face-recognition-based attendance management application developed using OpenCV and Machine Learning.',
    githubUrl: 'https://github.com/sameerahamed0',
    contributions: [
      'Implemented face detection and recognition.',
      'Developed image preprocessing workflows.',
      'Worked on detection and recognition accuracy optimization.',
      'Demonstrated the working system at CMTI, Bengaluru.',
    ],
    stack: ['Python', 'OpenCV', 'Machine Learning', 'Computer Vision'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bdreamz',
    role: 'Data Science with AI Apprentice',
    company: 'BDreamz Global Solutions (Besant Technologies)',
    period: 'June 2026 – November 2026',
    accent: 'primary',
    bullets: [
      'Collected, cleaned, and validated datasets.',
      'Assisted in building Machine Learning and AI models.',
      'Performed data preprocessing and feature engineering.',
      'Collaborated on practical data science projects.',
      'Presented findings through visualizations.',
    ],
  },
  {
    id: 'vdart',
    role: 'Data Analytics Intern',
    company: 'VDart Academy',
    period: 'July 2025',
    accent: 'secondary',
    bullets: [
      'Performed data cleaning and analysis using Python and SQL.',
      'Created interactive Power BI dashboards.',
      'Supported business reporting and data quality analysis.',
    ],
  },
  {
    id: 'futurewise',
    role: 'Data Science Intern',
    company: 'FutureWise',
    period: 'August 2024 – September 2024',
    accent: 'secondary',
    bullets: [
      'Built data preprocessing pipelines.',
      'Performed feature engineering.',
      'Trained and evaluated machine learning models.',
      'Worked on model performance tuning.',
    ],
  },
  {
    id: 'svasti',
    role: 'AI & ML Intern',
    company: 'Svasti Technology Solutions',
    period: 'January 2024',
    accent: 'secondary',
    bullets: [
      'Worked on end-to-end machine learning workflows.',
      'Performed data preparation, model training, and validation.',
    ],
  },
];

export const EDUCATION_DATA = {
  degree: 'B.Tech (Honors) – Artificial Intelligence & Data Science',
  institution: 'M.A.M. College of Engineering and Technology, Anna University',
  years: '2022 – 2026',
  cgpa: 'CGPA: 8.2',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-python',
    title: 'Cisco Python Essentials 2',
    issuer: 'Cisco',
    year: '2026',
    accent: 'primary',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    year: '2026',
    accent: 'primary',
  },
  {
    id: 'ibm-cloud',
    title: 'IBM Cloud Computing Fundamentals',
    issuer: 'IBM',
    year: '2026',
    accent: 'secondary',
  },
  {
    id: 'ibm-genai',
    title: 'IBM Generative AI in Action',
    issuer: 'IBM',
    year: '2024',
    accent: 'primary',
  },
  {
    id: 'ibm-journey',
    title: 'IBM Journey to Cloud',
    issuer: 'IBM',
    year: '2024',
    accent: 'secondary',
  },
];
