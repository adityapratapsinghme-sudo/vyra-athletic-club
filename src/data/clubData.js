export const NAV_LINKS = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Coaches', href: '#trainers' },
  { label: 'Membership', href: '#membership' },
];

export const PROGRAMMES = [
  {
    id: 'strength-architecture',
    number: '01',
    title: 'Strength Architecture',
    duration: '60 Min · Small Group',
    image: '/images/programme-strength.jpg',
    alt: 'Minimalist Olympic barbell and dark basalt floor inside VYRA strength bay',
    description:
      'Barbell mechanics, progressive force production, and structural joint resilience built through unhurried, coach-led blocks.',
    focus: ['Olympic Lifts', 'Posterior Chain', 'Tempo Control'],
  },
  {
    id: 'metabolic-engine',
    number: '02',
    title: 'Metabolic Engine',
    duration: '50 Min · Track & Ergs',
    image: '/images/programme-conditioning.jpg',
    alt: 'Athlete sprinting on a dark indoor track with bronze side lighting',
    description:
      'Threshold intervals, sled propulsion, and aerobic capacity calibration designed for sustained output without burnout.',
    focus: ['VO2 Threshold', 'Sled Work', 'Lactate Clearance'],
  },
  {
    id: 'kinematic-mobility',
    number: '03',
    title: 'Kinematic Mobility',
    duration: '55 Min · Floor Studio',
    image: '/images/programme-mobility.jpg',
    alt: 'Athlete performing controlled balance and mobility extension in a limestone studio',
    description:
      'End-range joint control, spinal articulation, and breath-linked decompression to restore fluid athletic posture.',
    focus: ['End-Range Strength', 'Spine Articulation', 'Breath Cadence'],
  },
  {
    id: 'thermal-contrast',
    number: '04',
    title: 'Thermal Contrast',
    duration: '45 Min · Recovery Suite',
    image: '/images/facility-recovery.jpg',
    alt: 'Dark basalt cold plunge pool with warm recessed bronze lighting and subtle steam',
    description:
      'Guided sauna and cold-immersion protocols paired with parasympathetic down-regulation after high-output sessions.',
    focus: ['Cold Immersion', 'Dry Cedar Sauna', 'Vagal Recovery'],
  },
];

export const FACILITY_ZONES = [
  {
    id: 'iron-floor',
    name: 'The Iron Sanctuary',
    spec: '4,200 sq ft · Calibrated Eleiko & Custom Racks',
    detail:
      'Acoustic-damped basalt flooring, natural daylight shafts, and capped floor occupancy so you never wait for a platform.',
    mainImage: '/images/facility-sanctuary.jpg',
    mainAlt: 'VYRA Athletic Club main training floor in charred timber and concrete',
    overlapImage: '/images/programme-strength.jpg',
    overlapAlt: 'Close-up of matte black barbell and oak rack detail',
  },
  {
    id: 'sprint-corridor',
    name: '25m Sled & Turf Corridor',
    spec: 'Indoor Sprint Lane · Precision Timing',
    detail:
      'Dedicated indoor turf track engineered for deceleration drills, heavy prowler drives, and velocity-based conditioning.',
    mainImage: '/images/programme-conditioning.jpg',
    mainAlt: 'Indoor sprint lane under warm bronze directional lighting',
    overlapImage: '/images/facility-sanctuary.jpg',
    overlapAlt: 'Architectural overview of the VYRA training floor',
  },
  {
    id: 'thermal-vault',
    name: 'The Thermal Vault',
    spec: '8°C Cold Plunge · 85°C Cedar Sauna',
    detail:
      'A quiet stone-and-timber contrast suite reserved exclusively for members to transition from exertion to stillness.',
    mainImage: '/images/facility-recovery.jpg',
    mainAlt: 'Basalt cold plunge pool in the VYRA thermal recovery suite',
    overlapImage: '/images/programme-mobility.jpg',
    overlapAlt: 'Quiet limestone mobility and decompression studio',
  },
];

export const PHILOSOPHY_STATS = [
  { value: 18, suffix: '', label: 'Members Per Floor Cap' },
  { value: 1, suffix: ':6', label: 'Coach to Athlete Ratio' },
  { value: 8, suffix: '°C', label: 'Contrast Plunge Calibration' },
  { value: 365, suffix: '', label: 'Days of Disciplined Access' },
];

export const TRAINERS = [
  {
    id: 'arjun-mehra',
    name: 'Arjun Mehra',
    role: 'Head of Strength',
    image: '/images/trainer-1.jpg',
    alt: 'Portrait of Arjun Mehra, Head of Strength at VYRA',
    bio: 'Former collegiate track athlete specialising in barbell biomechanics, force-plate diagnostics, and long-term structural strength.',
    credential: 'CSCS · 11 Years Coaching',
  },
  {
    id: 'kavya-singhania',
    name: 'Kavya Singhania',
    role: 'Movement & Mobility Lead',
    image: '/images/trainer-2.jpg',
    alt: 'Portrait of Kavya Singhania, Movement and Mobility Lead at VYRA',
    bio: 'Integrates FRC joint-range conditioning with classical athletic posture work for executives and competitive amateurs.',
    credential: 'FRCms · 9 Years Coaching',
  },
  {
    id: 'devansh-kapoor',
    name: 'Devansh Kapoor',
    role: 'Conditioning & Recovery',
    image: '/images/trainer-3.jpg',
    alt: 'Portrait of Devansh Kapoor, Conditioning and Recovery Coach at VYRA',
    bio: 'Designs energy-system periodisation, lactate threshold blocks, and guided thermal-breathwork recovery protocols.',
    credential: 'EXOS · Breathwork Specialist',
  },
];

export const MEMBERSHIP_TIERS = [
  {
    code: 'I.',
    id: 'foundational',
    name: 'Club Access',
    price: '₹9,500',
    cadence: '/ month',
    inclusions: [
      'Unrestricted Sanctuary & Sprint Corridor access',
      'Initial movement & force-baseline screen',
      'Monthly Thermal Vault contrast sessions (4x)',
    ],
  },
  {
    code: 'II.',
    id: 'performance',
    name: 'Performance Collective',
    price: '₹16,000',
    cadence: '/ month',
    inclusions: [
      'Unlimited coach-led small-group programmes',
      'Unlimited Thermal Vault & recovery suite access',
      'Quarterly 1-on-1 programming review & reassessment',
    ],
  },
  {
    code: 'III.',
    id: 'private',
    name: 'Private Residency',
    price: '₹32,000',
    cadence: '/ month',
    inclusions: [
      'Dedicated coach & bespoke 12-week periodisation',
      'Private locker, laundry service & priority booking',
      'Full access to all programmes & Thermal Vault',
    ],
  },
];
