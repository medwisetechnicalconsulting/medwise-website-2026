import type { Product, ProductCategoryConfig } from '@/lib/products';

// Dental equipment catalogue.
// Prices in KSh per piece. Specifications are typical for each type of item unless a brand is named;
// the exact model and ratings are confirmed with each quotation.
// Photos supplied by Medwise, one per product in /images/products/dental.

export const DENTAL_CATEGORIES_CONFIG: ProductCategoryConfig[] = [
  {
    id: 'dental-units',
    name: 'Dental units and X-ray',
    shortName: 'Units and X-ray',
    description: 'Complete dental chair units and digital dental X-ray.',
    iconName: 'Armchair',
  },
  {
    id: 'endodontics',
    name: 'Root canal (endodontics)',
    shortName: 'Root canal',
    description: 'Apex locators and endomotors.',
    iconName: 'Activity',
  },
  {
    id: 'restorative-hygiene',
    name: 'Scaling and fillings',
    shortName: 'Scaling and fillings',
    description: 'Ultrasonic scalers, curing lights and amalgamators.',
    iconName: 'Sparkles',
  },
  {
    id: 'compressors-sterilisation',
    name: 'Compressors and sterilisation',
    shortName: 'Compressors',
    description: 'Oil-free dental compressors and Class B autoclaves.',
    iconName: 'Wind',
  },
];

const DELIVERY = 'Delivered and installed across Kenya; delivery time confirmed with your quotation';
const IMG = '/images/products/dental';

