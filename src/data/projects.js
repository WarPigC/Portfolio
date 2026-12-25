// placeholder data — replace entries below with your real projects; the UI needs zero changes.
// Short 7-character hex IDs are derived deterministically from `slug` in ProjectList.jsx.
// Fields:
//   slug, title, summary, outcome, metric, domain ("web" | "systems" | "iot"),
//   status ("live" | "shipped" | "in-progress"), featured (boolean),
//   year, date ("YYYY-MM"), stack (string[]), links { caseStudy?, live?, code? }, repo?
export const PROJECTS = [
  // Featured (shown under "main", expanded by default)
  {
    slug: 'food-testing-lab-lims',
    title: 'Food Testing Lab LIMS',
    summary:
      'ISO/IEC 17025-aligned laboratory system with 4 role-based portals, automated .docx reports, and real-time updates.',
    outcome:
      'Digitized sample tracking, retests, and custody handovers with two-level caching (IndexedDB + node-cache), cursor pagination, 139 Jest API tests, and 42 Playwright E2E tests deployed via Docker and GitHub Actions.',
    metric: '~15 lab staff',
    domain: 'web',
    status: 'live',
    featured: true,
    year: 2026,
    date: '2026-04',
    stack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Docker'],
    links: {
      caseStudy: '/lims',
      live: 'https://example.com/lims',
      code: 'https://github.com/WarPigC/lims-placeholder',
    },
  },
  {
    slug: 'ikigai-2026-hackathon',
    title: 'IKIGAI 2026 Hackathon Platform',
    summary:
      'Operations and live judging platform for a 36-hour hackathon with atomic score updates and QR entry passes.',
    outcome:
      'Eliminated lost-score race conditions using atomic MongoDB positional arrayFilters tested under 250 parallel requests. Replaced 10-second polling with Socket.IO evaluator locking, crash-recoverable countdown, and PDF/XLSX/CSV score exports.',
    metric: '200 participants',
    domain: 'web',
    status: 'shipped',
    featured: true,
    year: 2026,
    date: '2026-03',
    stack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    links: {
      caseStudy: '/ikigai',
      code: 'https://github.com/WarPigC/ikigai-placeholder',
    },
  },
  {
    slug: 'ramsita-2026-conference',
    title: 'RAMSITA 2026 Conference Platform',
    summary:
      'Multi-track academic conference assessment system covering registration, evaluation, and consolidated reporting.',
    outcome:
      'Unified role-based dashboards for admins, evaluators, judges, participants, and volunteers to run bias-controlled scoring and instant result consolidation across live conference tracks.',
    metric: '25+ evaluators',
    domain: 'web',
    status: 'shipped',
    featured: true,
    year: 2026,
    date: '2026-02',
    stack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Cloudinary'],
    links: {
      caseStudy: '/ramsita',
      code: 'https://github.com/WarPigC/ramsita-placeholder',
    },
  },

  // Remaining finished (placeholder data, newest first)
  {
    slug: 'cpp-epoll-http-server',
    title: 'Epoll HTTP/1.1 Server',
    summary:
      'Event-driven non-blocking HTTP server in modern C++ with keep-alive connections and static file streaming.',
    outcome:
      'Built from raw POSIX sockets and Linux epoll with a fixed thread pool, zero-copy sendfile static serving, and graceful signal shutdown for benchmarking concurrent connections.',
    metric: '4.2k req/s local',
    domain: 'systems',
    status: 'shipped',
    featured: false,
    year: 2026,
    date: '2026-01',
    stack: ['C++20', 'Linux', 'epoll', 'CMake'],
    links: {
      code: 'https://github.com/WarPigC/epoll-http-placeholder',
    },
  },
  {
    slug: 'deskflow-support-triage',
    title: 'DeskFlow Support Triage',
    summary:
      'Internal ticket triage workspace with SLA timers, role-scoped queues, and automated status transitions.',
    outcome:
      'Reduced manual ticket routing with priority queues, webhook notifications, and clean PostgreSQL audit logs.',
    metric: '3 role queues',
    domain: 'web',
    status: 'live',
    featured: false,
    year: 2025,
    date: '2025-12',
    stack: ['React', 'TypeScript', 'Fastify', 'PostgreSQL'],
    links: {
      live: 'https://example.com/deskflow',
      code: 'https://github.com/WarPigC/deskflow-placeholder',
    },
  },
  {
    slug: 'wal-kv-store',
    title: 'Mini WAL Key-Value Store',
    summary:
      'Crash-safe embedded key-value engine using an append-only write-ahead log and segmented compaction.',
    outcome:
      'Guaranteed durability across abrupt exits via CRC-checked log records, periodic snapshotting, and an in-memory index rebuilt on startup.',
    metric: '100% crash recovery',
    domain: 'systems',
    status: 'shipped',
    featured: false,
    year: 2025,
    date: '2025-10',
    stack: ['C++', 'POSIX I/O', 'GoogleTest'],
    links: {
      code: 'https://github.com/WarPigC/wal-kv-placeholder',
    },
  },
  {
    slug: 'docugen-report-service',
    title: 'DocuGen Template Engine',
    summary:
      'Headless Node.js service that fills structured JSON payloads into validated .docx and PDF deliverables.',
    outcome:
      'Extracted templated report generation into a reusable worker API with schema validation and streaming downloads.',
    metric: '< 400ms render',
    domain: 'web',
    status: 'shipped',
    featured: false,
    year: 2025,
    date: '2025-09',
    stack: ['Node.js', 'Fastify', 'TypeScript', 'Docker'],
    links: {
      code: 'https://github.com/WarPigC/docugen-placeholder',
    },
  },
  {
    slug: 'env-node-mesh',
    title: 'Campus Air & Temp Sensor Node',
    summary:
      'Low-power ESP32 environmental node logging temperature, humidity, and air quality readings over MQTT.',
    outcome:
      'Implemented deep-sleep duty cycling and retry buffering to stay reliable on intermittent WiFi links.',
    metric: '14-day battery',
    domain: 'iot',
    status: 'shipped',
    featured: false,
    year: 2025,
    date: '2025-08',
    stack: ['ESP32', 'C++', 'MQTT', 'Raspberry Pi'],
    links: {
      code: 'https://github.com/WarPigC/env-node-placeholder',
    },
  },
  {
    slug: 'cert-vault-index',
    title: 'Credential Ledger App',
    summary:
      'Lightweight web index for cataloging verifiable course badges, expiry dates, and direct Credly links.',
    outcome:
      'Consolidated scattered PDF and badge links into one searchable static registry with zero runtime backend.',
    metric: '13 credentials',
    domain: 'web',
    status: 'live',
    featured: false,
    year: 2025,
    date: '2025-07',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    links: {
      live: 'https://example.com/creds',
      code: 'https://github.com/WarPigC/cert-vault-placeholder',
    },
  },
  {
    slug: 'log-tail-cli',
    title: 'StreamTail Log Filter CLI',
    summary:
      'Fast terminal utility to watch rotating service logs, highlight errors, and summarize spike windows.',
    outcome:
      'Replaced ad-hoc grep pipelines on the Raspberry Pi host with colored level filtering and JSON pretty-printing.',
    metric: 'Single binary',
    domain: 'systems',
    status: 'shipped',
    featured: false,
    year: 2025,
    date: '2025-06',
    stack: ['C++', 'Linux', 'Bash'],
    links: {
      code: 'https://github.com/WarPigC/streamtail-placeholder',
    },
  },

  // Working tree (in-progress, listed last — must include `repo` to render)
  {
    slug: 'hydrowatch-water-monitor',
    title: 'HydroWatch: IoT Water Quality Monitor',
    summary:
      'Goal: track pH, turbidity, TDS, and temperature in water tanks and flag unsafe water before use.',
    outcome:
      'ESP32 C++ firmware streams readings over REST (WiFi/SIM) to Firebase RTDB; currently refining calibration drift alerts and offline retry logic.',
    metric: '',
    domain: 'iot',
    status: 'in-progress',
    featured: false,
    year: 2026,
    date: '2026-04',
    stack: ['ESP32', 'C++', 'Firebase RTDB', 'React', 'Node.js'],
    repo: 'https://github.com/WarPigC/hydrowatch-placeholder',
    links: {
      code: 'https://github.com/WarPigC/hydrowatch-placeholder',
    },
  },
  {
    slug: 'sim3d-physics-sandbox',
    title: 'Sim3D Sandbox Engine',
    summary:
      'Goal: lightweight C++ rigid-body viewport with CMake builds for testing collision broad-phase ideas.',
    outcome:
      'Scene loop and basic bounding-volume checks compile locally; next milestone is deterministic fixed-timestep stepping and spatial hashing.',
    metric: '',
    domain: 'systems',
    status: 'in-progress',
    featured: false,
    year: 2026,
    date: '2026-04',
    stack: ['C++', 'CMake', 'Linux'],
    repo: 'https://github.com/WarPigC/sim3d-placeholder',
    links: {
      code: 'https://github.com/WarPigC/sim3d-placeholder',
    },
  },
];
