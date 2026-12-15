export type Pillar = { title: string; body: string };

export const pillars: Pillar[] = [
  {
    title: 'Effectiveness',
    body: 'Providing appropriate treatment and achieving meaningful clinical outcomes.',
  },
  {
    title: 'Efficiency',
    body: 'Delivering timely, coordinated and cost-conscious healthcare.',
  },
  {
    title: 'Expertise',
    body: 'Applying specialist knowledge and professional experience.',
  },
  {
    title: 'Empathy',
    body: 'Treating every patient with dignity, kindness and compassion.',
  },
  {
    title: 'Patient satisfaction',
    body: "Making the patient's experience and well-being a priority.",
  },
  {
    title: 'Clinical competence',
    body: 'Maintaining safe, ethical and evidence-based medical practice.',
  },
];

export const about = {
  title: 'About Shalom Specialist Hospital',
  story: [
    'Shalom Specialist Hospital and Neurosurgical Center is a specialist hospital founded by Prof. Timothy Olugbenga Odebode after his retirement from public service in November 2023. It began operations in early January 2024 at No. 71, Tola-Adeniyi Bus Stop, Oke-Agbara, Bodija-Ashi Road, Ibadan, Oyo State.',
    'The hospital is registered with the Corporate Affairs Commission (CAC). It is a subsidiary of Shalom Evangelical Healthcare Outreach (SEHCO), a registered non-governmental, non-profit Christian organisation.',
    'We believe healthcare should be accessible, compassionate, professional and holistic.',
  ],
  founderLink: 'Meet our founder',
  vision: {
    label: 'Our vision',
    body: 'To be recognised as a leading centre of medical excellence, distinguished by outstanding patient care, advanced medical technology, innovation and a compassionate healing environment, while promoting the overall well-being of every patient.',
  },
  mission: {
    label: 'Our mission',
    body: 'To provide comprehensive, high-quality and compassionate healthcare through specialised medical expertise, multidisciplinary collaboration, advanced technology and continuous innovation.\n\nWe are committed to improving the health and well-being of individuals and communities by delivering accessible, affordable and patient-centred healthcare, with particular emphasis on neurosurgery, general and paediatric surgery, obstetrics and gynaecology, and other essential medical services.',
  },
  philosophy: {
    heading: 'Our philosophy of care',
    body: 'At Shalom, we believe healthcare goes beyond diagnosing and treating disease. We recognise the physical, psychological, emotional and spiritual sides of healing. So we combine evidence-based medicine with compassionate counselling, encouragement and spiritual support for patients who want it.',
    quote: 'Doctors make efforts to cure, but God heals.',
    note: 'We acknowledge God as the ultimate source of healing, and we hold ourselves to the highest standards of professional competence, ethical practice and compassionate service.',
  },
  pillars: {
    heading: 'Our care rests on six principles',
    intro: 'Our care rests on six principles.',
  },
  sehco: {
    heading: 'Part of Shalom Evangelical Healthcare Outreach',
    body: 'Through SEHCO, the hospital supports free medical services for poor and economically disadvantaged communities in Ibadan and its environs, alongside sharing the Gospel of Jesus Christ.',
    clarity:
      "Outreach services are provided by SEHCO. Services at the hospital are charged according to the hospital's fee schedule.",
  },
  commitment: {
    heading: 'Our commitment',
    body: 'At Shalom Specialist Hospital and Neurosurgical Center, we are committed to making specialist healthcare more accessible, affordable and compassionate. Whether you need a neurosurgical consultation, neurological assessment, medical treatment, surgery, maternal care, paediatric care or diagnostic tests, our goal is professional care in a place where every patient is valued.',
    closing:
      'At Shalom, your health matters, your dignity is respected and your well-being is our priority.',
    tagline: 'Excellence in Care. Compassion in Service. Faith in God.',
  },
} as const;
