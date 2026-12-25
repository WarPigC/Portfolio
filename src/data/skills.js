// Canonical skill definitions with tree-shaken Simple Icons slugs (or Lucide fallback)
export const SKILLS = [
  { name: 'C++', si: 'cplusplus', color: '#89b4fa' },
  { name: 'Python', si: 'python', color: '#f9e2af' },
  { name: 'JavaScript', si: 'javascript', color: '#f9e2af' },
  { name: 'TypeScript', si: 'typescript', color: '#89b4fa' },
  { name: 'Java', si: 'openjdk', color: '#fab387' },
  { name: 'SQL', lucide: 'Database', color: '#94e2d5' },
  { name: 'Node.js', si: 'nodedotjs', color: '#a6e3a1' },
  { name: 'React', si: 'react', color: '#89dceb' },
  { name: 'Express', si: 'express', color: '#cdd6f4' },
  { name: 'Fastify', si: 'fastify', color: '#cdd6f4' },
  { name: 'REST APIs', lucide: 'Webhook', color: '#cba6f7' },
  { name: 'Socket.IO', si: 'socketdotio', color: '#cdd6f4' },
  { name: 'JWT Auth', si: 'jsonwebtokens', color: '#f38ba8' },
  { name: 'Tailwind CSS', si: 'tailwindcss', color: '#74c7ec' },
  { name: 'Vite', si: 'vite', color: '#cba6f7' },
  { name: 'MongoDB', si: 'mongodb', color: '#a6e3a1' },
  { name: 'PostgreSQL', si: 'postgresql', color: '#89b4fa' },
  { name: 'MySQL', si: 'mysql', color: '#74c7ec' },
  { name: 'Firebase', si: 'firebase', color: '#fab387' },
  { name: 'Git', si: 'git', color: '#f38ba8' },
  { name: 'Docker', si: 'docker', color: '#89b4fa' },
  { name: 'Nginx', si: 'nginx', color: '#a6e3a1' },
  { name: 'GitHub Actions', si: 'githubactions', color: '#89b4fa' },
  { name: 'Linux', si: 'linux', color: '#f9e2af' },
  { name: 'Bash', si: 'gnubash', color: '#a6e3a1' },
  { name: 'Jest', si: 'jest', color: '#f38ba8' },
  { name: 'Playwright', lucide: 'TestTube2', color: '#a6e3a1' },
  { name: 'Raspberry Pi', si: 'raspberrypi', color: '#f38ba8' },
  { name: 'ESP32', si: 'espressif', color: '#f38ba8' },
];

const SKILL_BY_NAME = Object.fromEntries(SKILLS.map((s) => [s.name, s]));

const resolveItem = (label, sourceName = label) => {
  const base = SKILL_BY_NAME[sourceName] || { color: '#cdd6f4' };
  return {
    label,
    si: base.si,
    lucide: base.lucide,
    color: base.color,
  };
};

// Two-lane architectural stack map
export const SKILL_LANES = [
  {
    id: 'web',
    label: 'Web',
    subtitle: 'request path',
    stages: [
      {
        id: 'web-browser',
        label: 'Browser',
        items: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'JavaScript'].map((n) =>
          resolveItem(n)
        ),
      },
      {
        id: 'web-api',
        label: 'API',
        items: ['Node.js', 'Express', 'Fastify', 'Socket.IO', 'JWT Auth', 'REST APIs'].map((n) =>
          resolveItem(n)
        ),
      },
      {
        id: 'web-data',
        label: 'Data',
        items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'SQL'].map((n) => resolveItem(n)),
      },
      {
        id: 'web-infra',
        label: 'Infra & Quality',
        items: [
          'Docker',
          'Nginx',
          'GitHub Actions',
          'Linux',
          'Git',
          'Jest',
          'Playwright',
        ].map((n) => resolveItem(n)),
      },
    ],
  },
  {
    id: 'systems',
    label: 'Systems & hardware',
    subtitle: 'edge telemetry & core',
    stages: [
      {
        id: 'sys-device',
        label: 'Device',
        items: [resolveItem('ESP32')],
      },
      {
        id: 'sys-firmware',
        label: 'Firmware',
        items: [resolveItem('C++ firmware', 'C++')],
      },
      {
        id: 'sys-cloud',
        label: 'Telemetry Store',
        items: [resolveItem('Firebase RTDB', 'Firebase')],
      },
    ],
    companion: {
      id: 'sys-companion',
      label: 'Also in systems',
      items: ['Raspberry Pi', 'Bash', 'Linux', 'C++', 'Python', 'Java'].map((n) =>
        resolveItem(n)
      ),
    },
  },
];
