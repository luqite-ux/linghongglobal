const R2 = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal'
const PROD = `${R2}/prod`
const PROD_OPT = `${R2}/prod-opt-v2`

export const ASSETS = {
  logo: `${R2}/brand/logo.png`,
  banner1: `${R2}/banner/banner-1-factory-2026v2.jpg`,
  banner2: `${R2}/banner/banner-2-workshop-2026v2.jpg`,
  banner3: `${R2}/banner/banner-3-components-2026v2.jpg`,
  facilityStamping: `${R2}/facility/robotic-stamping-lines-crop-v2.webp`,
  facilityPressLine: `${R2}/facility/robotic-press-line-goanwin.webp`,
  facilityMetrology: `${R2}/facility/qc-metrology-cmm-crop-v2.webp`,
  vulcanized: `${PROD_OPT}/vulcanized-insulated-copper-busbar__opt-01.webp`,
  pvcBusbar: `${PROD_OPT}/pvc-dip-coated-copper-busbar__opt-01.webp`,
  dualColor: `${PROD_OPT}/bdu-pdu-dual-color-busbar__opt-01.webp`,
  ccs: `${PROD_OPT}/insert-molded-bdu-pdu-ccs-busbar__opt-01.webp`,
  bareCopper: `${PROD_OPT}/precision-bare-copper-busbar__opt-01.webp`,
  collectorPlate: `${PROD_OPT}/ev-electrode-collector-plates__opt-01.webp`,
  tray: `${PROD_OPT}/battery-tray-underbody-stampings__opt-01.webp`,
  seat: `${PROD_OPT}/automotive-seat-frame-ccb-brackets__opt-01.webp`,
  hinge: `${PROD_OPT}/door-hood-trunk-hinge-latches__opt-01.webp`,
  weldedBracket: `${PROD_OPT}/welded-hinge-mounting-brackets__opt-01.webp`,
  studBracket: `${PROD_OPT}/press-fit-stud-hardware-brackets__opt-01.webp`,
  applianceEnclosure: `${PROD_OPT}/appliance-enclosure-shield-stampings__opt-01.webp`,
  seatCushionPan: `${PROD_OPT}/automotive-seat-cushion-pan__opt-01.webp`,
  seatSidePlate: `${PROD_OPT}/automotive-seat-side-plate__opt-01.webp`,
  certEn: `${PROD}/iatf-16949-2016__p25_img19_IM427.webp`,
  certCn: `${PROD}/iatf-16949-2016__p25_img18_IM426.webp`,
}

export const COMPANY = {
  name: 'Kunshan Linghong Hardware Co., Ltd.',
  address: 'No. 588 Xinghui Road, Building 4, Kunshan EDZ, Suzhou, Jiangsu 215300, China',
  email: 'info@linghongglobal.com',
  tel: '+86-512-55252615',
  mobile: '+86-13306260776',
  fax: '+86-512-55388608',
}

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Cases', href: '/cases' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export type CategoryKey =
  | 'new-energy-busbars'
  | 'electrode-collectors'
  | 'automotive-stampings'
  | 'precision-hardware'

export const CATEGORIES: { key: CategoryKey; name: string; short: string; description: string }[] = [
  {
    key: 'new-energy-busbars',
    name: 'New Energy EV/ESS Busbars',
    short: 'EV/ESS Busbars',
    description: 'Insulated and bare copper busbars, BDU/PDU and CCS assemblies for traction and storage packs.',
  },
  {
    key: 'electrode-collectors',
    name: 'EV Electrode Collector Stampings',
    short: 'Electrode Collectors',
    description: 'Precision collector plates and formed copper tabs for battery cell and module assembly.',
  },
  {
    key: 'automotive-stampings',
    name: 'Automotive Seat, Hinge & Body Stampings',
    short: 'Automotive Stampings',
    description: 'Battery tray, seat frame, hinge, latch and mounting bracket stampings for vehicle programs.',
  },
  {
    key: 'precision-hardware',
    name: 'Precision Hardware & Appliance Stampings',
    short: 'Precision Hardware',
    description: 'Press-fit stud brackets, enclosures and appliance metal parts at production volume.',
  },
]

