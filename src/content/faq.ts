export type FaqItem = { question: string; answer: string };

/**
 * Every answer is unverified until the hospital approves it (see CONFIRM.md).
 * Answers stay to two sentences or fewer.
 */
export const faqItems: FaqItem[] = [
  {
    question: 'How do I book an appointment?',
    answer:
      'Call, send a WhatsApp message or use the form on this page. We will call you back to arrange a time.',
  },
  {
    question: 'Is the hospital open at night?',
    answer:
      'Emergency services are open 24 hours. Clinics and appointments follow the hours listed on this page.',
  },
  {
    question: 'Do I need a referral to see a neurosurgeon?',
    answer:
      'A referral letter is helpful but not always required. Call us and we will explain what to bring for your first visit.',
  },
  {
    question: 'What should I bring to my first visit?',
    answer:
      'Please bring a means of identification, any previous scans or test results, a list of your medicines and a referral letter if you have one.',
  },
  {
    question: 'Do you accept health insurance or HMOs?',
    answer:
      'Please ask our front desk when you call, and we will tell you which plans we work with.',
  },
  {
    question: 'Where are you, and how do I find you?',
    answer:
      'We are at No. 71, Tola-Adeniyi Bus Stop, Oke-Agbara, Bodija-Ashi Road, Ibadan. Use the directions link on this page for the shortest route.',
  },
  {
    question: 'Is Shalom a faith-based hospital? Do I have to take part in spiritual care?',
    answer:
      'We are a Christian hospital and offer spiritual support to patients who want it. Your care does not depend on it.',
  },
  {
    question: 'Is the outreach free, and is the hospital free?',
    answer:
      "SEHCO outreach services are free. Hospital services are charged according to the hospital's fee schedule.",
  },
];

export const faqCopy = {
  heading: 'Frequently asked questions',
  intro: 'Answers to what people ask us most before a first visit.',
};
