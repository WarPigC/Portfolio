// Placeholder project entries ready for your full project list later.
// Projects with `caseStudyPath` render a same-tab button to their dedicated route.
export const PROJECTS = [
  {
    id: 'lims',
    title: 'Food Testing Lab LIMS',
    tagline: 'ISO/IEC 17025-aligned Laboratory Information Management System',
    summary:
      'Production LIMS with 4 role-based portals, automated .docx report generation, real-time Socket.IO updates, two-level caching, and 181 automated tests.',
    highlights: [
      '4 role-based portals (Admin, Admin Officer, Head, Analyst) used by ~15 lab staff.',
      'Automated .docx report generation + real-time Socket.IO status updates.',
      '139 Jest API tests + 42 Playwright E2E tests with GitHub Actions & Docker deployment.',
    ],
    stack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Docker'],
    caseStudyPath: '/lims',
    repoUrl: '',
    liveUrl: '',
    currentlyBuilding: false,
  },
  {
    id: 'ikigai',
    title: 'IKIGAI 2026 Hackathon Platform',
    tagline: '36-hour Hackathon Operations & Real-time Judging Platform',
    summary:
      'Event platform for 50 teams (200 participants) featuring atomic score updates, Socket.IO evaluator locking, QR entry passes, and live countdown.',
    highlights: [
      'Fixed lost-score race conditions using atomic MongoDB positional arrayFilters.',
      'Real-time evaluator locking and live admin progress tracking via Socket.IO rooms.',
      'QR entry passes, live camera attendance/kit scanning, and PDF/XLSX/CSV reports.',
    ],
    stack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    caseStudyPath: '/ikigai',
    repoUrl: '',
    liveUrl: '',
    currentlyBuilding: false,
  },
  {
    id: 'ramsita',
    title: 'RAMSITA 2026 Conference Platform',
    tagline: 'Multi-track Academic Conference Assessment & Management System',
    summary:
      'Digitizes participant registration, real-time evaluation, result consolidation, and bias-controlled report generation for live conference operations.',
    highlights: [
      'Role-based dashboards for admins, evaluators, judges, participants, and volunteers.',
      'Real-time evaluation consolidation and automated score report exports.',
    ],
    stack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Cloudinary'],
    caseStudyPath: '/ramsita',
    repoUrl: '',
    liveUrl: '',
    currentlyBuilding: false,
  },
  {
    id: 'hydrowatch',
    title: 'HydroWatch: IoT Water Quality Monitor',
    tagline: 'Real-time ESP32 + Firebase Water Tank Telemetry',
    summary:
      'Tracks pH, turbidity, TDS, and temperature in large water tanks and flags stale or contaminated water before it becomes unsafe.',
    highlights: [
      'C++ firmware for ESP32 sending readings over REST to Firebase RTDB (WiFi / SIM).',
      'Live React dashboard with threshold alerts.',
    ],
    stack: ['ESP32', 'C++', 'Firebase RTDB', 'React', 'Node.js'],
    caseStudyPath: '',
    repoUrl: '',
    liveUrl: '',
    currentlyBuilding: true,
  },
];