export type Product = {
  slug: string
  name: string
  category: CategoryKey
  summary: string
  image: string
  fit?: 'contain' | 'cover'
  pos?: string
  specs: [string, string][]
}

export const PRODUCTS: Product[] = [
  {
    slug: 'vulcanized-insulated-copper-busbar',
    name: 'Vulcanized Insulated Copper Busbar',
    category: 'new-energy-busbars',
    summary: 'Rubber-vulcanized T2 copper busbars with a uniform insulation jacket for high-voltage battery packs.',
    image: ASSETS.vulcanized,
    specs: [
      ['Base material', 'T2 copper, tin or nickel plated on request'],
      ['Typical gauge', '3.0 – 6.0 mm'],
      ['Insulation', 'Vulcanized rubber jacket'],
      ['Process route', 'Stamp, form, vulcanize, inspect'],
    ],
  },
  {
    slug: 'pvc-dip-coated-copper-busbar',
    name: 'PVC Dip-Coated Copper Busbar',
    category: 'new-energy-busbars',
    summary: 'Formed copper busbars with a PVC dip coating for compact, cost-conscious insulated routing.',
    image: ASSETS.pvcBusbar,
    specs: [
      ['Base material', 'T2 copper'],
      ['Typical gauge', '1.5 – 5.0 mm'],
      ['Insulation', 'PVC dip coating'],
      ['Process route', 'Stamp, multi-plane form, dip coat, inspect'],
    ],
  },
  {
    slug: 'dual-color-bdu-pdu-busbars',
    name: 'Dual-Color BDU/PDU Busbars with Press-Fit Nuts',
    category: 'new-energy-busbars',
    summary: 'Positive and negative colour-coded busbars with pressed-in nuts for BDU and PDU assemblies.',
    image: ASSETS.dualColor,
    specs: [
      ['Base material', 'T2 copper with press-fit nuts'],
      ['Typical gauge', '3.0 – 5.0 mm'],
      ['Insulation', 'Dual-colour coating'],
      ['Process route', 'Stamp, press-fit, coat, inspect'],
    ],
  },
  {
    slug: 'insert-molded-bdu-pdu-ccs-busbar-assemblies',
    name: 'Insert-Molded BDU/PDU & CCS Busbar Assemblies',
    category: 'new-energy-busbars',
    summary: 'Copper terminals and nuts insert-molded into PA66+GF housings for BDU, PDU and cell contact systems.',
    image: ASSETS.ccs,
    specs: [
      ['Base material', 'T2 copper, PA66+GF housing'],
      ['Typical gauge', '1.5 – 5.0 mm'],
      ['Insulation', 'Insert-molded housing'],
      ['Process route', 'Stamp, insert, mold, CMM verify'],
    ],
  },
  {
    slug: 'precision-bare-copper-busbars',
    name: 'Precision Bare Copper Busbars',
    category: 'new-energy-busbars',
    summary: 'Stamped and formed bare or plated copper busbars for modules, inverters and power distribution.',
    image: ASSETS.bareCopper,
    specs: [
      ['Base material', 'T2 copper'],
      ['Typical gauge', '1.5 – 6.0 mm'],
      ['Finish', 'Bare, tin or nickel plated'],
      ['Process route', 'Progressive stamp, CNC form, inspect'],
    ],
  },
  {
    slug: 'ev-electrode-collector-plates',
    name: 'EV Electrode Collector Plates & Formed Copper Tabs',
    category: 'electrode-collectors',
    summary: 'Fine-blanked collector plates and formed tabs produced on in-house progressive tooling.',
    image: ASSETS.collectorPlate,
    specs: [
      ['Base material', 'Copper, nickel-plated steel'],
      ['Typical gauge', '0.3 – 1.5 mm'],
      ['Tooling', 'In-house progressive die'],
      ['Process route', 'Progressive stamp, form, inspect'],
    ],
  },
  {
    slug: 'ev-battery-tray-underbody-stampings',
    name: 'Automotive Seat 60% Split Backrest Panel',
    category: 'automotive-stampings',
    summary: 'Heavy-gauge stamped automotive rear seat 60% split backrest structural panels formed on presses up to 600T.',
    image: ASSETS.tray,
    specs: [
      ['Base material', 'Automotive high-strength & cold-rolled steel'],
      ['Typical gauge', '1.5 – 4.0 mm'],
      ['Press class', 'Up to 600T'],
      ['Process route', 'Draw, emboss, pierce, CMM verify'],
    ],
  },
  {
    slug: 'automotive-seat-frame-ccb-brackets',
    name: 'Automotive Seat Frame & CCB Brackets',
    category: 'automotive-stampings',
    summary: 'Structural seat frame and cross-car beam brackets formed to automotive tolerances.',
    image: ASSETS.seat,
    specs: [
      ['Base material', 'High-strength steel'],
      ['Typical gauge', '1.5 – 3.0 mm'],
      ['Press class', '250T – 400T'],
      ['Process route', 'Progressive or transfer stamp, weld, inspect'],
    ],
  },
  {
    slug: 'four-door-two-lid-hinges-latches',
    name: 'Four-Door & Two-Lid Hinges and Latches',
    category: 'automotive-stampings',
    summary: 'Stamped hinge and latch components for passenger vehicle door, hood and trunk closures.',
    image: ASSETS.hinge,
    specs: [
      ['Base material', 'Carbon and alloy steel'],
      ['Typical gauge', '2.0 – 4.0 mm'],
      ['Press class', '250T – 315T'],
      ['Process route', 'Progressive stamp, form, assemble'],
    ],
  },
  {
    slug: 'stamped-welded-door-hinge-mounting-brackets',
    name: 'Stamped & Welded Door Hinge Mounting Brackets',
    category: 'automotive-stampings',
    summary: 'Multi-piece stamped and welded mounting brackets for door hinge attachment.',
    image: ASSETS.weldedBracket,
    specs: [
      ['Base material', 'Steel sheet'],
      ['Typical gauge', '2.0 – 4.0 mm'],
      ['Joining', 'Welding and press-fit hardware'],
      ['Process route', 'Stamp, weld, inspect'],
    ],
  },
  {
    slug: 'press-fit-stud-hardware-brackets',
    name: 'Press-Fit Stud Hardware Brackets',
    category: 'precision-hardware',
    summary: 'Precision brackets with pressed-in studs and nuts for electrical and mechanical assemblies.',
    image: ASSETS.studBracket,
    specs: [
      ['Base material', 'Steel, stainless, copper'],
      ['Typical gauge', '0.8 – 3.0 mm'],
      ['Hardware', 'Press-fit studs and clinch nuts'],
      ['Process route', 'Stamp, press-fit, inspect'],
    ],
  },
  {
    slug: 'home-appliance-enclosure-stampings',
    name: 'NEV Battery Pack CCS Integrated Aluminum Busbar',
    category: 'new-energy-busbars',
    summary: 'Precision-stamped integrated aluminum busbar plates for new energy vehicle battery pack Cell Contact Systems (CCS).',
    image: ASSETS.applianceEnclosure,
    specs: [
      ['Base material', '1060 / 1070 / 3003 aluminum alloy'],
      ['Typical gauge', '0.5 – 3.0 mm'],
      ['Tooling', 'In-house progressive die'],
      ['Process route', 'Progressive blank, pierce, emboss, VMM inspect'],
    ],
  },
  {
    slug: 'automotive-seat-cushion-pan',
    name: 'Automotive Seat Cushion Pan Stamping',
    category: 'automotive-stampings',
    summary: 'Deep-drawn high-strength steel automotive seat cushion pan with reinforced bead geometry and precision mounting slots.',
    image: ASSETS.seatCushionPan,
    specs: [
      ['Base material', 'Automotive high-strength steel'],
      ['Press class', '250T – 600T'],
      ['Metrology', 'Hexagon Explorer CMM'],
      ['Quality standard', 'IATF 16949:2016'],
    ],
  },
  {
    slug: 'automotive-seat-side-plate',
    name: 'Automotive Seat Side Plate Stamping',
    category: 'automotive-stampings',
    summary: 'High-strength stamped automotive seat side frame plate with formed stiffening ribs and precision pivot bores.',
    image: ASSETS.seatSidePlate,
    specs: [
      ['Base material', 'High-strength automotive steel sheet'],
      ['Press class', '250T – 315T'],
      ['Metrology', 'Hexagon Explorer CMM'],
      ['Quality standard', 'IATF 16949:2016'],
    ],
  },
]

