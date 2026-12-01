export type Service = {
  id: string;
  name: string;
  description: string;
  featured?: boolean;
  wide?: boolean;
  icon:
    | 'brain'
    | 'stethoscope'
    | 'scissors'
    | 'baby'
    | 'bone'
    | 'heartHandshake'
    | 'flask'
    | 'microscope'
    | 'ambulance';
};

export type Phone = {
  id: 'primary' | 'secondary';
  display: string;
  tel: string;
};

export type Principle = { title: string; body: string };
export type Commitment = { title: string; body: string };
export type Step = { title: string; body: string };

export type NavItem = { id: string; label: string };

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
  name: 'Shalom Specialist Hospital and Neurosurgical Center',
  shortName: 'Shalom Specialist Hospital',
  initials: 'S S H',
  email: 'shalomspecialisthospital@gmail.com',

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
    { id: 'services', label: 'Services' },
    { id: 'neurosurgery', label: 'Brain and spine' },
    { id: 'approach', label: 'How we work' },
    { id: 'outreach', label: 'Outreach' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

  spine: [
    { id: 'top', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'neurosurgery', label: 'Brain and spine' },
    { id: 'approach', label: 'How we work' },
    { id: 'outreach', label: 'Outreach' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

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
    intro: 'Eight specialties and 24-hour emergency care, all in one hospital in Ibadan.',
    featureLink: 'See brain and spine care',
    emergencyName: '24-hour emergency services',
    emergencyDescription: 'Urgent care at any hour. Call ahead if you can.',
    tiles: [
      {
        id: 'neurosurgical',
        name: 'Neurosurgical (Brain & Spine)',
        description: 'Surgery and specialist care for conditions of the brain, spine and nerves.',
        featured: true,
        icon: 'brain',
      },
      {
        id: 'general-medicine',
        name: 'General medicine',
        description: 'Diagnosis and treatment of adult illnesses, with follow-up care.',
        icon: 'stethoscope',
      },
      {
        id: 'general-surgery',
        name: 'General surgery',
        description: 'Planned and emergency operations by our surgical team.',
        icon: 'scissors',
      },
      {
        id: 'paediatric-surgery',
        name: 'Paediatric surgery',
        description: 'Surgical care for babies and children.',
        icon: 'baby',
      },
      {
        id: 'orthopaedic-surgery',
        name: 'Orthopaedic surgery',
        description: 'Treatment for bone, joint and fracture problems.',
        icon: 'bone',
      },
      {
        id: 'antenatal-childcare',
        name: 'Antenatal and childcare',
        description: 'Care for mothers during pregnancy and for children after birth.',
        wide: true,
        icon: 'heartHandshake',
      },
      {
        id: 'laboratory',
        name: 'Laboratory services',
        description: "Tests and diagnostics that support your doctor's decisions.",
        wide: true,
        icon: 'flask',
      },
      {
        id: 'minimally-invasive',
        name: 'Minimally invasive surgery',
        description: 'Operations through small cuts where suitable, which can mean a shorter recovery.',
        wide: true,
        icon: 'microscope',
      },
    ] satisfies Service[],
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

  commitments: {
    heading: 'What we hold ourselves to',
    intro: 'We organize our work around six commitments.',
    items: [
      {
        title: 'Efficiency',
        body: 'We use your time and our resources well, from the front desk to the theatre.',
      },
      {
        title: 'Effectiveness',
        body: 'Treatment is chosen for results that matter to your health.',
      },
      {
        title: 'Expertise',
        body: 'Specialists lead care in their own field.',
      },
      {
        title: 'Empathy',
        body: 'We listen first and explain in plain language.',
      },
      {
        title: "Patient's satisfaction",
        body: 'We ask how we did and act on the answers.',
      },
      {
        title: 'Clinical competence',
        body: 'Our clinicians keep their skills current and work to recognized standards.',
      },
    ] satisfies Commitment[],
  },

  approach: {
    heading: 'How we work',
    principles: [
      {
        title: 'Patient-centered care',
        body: 'Empathy, respect and personal attention are part of every service.',
      },
      {
        title: 'Research and innovation',
        body: 'We take part in research and adopt better methods so treatment and outcomes keep improving.',
      },
      {
        title: 'Community outreach and education',
        body: 'We run community health programs, prevention work and awareness campaigns.',
      },
      {
        title: 'Partnerships',
        body: 'We work with other hospitals, professionals and organizations to make care better and easier to reach.',
      },
      {
        title: 'Ethical and transparent practice',
        body: 'We act with integrity in everything we do, so you can trust the care you receive.',
      },
    ] satisfies Principle[],
    visionLabel: 'Our vision',
    vision:
      'Our vision is to provide comprehensive and compassionate healthcare, setting the standard for innovation, patient-centered care, and medical excellence in the field.',
    missionLabel: 'Our mission',
    mission:
      'Our mission is to deliver exceptional and specialized healthcare services through a multidisciplinary approach, focusing on neurosurgery, general and pediatric surgery, obstetrics and gynecology, and laboratory diagnostics.',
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
