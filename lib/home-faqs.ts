// Home page FAQ. Used both for the visible FAQ section and for the FAQPage
// structured data, which Google requires to match what visitors see.
export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What does Medwise Technical Consulting do?',
    answer:
      'Medwise provides independent pre-purchase technical advisory, medical equipment sourcing, mechanical and electrical installation, clinical staff training, calibration, and ongoing biomedical preventive maintenance for healthcare facilities across Kenya.',
  },
  {
    question: 'Why choose an independent medical equipment consultant in Kenya?',
    answer:
      'Single-brand distributors are incentivized to push models from their own inventory with high sales quotas. Medwise operates as your independent technical advocate: we evaluate clinical throughput, facility power stability, and budget without brand bias, ensuring you invest in reliable machinery without hidden ownership traps.',
  },
  {
    question: 'Do you repair laboratory analyzers like the Zybio Z3 and Mindray BC series?',
    answer:
      'Yes, our qualified biomedical engineers perform motor PCB drive board diagnosis, microfluidic maintenance, optical calibration, and Quality Control (QC) verification on Zybio Z3, Mindray BC-10/BC-5000, Dymind, and other clinical laboratory instruments.',
  },
  {
    question: 'Do you provide calibration certificates?',
    answer:
      'Yes. Every calibration service is performed using certified simulator standards and comes with a traceable calibration certificate detailing test parameters, tolerances, and calibration status suitable for KMPDC, KNRA, and ISO hospital accreditation audits.',
  },
  {
    question: 'How quickly can your engineers dispatch to our facility?',
    answer:
      'For scheduled inspections, calibration, and sourcing consults, we coordinate site visits across Kenya within 24–48 hours. For critical equipment breakdowns affecting clinical operations, our field engineers dispatch rapidly from our Kisumu HQ and Nairobi Field Hub with a 4-hour average response target.',
  },
  {
    question: 'Can you supply laboratory consumables and reagents as well?',
    answer:
      'Yes. We supply 38 clinical consumables and reagents including blood collection vacutainers, staining kits, rapid diagnostic test kits, and analyzer consumables with guaranteed cold-chain integrity and nationwide delivery.',
  },
  {
    question: 'Where is Medwise Technical Consulting based?',
    answer:
      'Our main office is on Kisumu-Kakamega Road in Kisumu, with a field hub in Nairobi. Our engineers travel to facilities in Western Kenya, the Rift Valley, Nairobi and the rest of the country.',
  },
];