export const EQUIPMENT = [
  { name: '315T Robotic Stamping Lines', qty: '10 lines', note: 'Automated feed and part transfer' },
  { name: '250T Robotic Stamping Lines', qty: '8 lines', note: 'Automated feed and part transfer' },
  { name: 'APE-600 Press', qty: '600T', note: 'Large tray and structural plates' },
  { name: 'Nillte SV-1370 CNC', qty: 'Machining', note: 'Die components and fixtures' },
  { name: 'Sodick AG400Ls Wire EDM', qty: 'Tooling', note: 'Punch and die precision cutting' },
  { name: 'Hexagon Explorer CMM', qty: 'Metrology', note: 'Dimensional verification' },
  { name: 'Weihong WHB-4030CNC VMM', qty: 'Metrology', note: 'Optical profile measurement' },
  { name: 'Giant Force Salt-Spray Chamber', qty: 'Lab', note: 'Corrosion resistance testing' },
  { name: 'DANA Tensile Tester', qty: 'Lab', note: 'Material strength verification' },
]

export const CASES = [
  { year: '2024', partner: 'Longjing / SVOLT', program: '314Ah ESS battery busbar program' },
  { year: '2023', partner: 'Luxshare ICT', program: 'Avatr E11 BDU busbar assemblies' },
  { year: '2022', partner: 'Gotion', program: 'Battery pack copper busbars' },
  { year: '2021', partner: 'BatteroTech', program: 'Battery module busbar components' },
  { year: '2019', partner: 'ZTNER', program: 'New energy stamped components' },
  { year: '2017', partner: 'PHA', program: 'Automotive stamped hardware' },
  { year: '2015', partner: 'Heda', program: 'Precision stamping supply' },
  { year: '2013', partner: 'Liangu / Kisheng', program: 'Hardware stamping supply' },
  { year: '2010', partner: 'Sakura', program: 'Early stamping partnership' },
]