export const DENTAL_CATALOG: Product[] = [
  // Dental units and X-ray
  {
    id: 'zzlinker-dental-unit',
    name: 'ZZLINKER Dental Unit (Complete Chair Set)',
    model: 'ZZLINKER dental unit',
    brand: 'ZZLINKER',
    category: 'dental-units',
    subcategory: 'Dental chair unit',
    price: 380000,
    priceFormatted: 'KSh 380,000',
    image: `${IMG}/zzlinker-dental-unit.webp`,
    tagline: 'Complete dental chair with LED operating light, spittoon, doctor\'s tray, suction and stool.',
    description:
      'Everything a dentist needs at the chair comes in one set: an electric patient chair, an LED operating light, a spittoon, the doctor\'s tray with handpiece connections, suction and a dentist\'s stool. The chair moves on its own motor, so the patient can be raised, lowered and reclined without effort. The upholstery wipes down between patients. Before delivery, we check that your room has the power, water and drainage the chair needs, and that there is a compressor to run it. Then our engineers install the unit and show your staff how to use it.',
    highlights: [
      'Electric patient chair',
      'LED operating light',
      'Spittoon',
      'Doctor\'s tray with handpiece connections',
      'Suction',
      'Dentist\'s stool included',
    ],
    specs: [
      { label: 'Brand', value: 'ZZLINKER' },
      { label: 'Chair', value: 'Electric, with patient positioning' },
      { label: 'Light', value: 'LED operating light' },
      { label: 'Included', value: 'Spittoon, doctor\'s tray, suction, dentist\'s stool' },
      { label: 'Needs', value: 'Mains power, water supply, drainage and a dental compressor' },
      { label: 'Installation', value: 'By our engineers, with staff training' },
    ],
    delivery: DELIVERY,
  },
  {
    id: 'zzlinker-digital-dental-x-ray',
    name: 'ZZLINKER Digital Dental X-Ray with Sensor',
    model: 'ZZLINKER digital dental X-ray',
    brand: 'ZZLINKER',
    category: 'dental-units',
    subcategory: 'Dental X-ray',
    price: 350000,
    priceFormatted: 'KSh 350,000',
    image: `${IMG}/zzlinker-dental-x-ray-sensor.webp`,
    tagline: 'Dental X-ray with a digital sensor. The image is ready in seconds, with no film or chemicals.',
    description:
      'Instead of film, the X-ray goes to a sensor in the patient\'s mouth. The image comes up on a computer within seconds, ready to zoom, adjust and save to the patient\'s record. There is no darkroom, no developer and no waiting, and you can retake a view straight away if it is not right. The unit is portable and hand-held, with its own screen, so one X-ray can serve more than one chair. Dentists use it to find cavities, check the length of a root canal and plan implants. We supply the X-ray unit and the sensor, LK-C62A / LK-C66 type, and show your staff how to use it.',
    highlights: [
      'Digital sensor, no film or chemicals',
      'Images on screen in seconds',
      'Portable, can be used at more than one chair',
      'For cavities, root canal treatment and implants',
      'Images saved to the patient record',
    ],
    specs: [
      { label: 'Brand', value: 'ZZLINKER' },
      { label: 'Sensor', value: 'LK-C62A / LK-C66 type' },
      { label: 'Imaging', value: 'Digital intraoral' },
      { label: 'Viewing', value: 'On the unit screen or a computer' },
      { label: 'Type', value: 'Portable, hand-held' },
      { label: 'Film and chemicals', value: 'Not needed' },
    ],
    delivery: DELIVERY,
  },

  // Root canal
  {
    id: 'dental-apex-locator',
    name: 'Dental Apex Locator',
    model: 'Apex locator',
    category: 'endodontics',
    subcategory: 'Endodontic equipment',
    price: 26000,
    priceFormatted: 'KSh 26,000',
    image: `${IMG}/apex-locator.webp`,
    tagline: 'Measures root canal length and alerts you when the file reaches the apex.',
    description:
      'During a root canal, the dentist has to know exactly how deep the canal goes. Stop short and infection is left behind. Go too far and the file pushes past the root tip. An apex locator measures this electronically while you work. The screen shows the file moving down the canal and beeps faster as it gets close to the apex, so you take fewer X-rays to confirm the length.',
    highlights: [
      'Electronic root canal length measurement',
      'Screen shows the file position in the canal',
      'Sound alert as the file reaches the apex',
      'Fewer X-rays needed to confirm length',
    ],
    specs: [
      { label: 'Use', value: 'Root canal working length' },
      { label: 'Display', value: 'Colour screen with canal position bar' },
      { label: 'Alert', value: 'Audible, faster near the apex' },
      { label: 'Supplied with', value: 'Lip clip and file clip leads' },
    ],
    delivery: DELIVERY,
  },
  {
    id: 'cordless-endomotor',
    name: 'Cordless Endomotor',
    model: 'Endomotor',
    category: 'endodontics',
    subcategory: 'Endodontic equipment',
    price: 25000,
    priceFormatted: 'KSh 25,000',
    image: `${IMG}/cordless-endomotor.webp`,
    tagline: 'Rechargeable root canal motor with automatic file rotation and torque control.',
    description:
      'An endomotor drives rotary files when shaping a root canal. It is faster and less tiring than hand files. The torque control stops or reverses the file before it binds, which is the main way to avoid breaking a file inside the canal. This one is cordless, so there is no cable to get in the way. It charges on its stand and comes with a contra-angle handpiece.',
    highlights: [
      'Cordless and rechargeable',
      'Automatic file rotation',
      'Torque control to protect against file breakage',
      'Contra-angle handpiece included',
    ],
    specs: [
      { label: 'Type', value: 'Cordless endodontic motor' },
      { label: 'Power', value: 'Rechargeable battery with charging base' },
      { label: 'Control', value: 'Speed and torque settings, auto reverse' },
      { label: 'Supplied with', value: 'Contra-angle handpiece' },
    ],
    delivery: DELIVERY,
  },

  // Scaling and fillings
  {
    id: 'ultrasonic-scaler',
    name: 'Ultrasonic Scaler',
    model: 'Ultrasonic scaler',
    category: 'restorative-hygiene',
    subcategory: 'Scaler',
    price: null,
    priceFormatted: 'Price on request',
    image: `${IMG}/ultrasonic-scaler.webp`,
    tagline: 'Removes tartar, plaque and stains with vibration and water. Four tips included.',
    description:
      'The scaler tip vibrates many thousands of times a second and breaks hard tartar off the teeth. A fine water spray cools the tip and washes the debris away. It is quicker and more comfortable for the patient than hand scaling, and it is the everyday tool for cleaning and periodontal work. This model has its own water bottle, so it does not need to be plumbed into the dental chair. It comes with G1, G2 and G3 scaling tips and a P1 tip for periodontal pockets.',
    highlights: [
      'Removes tartar, plaque and stains',
      'Water spray cools the tip and rinses',
      'Supplied with G1, G2, G3 and P1 tips',
      'For scaling and periodontal cleaning',
    ],
    specs: [
      { label: 'Type', value: 'Ultrasonic scaler' },
      { label: 'Tips included', value: 'G1, G2, G3 (scaling), P1 (periodontal)' },
      { label: 'Water', value: 'Built-in bottle' },
      { label: 'Controls', value: 'Power and water flow adjustment' },
    ],
    delivery: DELIVERY,
  },
  {
    id: 'led-curing-light',
    name: 'Wireless LED Curing Light',
    model: 'LED curing light',
    category: 'restorative-hygiene',
    subcategory: 'Curing light',
    price: null,
    priceFormatted: 'Price on request',
    image: `${IMG}/led-curing-light.webp`,
    tagline: 'Rechargeable blue light that sets composite fillings, with three modes and a timer.',
    description:
      'Composite (tooth-coloured) fillings stay soft until blue light sets them. The dentist builds the filling up in layers and cures each one with this light. It is wireless and charges on its base. It has three curing modes to suit different materials, and the timer display shows how long each cure has run.',
    highlights: [
      'Wireless and rechargeable',
      'Three curing modes',
      'Timer display',
      'Charging base',
    ],
    specs: [
      { label: 'Light', value: 'Blue LED' },
      { label: 'Modes', value: '3' },
      { label: 'Power', value: 'Rechargeable battery with charging base' },
      { label: 'Use', value: 'Composite fillings, bonding, sealants' },
    ],
    delivery: DELIVERY,
  },
  {
    id: 'dental-amalgamator',
    name: 'Dental Amalgamator',
    model: 'Amalgamator',
    category: 'restorative-hygiene',
    subcategory: 'Amalgamator',
    price: 45000,
    priceFormatted: 'KSh 45,000',
    image: `${IMG}/amalgamator.webp`,
    tagline: 'Bench mixer for amalgam capsules, with a digital timer and safety cover.',
    description:
      'An amalgamator shakes a sealed amalgam capsule at high speed to mix the alloy and mercury evenly. Every mix comes out the same, and the mercury stays inside the capsule. You set the time on the digital timer, close the safety cover and start it. Mixing takes seconds. The unit is small enough to sit on the bench beside the chair.',
    highlights: [
      'Mixes amalgam capsules evenly in seconds',
      'Digital timer',
      'Safety cover over the capsule',
      'Compact, sits on the bench',
    ],
    specs: [
      { label: 'Type', value: 'Capsule amalgamator' },
      { label: 'Timer', value: 'Digital' },
      { label: 'Safety', value: 'Cover over the capsule' },
      { label: 'Mounting', value: 'Bench top' },
    ],
    delivery: DELIVERY,
  },

  // Compressors and sterilisation
  {
    id: 'dental-compressor-35l',
    name: 'Oil-Free Dental Compressor 35 L',
    model: 'Dental compressor 35 L',
    category: 'compressors-sterilisation',
    subcategory: 'Dental compressor',
    price: 55000,
    priceFormatted: 'KSh 55,000',
    image: `${IMG}/dental-compressor-35l.webp`,
    tagline: 'Oil-free 35 litre compressor that supplies clean air to one dental chair.',
    description:
      'The dental chair, the handpieces and the air-water syringe all run on compressed air, and that air goes into the patient\'s mouth. An oil-free compressor keeps oil out of it. The 35 litre tank is the right size for a clinic with one chair. Put it in a separate room or a cupboard with airflow, because a compressor makes noise and heat.',
    highlights: [
      'Oil-free, for clean air at the chair',
      '35 litre tank',
      'For one dental chair',
      'Runs the chair, handpieces and air-water syringe',
    ],
    specs: [
      { label: 'Tank', value: '35 L' },
      { label: 'Type', value: 'Oil-free' },
      { label: 'Serves', value: '1 dental chair' },
      { label: 'Power', value: '220 to 240 V mains' },
    ],
    delivery: DELIVERY,
  },
  {
    id: 'dental-compressor-60l',
    name: 'Oil-Free Dental Compressor 60 L',
    model: 'Dental compressor 60 L',
    category: 'compressors-sterilisation',
    subcategory: 'Dental compressor',
    price: 80000,
    priceFormatted: 'KSh 80,000',
    image: `${IMG}/dental-compressor-60l.webp`,
    tagline: 'Oil-free 60 litre compressor for one or two dental chairs, with steadier pressure.',
    description:
      'This is the bigger choice for a clinic with two chairs, or one busy chair. The 60 litre tank holds more air, so the pressure stays steady when several instruments are in use, and the motor starts less often, which makes it last longer. It is oil-free like the 35 litre model, so the air reaching the patient stays clean. If you plan to add a second chair later, buy this size now.',
    highlights: [
      'Oil-free, for clean air at the chair',
      '60 litre tank for steady pressure',
      'For one or two dental chairs',
      'Motor starts less often than on a small tank',
    ],
    specs: [
      { label: 'Tank', value: '60 L' },
      { label: 'Type', value: 'Oil-free' },
      { label: 'Serves', value: '1 to 2 dental chairs' },
      { label: 'Power', value: '220 to 240 V mains' },
    ],
    delivery: DELIVERY,
  },
  {
    id: 'dental-autoclave-23l',
    name: 'Class B Dental Autoclave 23 L',
    model: 'Dental autoclave 23 L',
    category: 'compressors-sterilisation',
    subcategory: 'Autoclave',
    price: 150000,
    priceFormatted: 'KSh 150,000',
    image: `${IMG}/dental-autoclave-23l.webp`,
    tagline: 'Automatic 23 litre Class B steam steriliser for instruments, handpieces and towels.',
    description:
      'Class B means the autoclave pulls a vacuum before and after sterilising. The vacuum lets steam reach inside hollow instruments such as handpieces, and into wrapped packs and towels, which a simple autoclave cannot do. That is why Class B is the standard for dental clinics. You load it, choose a programme on the digital display and it runs the whole cycle by itself. The 23 litre chamber takes the instruments from a busy day.',
    highlights: [
      'Class B, with vacuum for hollow and wrapped items',
      'Sterilises instruments, handpieces and towels',
      'Fully automatic cycles',
      'Digital display',
    ],
    specs: [
      { label: 'Chamber', value: '23 L' },
      { label: 'Class', value: 'B (vacuum)' },
      { label: 'Operation', value: 'Fully automatic' },
      { label: 'Display', value: 'Digital' },
      { label: 'Water', value: 'Distilled water' },
      { label: 'Power', value: '220 to 240 V mains' },
    ],
    delivery: DELIVERY,
  },
];
