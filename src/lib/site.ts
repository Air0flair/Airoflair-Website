export const INSPECT_SIGNUP_URL = 'https://inspect.airoflair.com/signup';
export const INSPECT_LOGIN_URL = 'https://inspect.airoflair.com';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/airoflair-inspect/id6443913558';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.inspectmobile';

export const inspectPlans = [
  {
    name: 'Starter', monthly: '$199.99', annual: '$1,999.99', users: '10 users',
    description: 'Core inspection management for teams building consistent reporting workflows.',
    features: ['Inspection templates', 'Assigned inspections', 'Reports Centre', 'Company dashboard', '10 users'],
  },
  {
    name: 'Professional', monthly: '$399.99', annual: '$3,999.99', users: '10 users', featured: true,
    description: 'Inspection management with additional anomaly and equipment control.',
    features: ['Everything in Starter', 'Anomaly management', 'Equipment management', 'Reports Centre', '10 users'],
  },
  {
    name: 'Team', monthly: '$599.99', annual: '$5,999.99', users: 'Unlimited users',
    description: 'Complete Inspect capability for larger inspection and integrity teams.',
    features: ['Everything in Professional', 'Temporary repairs', 'Risk-based inspection', 'Unlimited users'],
  },
  {
    name: 'Enterprise', monthly: 'Custom', annual: 'Tailored quotation', users: 'Custom scope', custom: true,
    description: 'Custom inspection and integrity management systems designed around your operation.',
    features: ['Custom inspection workflows', 'Bespoke company configuration', 'Custom integrations & reporting', 'Implementation support'],
  },
] as const;

export type DigitalProduct = {
  id: string;
  name: string;
  overline: string;
  description: string;
  features: string[];
  number: string;
};

export const digitalProducts: DigitalProduct[] = [
  {
    id: 'airoflair-ai', number: '01', name: 'Airoflair AI', overline: 'Visual inspection intelligence',
    description: 'AI-assisted analysis of inspection photographs and field observations to prepare structured, editable technical summaries for qualified review.',
    features: ['Photo and observation capture', 'AI-assisted summary drafting', 'Review before issue'],
  },
  {
    id: 'asset-intelligence', number: '02', name: 'Airoflair Asset Intelligence', overline: 'Technical information, connected',
    description: 'A unified workspace for asset records, inspection histories, reports and technical information, with search and contextual intelligence.',
    features: ['Asset and component knowledge', 'Inspection history', 'Searchable technical records'],
  },
  {
    id: 'maintenance-intelligence', number: '03', name: 'Airoflair Maintenance Intelligence', overline: 'Maintenance & reliability',
    description: 'Bring maintenance actions, asset history, recurring defects and planned follow-up into a connected, manageable environment.',
    features: ['Equipment maintenance history', 'Assigned actions', 'Work and priority visibility'],
  },
  {
    id: 'planner', number: '04', name: 'Airoflair Planner', overline: 'Planning & scheduling',
    description: 'A configurable planning workspace with a sliding project timeline, movable activities, departments and assigned users.',
    features: ['Timeline scheduling', 'Department-based planning', 'Responsibilities & milestones'],
  },
  {
    id: 'learn', number: '05', name: 'Airoflair Learn', overline: 'Training & learning management',
    description: 'Computer-based training across safety, operational and business topics, with learner dashboards, assignment controls and quiz tracking.',
    features: ['Admin-assigned modules', '80% quiz pass mark', 'Retakes and learner progress'],
  },
];
