import manifest from './course-manifest.json';

export type LessonMeta = {
  id: number;
  title: string;
  phase: string;
  domain: string;
  weight: string;
  tags: string;
  video: string;
  video_url: string;
  focus: string;
  file: string;
};

export type Lesson = LessonMeta & { content: string };

const lessonFiles = import.meta.glob('../content/lessons/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

export const lessons: Lesson[] = (manifest as LessonMeta[])
  .map((meta) => {
    const match = Object.entries(lessonFiles).find(([path]) => path.endsWith(meta.file));
    return { ...meta, content: match?.[1] ?? `# ${meta.title}\n\nLesson content could not be loaded.` };
  })
  .sort((a, b) => a.id - b.id);

export const domains = [
  { name: 'Network Infrastructure and Connectivity', weight: 25, range: '01.1–01.7', description: 'Physical links, IP addressing, clients, wireless and DHCP.' },
  { name: 'Switching and Network Access', weight: 25, range: '02.1–02.5', description: 'VLANs, trunks, EtherChannel, discovery and Rapid PVST+.' },
  { name: 'IP Routing', weight: 20, range: '03.1–03.4', description: 'Routing tables, static routes, OSPFv2/v3 and FHRP.' },
  { name: 'Network Services and Security', weight: 20, range: '04.1–04.7', description: 'AAA, secure files, NAT, DNS, ACLs, VPNs and Layer 2 security.' },
  { name: 'AI, and Network Operations and Management', weight: 10, range: '05.1–05.6', description: 'AI, management models, SNMP, Ansible and syslog.' },
];

export const phaseOrder = [
  'Foundations',
  'Network Infrastructure',
  'Switching and Network Access',
  'IP Routing',
  'Network Services and Security',
  'AI and Network Operations and Management',
  'Integrated Practice',
  'Exam Preparation',
  'Companion Track',
];
