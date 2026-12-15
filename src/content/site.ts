export type Phone = {
  id: 'primary' | 'secondary';
  display: string;
  tel: string;
};

export type Principle = { title: string; body: string };
export type Step = { title: string; body: string };

export type NavItem = { id: string; label: string; to: string };

export const primaryPhone: Phone = {
  id: 'primary',
  display: '0803 385 8033',
  tel: '+2348033858033',
};

export const secondaryPhone: Phone = {
  id: 'secondary',
  display: '0803 489 1880',
  tel: '+2348034891880',
};

export const site = {
  // D1: keep "Center" (the live name) until the CAC certificate is checked.
  name: 'Shalom Specialist Hospital and Neurosurgical Center',
  shortName: 'Shalom Specialist Hospital',
  initials: 'S S H',
  email: 'shalomspecialisthospital@gmail.com',

  // D3: switch to https://shalomhospitals.com only after it points to the Vercel project.
  url: 'https://shalomspecialisthospital.vercel.app',
  tagline: 'Excellence in Care. Compassion in Service. Faith in God.',

  phones: [primaryPhone, secondaryPhone] satisfies Phone[],

  address: {
    lines: ['No 71, Tola-Adeniyi Bus Stop, Oke Agbara,', 'Bodija-Ashi Road, Ibadan, Oyo State, Nigeria'],
    full: 'No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road, Ibadan, Oyo State, Nigeria',
    mapsQuery:
      'No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road, Ibadan, Oyo State, Nigeria',
    // Approximate Bodija-Ashi Road area. Exact coordinates are listed in CONFIRM.md.
    mapCenter: { lat: 7.4145, lon: 3.902 },
  },

  whatsapp: {
    number: '2348033858033',
    prefill: 'Hello, I would like to ask about care at Shalom Specialist Hospital.',
  },

  // Only confirmed links belong here. Both social URLs are unconfirmed (see CONFIRM.md).
  social: [] as { label: string; href: string }[],

  nav: [
    { id: 'about', label: 'About', to: '/about' },
    { id: 'services', label: 'Services', to: '/services' },
    { id: 'founder', label: 'Our founder', to: '/founder' },
    { id: 'contact', label: 'Contact', to: '/#contact' },
  ] satisfies NavItem[],

  // D12: add numbers here once supplied; rows without a value are hidden.
  registrations: [
    { label: 'CAC registration', value: '' },
    { label: 'Oyo State health ministry facility registration', value: '' },
    { label: 'MDCN facility registration', value: '' },
  ] as { label: string; value: string }[],

  hero: {
    h1: 'Specialist hospital care in Ibadan, including brain and spine surgery',
    sub: 'We provide clinical, surgical and emergency care. Our emergency services are open 24 hours a day.',
    primaryCta: 'Call emergency 0803 385 8033',
    secondaryCta: 'Request an appointment',
    statusChip: 'Emergency care open 24 hours',
    directions: 'Get directions',
    photoDescription: 'Front entrance of the hospital, with the sign visible',
  },

  emergency: {
    text: 'In an emergency, call us now. We are open 24 hours.',
    note: 'If someone cannot wait, go to the nearest emergency department or call your local emergency number.',
  },

  services: {
    heading: 'Our services',
    intro: 'Specialist and general care, with emergency services open 24 hours a day.',
    featureLink: 'See brain and spine care',
    emergencyName: '24-hour emergency services',
    emergencyDescription: 'Urgent care at any hour. Call ahead if you can.',
  },

  pillars: {
    heading: 'What we hold ourselves to',
    intro: 'Our care rests on six principles.',
  },

  neurosurgery: {
    heading: 'Brain and spine surgery in Ibadan',
    body: 'The Center is a private hospital offering standard neurosurgical services in Ibadan and the surrounding area. Neurosurgery works alongside our general, paediatric and orthopaedic surgery so your care is coordinated.',
    facts: [
      {
        title: 'Specialist assessment',
        body: 'A surgeon will assess your condition, explain the findings and discuss the next steps.',
      },
      {
        title: 'A plan for your needs',
        body: 'Your recommended care is based on your diagnosis and individual assessment.',
      },
      {
        title: 'One coordinated team',
        body: 'Neurosurgery, general surgery, paediatrics, orthopaedics and laboratory diagnostics work together.',
      },
    ] satisfies { title: string; body: string }[],
    stepsHeading: 'What to expect',
    steps: [
      {
        title: 'Call or send a request',
        body: 'We will ring you back to arrange a consultation.',
      },
      {
        title: 'Meet the surgeon',
        body: 'You are examined, and tests are ordered if needed.',
      },
      {
        title: 'Agree a plan',
        body: 'We explain your options, the process and the next steps before anything is done.',
      },
    ] satisfies Step[],
    cta: 'Request a neurosurgery consultation',
    photoDescription: 'Operating theatre prepared for neurosurgery',
  },

  outreach: {
    heading: 'Part of Shalom Evangelical Healthcare Outreach',
    body: 'The hospital is a subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO), a CAC-registered non-governmental organization. SEHCO takes free medical services and the gospel of Christ to the doorsteps of socio-economically challenged people in Ibadan and its environs.',
    clarity:
      "Outreach services are provided by SEHCO. Services at the hospital are charged according to the hospital's fee schedule.",
    quote:
      'By steadfastly adhering to our mission, we aim to make a lasting impact on the health and well-being of individuals and communities we serve, setting a benchmark for excellence in specialized medical care.',
    photoDescription: 'A SEHCO community outreach clinic',
  },

  contact: {
    heading: 'Contact us',
    details: {
      addressLabel: 'Address',
      phonesLabel: 'Phone',
      whatsappLabel: 'Message us on WhatsApp',
      emailLabel: 'Email',
      hoursLabel: 'Hours',
      hours: 'Emergency: open 24 hours. Clinics and appointments: hours to be confirmed.',
      directions: 'Get directions',
    },
    map: {
      button: 'Show map',
      loading: 'Loading map',
      title: 'Map showing the hospital on Bodija-Ashi Road, Ibadan',
      note: 'The map loads only when you ask for it, to save data.',
    },
    form: {
      heading: 'Request an appointment',
      helper: 'Send your details and we will call you back. For an emergency, call now instead.',
      name: 'Full name',
      phone: 'Phone number',
      phoneHint: 'For example 0803 385 8033',
      email: 'Email',
      emailOptional: 'Optional',
      service: 'What do you need?',
      servicePlaceholder: 'Choose a service',
      serviceNotSure: 'Not sure',
      day: 'Preferred day',
      message: 'Message',
      messageHelper: 'Please do not include detailed medical history here.',
      messageOptional: 'Optional',
      consent: 'I agree that the hospital may contact me about this request.',
      consentPrivacyLink: 'See the privacy notice.',
      submit: 'Send request',
      sending: 'Sending…',
      requiredNote: 'Fields marked with an asterisk are required.',
      summaryTitle: 'Check these details',
      tooFast:
        'The form was sent too quickly. Check your details and try again, or call 0803 385 8033.',
      successTitle: 'Request sent. We will call you on {phone}.',
      successUrgent: 'If this is urgent, call 0803 385 8033 now.',
      fallbackTitle: 'We could not send your request.',
      fallbackBody: 'Check your connection and try again, or call 0803 385 8033.',
      whatsappFallback: 'Send these details on WhatsApp',
      whatsappMessage: 'Hello, I would like to request an appointment.',
      callNow: 'Call 0803 385 8033',
      tryAgain: 'Try the form again',
    },
  },

  footer: {
    subsidiary: 'A subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO).',
    legalName: 'Shalom Specialist Hospital and Neurosurgical Center',
    privacy: 'Privacy notice',
    disclaimer: 'Information on this website does not replace advice from a doctor.',
    navLabel: 'Footer',
    hospitalHeading: 'Hospital',
    contactHeading: 'Contact',
    registrationsHeading: 'Registrations',
  },

  privacy: {
    title: 'Privacy notice',
    intro:
      'This notice explains what happens to the personal information you send through this website. It follows the Nigeria Data Protection Act 2023.',
    sections: [
      {
        title: 'What we collect',
        body: 'Your name, phone number, email address if you give one, the service you are asking about, a preferred day and any message you write. We also receive the time you sent the request.',
      },
      {
        title: 'Why we collect it',
        body: 'Only to contact you about your appointment request and to arrange your care. We do not sell your information or use it for advertising.',
      },
      {
        title: 'How long we keep it',
        body: 'Request details are kept only as long as needed to answer your request and meet our record-keeping duties.',
      },
      {
        title: 'Who to contact',
        body: 'For questions about your information, or to ask for a copy or deletion, contact the hospital on 0803 385 8033 or at shalomspecialisthospital@gmail.com.',
      },
    ],
    close: 'Close',
    // TODO(client): the legal contact must approve this wording before launch.
  },

  mobileBar: {
    call: 'Call',
    whatsapp: 'WhatsApp',
    directions: 'Directions',
  },
} as const;
