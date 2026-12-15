export type TimelineEntry = {
  id: string;
  /** A year, "September 2000", or a descriptive label when the year is unknown. */
  dateLabel: string;
  title: string;
  body: string;
  confirm?: boolean;
};

export type Credential = {
  label: string;
  confirm?: boolean;
};

export type TrainingCountry = {
  country: string;
  items: string[];
};

export type Founder = {
  name: string;
  titles: string[];
  credentialsShort: string;
  credentialsFull: Credential[];
  portrait: { src?: string; alt: string; width: number; height: number };
  summary: string;
  positioning: string;
  atAGlance: { text: string; confirm?: boolean }[];
  whyShalom: {
    heading: string;
    paragraphs: string[];
    quote: string;
    quoteCaption: string;
  };
  career: {
    heading: string;
    intro: string;
    timeline: TimelineEntry[];
    responsibilitiesHeading: string;
    responsibilities: string[];
  };
  training: {
    heading: string;
    intro: string;
    countries: TrainingCountry[];
    leadershipLine: string;
    closing: string;
  };
  innovation: {
    heading: string;
    body: string;
    photos: { src?: string; alt: string; width: number; height: number }[];
    caption: string;
    confirmNote: string;
  };
  research: {
    body: string;
    interestsHeading: string;
    interests: string[];
    note: string;
    publicationsUrl?: string;
  };
  faithAndService: {
    heading: string;
    body: string;
  };
  cta: {
    heading: string;
    primary: string;
    secondary: string;
  };
};

