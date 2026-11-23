export type DigitalProduct = {
  id: string;
  name: string;
  shortName: string;
  category: string;
  summary: string;
  features: string[];
  color: string;
  icon: 'sparkles' | 'database' | 'graduation' | 'wrench' | 'calendar';
};

export const digitalProducts: DigitalProduct[] = [
  {
    id: 'airoflair-ai',
    name: 'Airoflair AI',
    shortName: 'AI',
    category: 'Visual inspection intelligence',
    summary: 'Upload inspection photographs, identify observations worth reviewing and turn field notes into structured inspection summaries.',
    features: ['Photo-assisted observation drafting', 'Inspection summaries and professional report text', 'Review and edit every AI suggestion', 'Company-controlled user access'],
    color: 'blue',
    icon: 'sparkles',
  },
  {
    id: 'asset-intelligence',
    name: 'Airoflair Asset Intelligence',
    shortName: 'Asset Intelligence',
    category: 'Your information powerhouse',
    summary: 'Bring technical records, inspection histories, documents and asset knowledge together into one searchable intelligence workspace.',
    features: ['Search across asset and equipment records', 'Review inspection and anomaly history', 'Organise references and technical knowledge', 'Company-wide information visibility'],
    color: 'indigo',
    icon: 'database',
  },
  {
    id: 'maintenance-intelligence',
    name: 'Airoflair Maintenance Intelligence',
    shortName: 'Maintenance Intelligence',
    category: 'Maintenance & reliability',
    summary: 'Organise maintenance history, equipment actions, recurring defects and work priorities across assets and teams.',
    features: ['Maintenance activities and equipment history', 'Recurring issue and defect visibility', 'Team and department assignments', 'Status and follow-up dashboards'],
    color: 'orange',
    icon: 'wrench',
  },
  {
    id: 'planner',
    name: 'Airoflair Planner',
    shortName: 'Planner',
    category: 'Visual planning & scheduling',
    summary: 'Plan projects on a sliding timeline with movable activity tiles, departments, assigned users and clearly visible dates.',
    features: ['Interactive date timeline and movable tasks', 'Create departments and assign members', 'View projects by people, team and schedule', 'Plan and track progress in one workspace'],
    color: 'violet',
    icon: 'calendar',
  },
  {
    id: 'learn',
    name: 'Airoflair Learn',
    shortName: 'Learn',
    category: 'Training & learning management',
    summary: 'Assign workplace training across industries, track team progress and manage courses, quiz results and completions from one dashboard.',
    features: ['Industry training modules for safety, operations and cybersecurity', 'Assign courses to individuals and departments', '80% quiz pass mark with unlimited retakes after a failure', 'Learner dashboards and detailed company admin reporting'],
    color: 'teal',
    icon: 'graduation',
  },
];

export const inspectPlans = [
  { name: 'Starter', monthly: '$199.99', yearly: '$1,999.99', users: '10 users', description: 'Core inspection workflows for growing teams.', features: ['Dashboard & Inspection Templates', 'Assigned Inspections', 'Reports Centre', '10 users'] },
  { name: 'Professional', monthly: '$399.99', yearly: '$3,999.99', users: '10 users', description: 'Advanced inspections, anomalies and equipment.', features: ['Everything in Starter', 'Anomaly Management', 'Equipment', '10 users'], popular: true },
  { name: 'Team', monthly: '$599.99', yearly: '$5,999.99', users: 'Unlimited users', description: 'Full Inspect capability for large teams.', features: ['Everything in Professional', 'Temporary Repairs', 'Risk Based Inspection', 'Unlimited users'] },
  { name: 'Enterprise', monthly: 'Custom', yearly: 'Tailored quote', users: 'Custom scope', description: 'Tailored inspection and integrity management systems.', features: ['Custom inspection workflows', 'Custom integrations and reporting', 'Dedicated implementation', 'Contact for pricing'] },
];

export const INSPECT_LOGIN = 'https://inspect.airoflair.com';
export const INSPECT_SIGNUP = 'https://inspect.airoflair.com/signup';
export const INSPECT_APPLE = 'https://apps.apple.com/us/app/airoflair-inspect/id6443913558';
export const INSPECT_GOOGLE = 'https://play.google.com/store/apps/details?id=com.inspectmobile';