export type EcosystemPartner = {
  name: string
  logo: string
}

export const ECOSYSTEM: EcosystemPartner[] = [
  { name: 'SVOLT', logo: `${R2}/partners/svolt-v1.png` },
  { name: 'Luxshare ICT', logo: `${R2}/partners/luxshare-ict-v1.png` },
  { name: 'Avatr', logo: `${R2}/partners/avatr-v1.png` },
  { name: 'Gotion High-Tech', logo: `${R2}/partners/gotion-v1.png` },
  { name: 'BatteroTech', logo: `${R2}/partners/batterotech-v1.png` },
  { name: 'ZTNER', logo: `${R2}/partners/ztner-v1.png` },
  { name: 'PHA', logo: `${R2}/partners/pha-v1.png` },
  { name: 'Heda', logo: `${R2}/partners/heda-v1.png` },
  { name: 'SAIC Motor', logo: `${R2}/partners/saic-motor-v1.png` },
  { name: 'Volkswagen', logo: `${R2}/partners/volkswagen-v1.png` },
  { name: 'Geely Auto', logo: `${R2}/partners/geely-auto-v1.png` },
  { name: 'KIA', logo: `${R2}/partners/kia-v1.png` },
]

export const FAQS = [
  ['What does Kunshan Linghong Hardware manufacture?', 'We manufacture precision metal stampings, progressive dies, automotive seat, hinge and battery tray parts, and insulated EV/ESS copper busbar assemblies.'],
  ['Are you a direct manufacturer or a trading company?', 'We are a direct manufacturer operating our own 8,300 m² facility in Kunshan, Jiangsu, with in-house tooling and stamping lines.'],
  ['What is your minimum order quantity?', 'Our typical MOQ is 2,000 pcs. Send your drawing and annual volume and we will confirm the exact quantity in the quote.'],
  ['How long does sampling take?', 'Sample lead time is typically 20–25 days after drawings, material and specification are confirmed.'],
  ['What files should I send for a quote?', 'Send 2D drawings (PDF or DWG) and 3D STEP files where available, with material, gauge, surface requirement, order quantity and annual volume.'],
  ['Do you build progressive dies in-house?', 'Yes. Progressive dies are designed, machined, wire-cut and maintained in our own tool room.'],
  ['Which press tonnages do you run?', 'We operate robotic stamping lines from 250T to 315T plus an APE-600 600T press for larger parts.'],
  ['Which materials can you stamp?', 'T2 copper, SPCC and other cold-rolled steels, galvanized and high-strength steel, stainless steel and aluminium, depending on the program.'],
  ['What copper thicknesses do you handle for busbars?', 'Typical busbar programs run between 1.5 mm and 6.0 mm. Thicker or thinner material can be reviewed on request.'],
  ['What is the difference between vulcanized and PVC dip-coated busbars?', 'Vulcanized busbars carry a thicker moulded rubber jacket for higher insulation demands; PVC dip-coated busbars use a thinner coating suited to compact routing.'],
  ['What are insert-molded BDU/PDU and CCS assemblies?', 'Copper terminals, busbars and nuts are placed in a mould and encapsulated with PA66+GF to form a single insulated assembly.'],
  ['Can you supply busbars with press-fit nuts?', 'Yes. We press-fit nuts and studs into formed copper busbars and verify torque-out and position.'],
  ['Which quality certification do you hold?', 'Our quality management system is registered to IATF 16949:2016, certificate no. 0546870 (CASC 2024A4634).'],
  ['Do you hold ISO 9001 or VDA 6.3 certification?', 'ISO 9001:2015 and VDA 6.3 process audits are on our certification roadmap. Contact us for current status.'],
  ['What inspection equipment do you use?', 'Hexagon Explorer CMM, Weihong WHB-4030CNC VMM, Giant Force salt-spray chamber and a DANA tensile tester.'],
  ['Can you run salt-spray testing?', 'Yes. Salt-spray testing is performed in-house to your specified duration and standard.'],
  ['Can you provide PPAP or first-article documents?', 'We can prepare first-article inspection reports and PPAP-style documentation on request for automotive programs.'],
  ['What tolerances can you hold?', 'Tolerances depend on part geometry and material. Share your drawing and we will review achievable values during quotation.'],
  ['Do you offer surface treatments?', 'Tin, nickel and silver plating, coating and other finishes can be arranged for your part through our process route.'],
  ['Do you offer welding and sub-assembly?', 'Yes. We produce stamped and welded brackets and assemblies with press-fit hardware.'],
  ['How do you pack and ship parts?', 'Parts are packed for export in protective trays or cartons. Incoterms such as FOB and CIF can be quoted.'],
  ['What is the lead time for mass production?', 'Standard mass production lead time is approximately 20 days after tooling approval and sample sign-off, scaled to order volume.'],
  ['Can you review my design for manufacturability?', 'Yes. Our engineers provide feedback on forming, tolerances and material utilisation before tooling starts.'],
  ['Can you sign an NDA?', 'Yes. We are happy to sign a non-disclosure agreement before receiving confidential drawings.'],
  ['Can I audit your factory?', 'Customer visits and audits can be scheduled. Contact us with your preferred dates.'],
  ['Which industries do you serve?', 'New energy vehicles, energy storage, automotive seating and closures, home appliances and general precision hardware.'],
] as const

export const PROCESS_OPTIONS = [
  'Vulcanized Rubber Busbar',
  'PVC Dip-Coated Busbar',
  'Insert-Molded BDU/CCS',
  'Automotive Structural Stamping',
] as const

export const GAUGE_OPTIONS = [
  { label: '1.5 mm T2 Copper / SPCC', tonnage: '250T' },
  { label: '3.0 mm T2 Copper Bar', tonnage: '315T' },
  { label: '5.0 mm High-Current Busbar', tonnage: '315T / 600T' },
  { label: '6.0 mm EV Tray Plate', tonnage: '600T' },
] as const

export const PROCESS_STEPS = [
  { title: 'Progressive Die Stamping & Piercing', short: 'Stamping' },
  { title: 'Multi-Plane CNC Busbar Forming', short: 'Forming' },
  { title: 'Vulcanized / PA66+GF Insert Insulation', short: 'Insulation' },
  { title: 'Hexagon CMM & Dimensional Verification', short: 'Verification' },
] as const