export const founder: Founder = {
  name: 'Prof. Timothy Olugbenga Odebode',
  titles: ['Founder and Medical Director', 'Professor of Neurosurgery and Consultant Neurosurgeon'],
  credentialsShort: 'MB, ChB, FMCS, FWACS, FICS, FACS',
  credentialsFull: [
    { label: 'Bachelor of Science (Honours), Health Sciences' },
    { label: 'Bachelor of Medicine and Bachelor of Surgery (MB, ChB)' },
    { label: 'Fellow, National Postgraduate Medical College of Nigeria (FMCS)' },
    { label: 'Fellow, West African College of Surgeons (FWACS)' },
    { label: 'Fellow, International College of Surgeons (FICS)' },
    { label: 'Fellow, American College of Surgeons (FACS)' },
    { label: 'Fellow, National Academy of Medicine, Nigeria (FNaMeD)', confirm: true },
    {
      label: 'Doctor of Medicine, National Postgraduate Medical College of Nigeria (MD)',
      confirm: true,
    },
    { label: 'Certificate in Advanced Neurosurgery, Japan', confirm: true },
  ],
  portrait: {
    src: '/assets/profile-image1.png',
    alt: 'Prof. Timothy Olugbenga Odebode, Founder and Medical Director',
    // The embedded profile image is only 218×238, so it is shown at ≤200px (D5).
    width: 218,
    height: 238,
  },
  summary:
    'Prof. Odebode is a neurosurgeon, teacher and medical inventor. He spent many years as Professor of Neurosurgery at the University of Ilorin and Consultant Neurosurgeon at its Teaching Hospital. After he retired in November 2023, he founded Shalom Specialist Hospital, which opened in January 2024, to bring specialist care closer to people who find it hard to reach.',
  positioning:
    'Neurosurgeon, academic pioneer, medical innovator and founder of a hospital for the people of Ibadan.',
  atAGlance: [
    { text: 'Professor of Neurosurgery since 2009' },
    {
      text: 'Pioneered neurosurgical services in Kwara State and the North-Central region',
      confirm: true,
    },
    { text: 'Clinical fellowships in Japan and the United States' },
    {
      text: 'Inventor of a patented cervical traction device, First Prize at NURESDEF 2008',
      confirm: true,
    },
    { text: 'More than 90 publications', confirm: true },
  ],
  whyShalom: {
    heading: 'Why he started Shalom',
    paragraphs: [
      'After retiring from the University of Ilorin and the University of Ilorin Teaching Hospital in November 2023, Prof. Odebode founded Shalom Specialist Hospital. It began seeing patients in early January 2024 at Oke-Agbara, Ibadan.',
      'The hospital is a subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO), a registered non-profit Christian organisation that supports free medical services for poor and economically disadvantaged communities in Ibadan and its environs. His aim is to make specialist care more accessible, affordable and compassionate.',
    ],
    quote: 'Doctors make efforts to cure, but God heals.',
    quoteCaption: 'Our guiding conviction',
  },
  career: {
    heading: 'Career',
    intro:
      'A career in clinical practice, teaching and research across Nigeria, with training in the United Kingdom, Japan and the United States.',
    timeline: [
      {
        id: 'graduation',
        dateLabel: '1979',
        title: 'Graduated from the University of Ife',
        body: 'Bachelor of Science (Honours) in Health Sciences, Second Class Upper, and MB, ChB, at the University of Ife (now Obafemi Awolowo University), Ile-Ife. He earned distinctions in Neurological Sciences and in Orthopaedics and Traumatology.',
      },
      {
        id: 'nysc',
        dateLabel: '1980 to 1981',
        title: 'National Youth Service, Enugu State',
        body: 'Served at the General Hospital, Agbani, and received the Anambra State Government Merit Award for his service to the community.',
      },
      {
        id: 'haggai',
        dateLabel: '1988',
        title: 'Advanced Leadership Training',
        body: 'Certificate from the Haggai Institute, Singapore.',
      },
      {
        id: 'specialist-training',
        dateLabel: 'Specialist training',
        title: 'General surgery and neurosurgery',
        body: 'Residency in General Surgery, then specialist training in Neurosurgery at the University College Hospital (UCH), Ibadan. He obtained the Fellowship of the Medical College of Surgeons (FMCS) of the National Postgraduate Medical College of Nigeria in General Surgery, and the Fellowship of the West African College of Surgeons (FWACS) in Neurosurgery.',
        confirm: true,
      },
      {
        id: 'jericho',
        dateLabel: 'Before 2000',
        title: 'Jericho General Hospital, Ibadan',
        body: 'Briefly served as Chief Consultant and Head of the hospital.',
        confirm: true,
      },
      {
        id: 'ilorin',
        dateLabel: 'September 2000',
        title: 'Joined the University of Ilorin and its Teaching Hospital',
        body: 'Pioneered the establishment and development of neurosurgical services in Kwara State and neighbouring states in the North-Central region. Later became Head of the Division of Neurosurgery.',
      },
      {
        id: 'head-of-surgery',
        dateLabel: '2007 to 2009',
        title: 'Head, Department of Surgery',
        body: 'University of Ilorin.',
      },
      {
        id: 'nuresdef',
        dateLabel: 'March 2008',
        title: 'First Prize for a medical invention',
        body: 'Won First Prize in the Medicine/Medical category at the Nigerian Universities Research and Development Fair (NURESDEF), University of Lagos.',
      },
      {
        id: 'professor',
        dateLabel: '2009',
        title: 'Professor of Neurosurgery',
        body: 'Appointed Professor of Neurosurgery at the University of Ilorin.',
      },
      {
        id: 'retirement',
        dateLabel: 'November 2023',
        title: 'Retired from the University of Ilorin and UITH',
        body: 'After a career in clinical practice, teaching and research.',
      },
      {
        id: 'shalom-opens',
        dateLabel: 'January 2024',
        title: 'Shalom Specialist Hospital opens',
        body: 'The hospital begins operations in Ibadan.',
      },
    ],
    responsibilitiesHeading: 'Other responsibilities',
    responsibilities: [
      'Chairman and member of institutional committees, including the Health Education Committee and the Biomedical Engineering, Research and Development Group.',
      'Clinical educator, postgraduate supervisor and examiner in neurosurgery.',
    ],
  },
  training: {
    heading: 'Training in Nigeria and abroad',
    intro:
      'Prof. Odebode trained and worked in the United Kingdom, Japan and the United States, and brought those standards back to Nigerian practice and teaching.',
    countries: [
      {
        country: 'United Kingdom',
        items: [
          'Clinical attachment in Geriatric Medicine at Rotherham District General Hospital.',
          'A clinical attachment at the same hospital convinced him that neurosurgery was his calling.',
        ],
      },
      {
        country: 'Japan',
        items: [
          'Clinical Fellowship in Neurosurgery at Fujita Health University, Toyoake, Aichi.',
          'Certificate in Advanced Neurosurgery, Japan.',
        ],
      },
      {
        country: 'United States',
        items: [
          'Clinical Fellowship in Neurosurgery at Ochsner Medical Center, New Orleans, Louisiana.',
        ],
      },
    ],
    leadershipLine: 'Advanced Leadership Training, Haggai Institute, Singapore (1988).',
    closing:
      'These experiences strengthened his commitment to advancing neurosurgical practice and training in Nigeria.',
  },
  innovation: {
    heading: 'Building affordable technology for hospitals with limited resources',
    body: 'Prof. Odebode has a long-standing interest in low-cost technology that works in hospitals with limited resources. His Odebode–Agaja Adult Cervical Traction Device was developed for the conservative (non-surgical) management of selected patients with spinal cord injuries. It won First Prize in the Medicine/Medical category at the Nigerian Universities Research and Development Fair (NURESDEF), held at the University of Lagos in March 2008.',
    photos: [
      {
        src: '/assets/profile-image2.png',
        alt: 'Curved stainless-steel arch of the traction device on a table',
        width: 264,
        height: 184,
      },
      {
        src: '/assets/profile-image3.png',
        alt: 'Two Odebode–Agaja cervical traction devices in their presentation boxes',
        width: 274,
        height: 183,
      },
    ],
    caption:
      'The patented and published Odebode–Agaja Adult Cervical Traction Device for Third World Countries.',
    confirmNote: 'Patent number and registry to be confirmed.',
  },
  research: {
    body: 'Prof. Odebode has written or co-written more than 90 papers in national and international medical journals. His research interests include traumatic brain injury, spinal cord injury, brain and spinal tumours, hydrocephalus, neuroendoscopy, paediatric neurosurgery and cerebrovascular disorders.',
    interestsHeading: 'Research interests',
    interests: [
      'Traumatic brain injury',
      'Spinal cord injury',
      'Brain and spinal tumours',
      'Hydrocephalus',
      'Neuroendoscopy',
      'Paediatric neurosurgery',
      'Cerebrovascular disorders',
    ],
    note: 'He takes part in national and international professional organisations and has contributed to postgraduate neurosurgical training and examinations in Nigeria and West Africa.',
  },
  faithAndService: {
    heading: 'Faith and service',
    body: "Prof. Odebode is a committed Christian who believes that professional excellence, compassion, faith and service belong together. This shapes the hospital's commitment to affordable care for underserved communities.",
  },
  cta: {
    heading: 'Want to see a specialist at Shalom?',
    primary: 'Request an appointment',
    secondary: 'Call 0803 385 8033',
  },
};

export const founderPortraitDescription = 'Professional portrait of Prof. Timothy Olugbenga Odebode';
