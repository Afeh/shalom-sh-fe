export type Availability = 'on-site' | 'visiting' | 'referral' | 'confirm';

export type ServiceGroupId =
  | 'brain-spine-nerves'
  | 'surgery'
  | 'women-children'
  | 'medicine-diagnostics'
  | 'emergency';

export type Service = {
  id: string;
  name: string;
  group: ServiceGroupId;
  description: string;
  /** Render no availability wording until the hospital confirms (D2). */
  availability: Availability;
  /** Set to false to hide a service from every list in one edit. */
  published: boolean;
  /** Where the service appears in the Home bento. */
  home: 'large' | 'standard' | 'grouped' | 'hidden';
};

export type ServiceGroup = {
  id: ServiceGroupId;
  title: string;
};

export const serviceGroups: ServiceGroup[] = [
  { id: 'brain-spine-nerves', title: 'Brain, spine and nerves' },
  { id: 'surgery', title: 'Surgery' },
  { id: 'women-children', title: 'Women and children' },
  { id: 'medicine-diagnostics', title: 'Medicine and diagnostics' },
  { id: 'emergency', title: 'Emergency' },
];

export const services: Service[] = [
  {
    id: 'neurosurgery',
    name: 'Neurosurgery',
    group: 'brain-spine-nerves',
    description:
      'Diagnosis and surgical management of brain, spinal cord and peripheral nerve disorders',
    availability: 'confirm',
    published: true,
    home: 'large',
  },
  {
    id: 'neurology',
    name: 'Neurology',
    group: 'brain-spine-nerves',
    description:
      "Management of stroke, epilepsy, Parkinson's disease and other neurological conditions",
    availability: 'confirm',
    published: true,
    home: 'standard',
  },
  {
    id: 'neuropsychiatry',
    name: 'Neuropsychiatry',
    group: 'brain-spine-nerves',
    description: 'Assessment and management of neurological and psychiatric disorders',
    availability: 'confirm',
    published: true,
    home: 'hidden',
  },
  {
    id: 'general-surgery',
    name: 'General surgery',
    group: 'surgery',
    description: 'Surgical assessment and treatment of general surgical conditions',
    availability: 'confirm',
    published: true,
    home: 'grouped',
  },
  {
    id: 'paediatric-surgery',
    name: 'Paediatric surgery',
    group: 'surgery',
    description: 'Specialist surgical care for infants and children',
    availability: 'confirm',
    published: true,
    home: 'grouped',
  },
  {
    id: 'urological-surgery',
    name: 'Urological surgery',
    group: 'surgery',
    description:
      'Management of prostate disorders, urinary tract conditions and other urological diseases',
    availability: 'confirm',
    published: true,
    home: 'grouped',
  },
  {
    id: 'orthopaedics-trauma-surgery',
    name: 'Orthopaedics and trauma surgery',
    group: 'surgery',
    description: 'Management of musculoskeletal disorders, injuries and trauma',
    availability: 'confirm',
    published: true,
    home: 'standard',
  },
  {
    id: 'minimally-invasive-surgery',
    name: 'Minimally invasive surgery',
    group: 'surgery',
    description: 'Appropriate surgical procedures using minimally invasive techniques',
    availability: 'confirm',
    published: true,
    home: 'grouped',
  },
  {
    id: 'obstetrics-gynaecology',
    name: 'Obstetrics and gynaecology',
    group: 'women-children',
    description: "Women's healthcare, antenatal services and reproductive health",
    availability: 'confirm',
    published: true,
    home: 'standard',
  },
  {
    id: 'paediatrics-child-health',
    name: 'Paediatrics and child health',
    group: 'women-children',
    description: 'Preventive, diagnostic and therapeutic healthcare for children',
    availability: 'confirm',
    published: true,
    home: 'standard',
  },
  {
    id: 'internal-medicine',
    name: 'Internal medicine',
    group: 'medicine-diagnostics',
    description: 'Comprehensive adult medical consultations and management of medical conditions',
    availability: 'confirm',
    published: true,
    home: 'grouped',
  },
  {
    id: 'laboratory-services',
    name: 'Laboratory services',
    group: 'medicine-diagnostics',
    description: 'Diagnostic laboratory investigations supporting clinical decision-making',
    availability: 'confirm',
    published: true,
    home: 'grouped',
  },
  {
    id: 'emergency-services',
    name: '24-hour emergency services',
    group: 'emergency',
    description:
      'Emergency assessment and initial management of patients requiring urgent medical attention',
    availability: 'confirm',
    published: true,
    home: 'hidden',
  },
];

export const publishedServices: Service[] = services.filter((service) => service.published);

export const SERVICE_COUNT = publishedServices.length;

export function servicesInGroup(group: ServiceGroupId): Service[] {
  return publishedServices.filter((service) => service.group === group);
}

export function findService(id: string): Service | undefined {
  return publishedServices.find((service) => service.id === id);
}

/**
 * Home bento tiles. Deliberately uneven: the featured tile spans two rows, the
 * bottom group tiles share a row, and "All services" links to /services.
 */
export type HomeBento = {
  /** `link` renders a navigation tile; `group` lists the services it covers. */
  kind: 'service' | 'group' | 'link';
  id: string;
  serviceIds: string[];
};

export const homeBento: HomeBento[] = [
  { kind: 'service', id: 'neurosurgery', serviceIds: ['neurosurgery'] },
  { kind: 'service', id: 'neurology', serviceIds: ['neurology'] },
  {
    kind: 'service',
    id: 'orthopaedics-trauma-surgery',
    serviceIds: ['orthopaedics-trauma-surgery'],
  },
  { kind: 'service', id: 'obstetrics-gynaecology', serviceIds: ['obstetrics-gynaecology'] },
  {
    kind: 'service',
    id: 'paediatrics-child-health',
    serviceIds: ['paediatrics-child-health'],
  },
  {
    kind: 'group',
    id: 'surgery',
    serviceIds: [
      'general-surgery',
      'paediatric-surgery',
      'urological-surgery',
      'minimally-invasive-surgery',
    ],
  },
  {
    kind: 'group',
    id: 'medicine-diagnostics',
    serviceIds: ['internal-medicine', 'laboratory-services'],
  },
  { kind: 'link', id: 'all-services', serviceIds: [] },
];
