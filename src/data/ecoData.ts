export interface WasteTypeItem {
  id: string;
  name: string;
  category: 'circular' | 'special';
  streamLabel: string;
  decomposition: string;
  recoveryPotential: string;
  summary: string;
  examples: string[];
  disposalProtocol: string;
  environmentalImpact: string;
  accentHex: string;
  surfaceTint: string;
}

export interface SegregationBin {
  id: 'wet' | 'dry' | 'hazardous' | 'sanitary';
  title: string;
  binColorName: string;
  primaryColor: string;
  secondaryColor: string;
  acceptedText: string;
  description: string;
  examples: string[];
  ruleTip: string;
}

export interface SortingPracticeItem {
  id: string;
  name: string;
  correctBin: 'wet' | 'dry' | 'hazardous' | 'sanitary';
  explanation: string;
}

export interface ProcessStage {
  stepNumber: string;
  id: string;
  title: string;
  shortDesc: string;
  engineeringDetail: string;
  keyEquipment: string;
  outputMetric: string;
}

export interface MaterialFactor {
  id: 'plastic' | 'paper' | 'glass' | 'metal';
  label: string;
  unitHint: string;
  co2PerKg: number;
  energyKwhPerKg: number;
  waterLitersPerKg: number;
  landfillLitersPerKg: number;
  color: string;
}

export interface RecyclingTip {
  id: string;
  title: string;
  category: 'Home & Kitchen' | 'Campus & Office' | 'Shopping & Packaging';
  description: string;
  impactLabel: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export const HERO_BENCHMARKS = [
  {
    label: 'Municipal Diversion Target',
    value: '78%',
    context: 'Sample smart-hub benchmark',
  },
  {
    label: 'Optical Sorting Purity',
    value: '94.5%',
    context: 'NIR & eddy-current line',
  },
  {
    label: 'Organic Compost Yield',
    value: '320 kg',
    context: 'Per 1,000 kg wet waste',
  },
  {
    label: 'Grid Energy Offset',
    value: '4.8 MWh',
    context: 'Per ton aluminum recovered',
  },
];

export const FIVE_RS_PRINCIPLES = [
  {
    id: 'refuse',
    order: '01',
    name: 'Refuse',
    summary: 'Decline single-use plastics, unnecessary flyers, and over-packaged goods before they enter the waste stream.',
    actionExample: 'Carry a reusable cloth tote and decline disposable cutlery on food deliveries.',
  },
  {
    id: 'reduce',
    order: '02',
    name: 'Reduce',
    summary: 'Minimize total material consumption by selecting concentrated, durable, and repairable products.',
    actionExample: 'Switch to double-sided campus printing and bulk-refill household dispensers.',
  },
  {
    id: 'reuse',
    order: '03',
    name: 'Reuse',
    summary: 'Extend product lifespan through repair, donation, refill containers, and secondary packaging use.',
    actionExample: 'Repurpose glass food jars for dry pantry storage and donate functional electronics.',
  },
  {
    id: 'repurpose',
    order: '04',
    name: 'Repurpose',
    summary: 'Transform discarded materials into new functional items without industrial melting or chemical breakdown.',
    actionExample: 'Convert clean shipping cartons into modular lab storage organizers.',
  },
  {
    id: 'recycle',
    order: '05',
    name: 'Recycle',
    summary: 'Process clean, source-segregated dry materials into secondary raw feedstock for manufacturing.',
    actionExample: 'Rinse PET bottles, flatten corrugated cardboard, and sort metals by stream.',
  },
];

export const WASTE_TYPES: WasteTypeItem[] = [
  {
    id: 'biodegradable',
    name: 'Biodegradable Waste',
    category: 'circular',
    streamLabel: 'Green Bin · Organic Stream',
    decomposition: '2 weeks – 6 months',
    recoveryPotential: 'High · Compost & Biogas',
    summary:
      'Organic matter derived from plants and food scraps that naturally decomposes through microbial action into nutrient-rich humus or methane-capture biogas.',
    examples: ['Fruit & vegetable peels', 'Coffee grounds & tea leaves', 'Garden trimmings & dry leaves', 'Leftover cooked food'],
    disposalProtocol:
      'Drain excess liquid, avoid mixing plastic wrappers or twist ties, and deposit in an aerated green wet-waste bin or home compost tumbler.',
    environmentalImpact:
      'Diverting organic waste from landfills prevents anaerobic methane generation—a greenhouse gas 28x more potent than CO2 over 100 years.',
    accentHex: '#15803D',
    surfaceTint: '#ECFDF5',
  },
  {
    id: 'recyclable',
    name: 'Recyclable Waste',
    category: 'circular',
    streamLabel: 'Blue Bin · Dry Recovery',
    decomposition: '50 – 500+ years in landfill',
    recoveryPotential: 'Very High · Closed-Loop Material',
    summary:
      'Clean, dry paper, rigid plastics, glass containers, and ferrous or non-ferrous metals capable of being reprocessed into new industrial raw materials.',
    examples: ['PET & HDPE bottles (#1, #2)', 'Corrugated cardboard & office paper', 'Aluminum cans & steel tins', 'Clear & colored glass jars'],
    disposalProtocol:
      'Empty and lightly rinse food containers, flatten cardboard boxes to save collection volume, and place loose (not bagged) into the dry recycling bin.',
    environmentalImpact:
      'Recycling 1 ton of aluminum saves up to 95% of the energy required for virgin bauxite smelting and prevents open-pit mining degradation.',
    accentHex: '#0369A1',
    surfaceTint: '#F0F9FF',
  },
  {
    id: 'hazardous',
    name: 'Hazardous Waste',
    category: 'special',
    streamLabel: 'Amber Drop-Off · Controlled Stream',
    decomposition: 'Persistent chemical toxicity',
    recoveryPotential: 'Neutralization & Safe Containment',
    summary:
      'Materials exhibiting ignitability, corrosivity, reactivity, or toxicity that pose severe risks to sanitation workers, groundwater tables, and soil ecosystems.',
    examples: ['Lead-acid & lithium batteries', 'Solvent paints & thinners', 'Pesticides & lab reagents', 'Fluorescent CFL tubes (mercury)'],
    disposalProtocol:
      'Keep products in original labeled containers with tight lids. Never pour down drains or mix with municipal bins; deliver to licensed hazardous collection depots.',
    environmentalImpact:
      'A single improperly discarded button battery or liter of motor oil can contaminate thousands of liters of local groundwater.',
    accentHex: '#B45309',
    surfaceTint: '#FFFBEB',
  },
  {
    id: 'electronic',
    name: 'Electronic Waste (E-Waste)',
    category: 'special',
    streamLabel: 'Certified E-Waste Hub',
    decomposition: 'Non-degrading heavy metals',
    recoveryPotential: 'Critical · Precious & Rare-Earth Metals',
    summary:
      'End-of-life electrical and digital devices containing valuable recoverable gold, copper, and silicon alongside regulated toxic elements like lead and cadmium.',
    examples: ['Smartphones & laptops', 'Printed circuit boards & chargers', 'LED monitors & old routers', 'Small kitchen appliances'],
    disposalProtocol:
      'Wipe personal storage media, tape exposed battery terminals, and drop off at certified e-waste take-back kiosks or manufacturer recycling programs.',
    environmentalImpact:
      'Urban mining of e-waste recovers up to 40x higher copper and gold concentrations per ton than primary geological ore extraction.',
    accentHex: '#4338CA',
    surfaceTint: '#EEF2FF',
  },
  {
    id: 'non-recyclable',
    name: 'Non-Recyclable Waste',
    category: 'special',
    streamLabel: 'Charcoal Bin · Sanitary / Residual',
    decomposition: '100 – 1,000+ years',
    recoveryPotential: 'Low · Waste-to-Energy / Engineered Landfill',
    summary:
      'Multi-layer composite packaging, soiled paper fibers, and hygienic items whose contaminated or bonded materials cannot be economically separated.',
    examples: ['Soiled greasy pizza boxes', 'Multi-layer foil chip packets', 'Sanitary & medical tissue waste', 'Broken ceramic & mirror glass'],
    disposalProtocol:
      'Wrap hygienic or sharp items securely in paper before placing in the residual charcoal bin. Never contaminate dry blue recycling streams with greasy paper.',
    environmentalImpact:
      'Keeping non-recyclables out of clean recycling lines prevents "wish-cycling" contamination, which otherwise forces entire truckloads to landfill.',
    accentHex: '#334155',
    surfaceTint: '#F8FAFC',
  },
];

export const SEGREGATION_BINS: SegregationBin[] = [
  {
    id: 'wet',
    title: 'Wet Waste',
    binColorName: 'Emerald Green Bin',
    primaryColor: '#15803D',
    secondaryColor: '#DCFCE7',
    acceptedText: 'Biodegradable & Organic',
    description:
      'High-moisture food scraps and yard clippings destined for aerobic composting or anaerobic biogas digesters.',
    examples: ['Vegetable & fruit peels', 'Cooked leftovers & bones', 'Tea bags & coffee grounds', 'Fresh flowers & leaves'],
    ruleTip: 'Never line wet waste with non-compostable plastic bags.',
  },
  {
    id: 'dry',
    title: 'Dry Waste',
    binColorName: 'Cobalt Blue Bin',
    primaryColor: '#0369A1',
    secondaryColor: '#E0F2FE',
    acceptedText: 'Clean & Recyclable',
    description:
      'Dry, uncontaminated paper, plastics, glass, and metals routed to Material Recovery Facilities (MRFs).',
    examples: ['Clean plastic bottles', 'Flattened cardboard cartons', 'Aluminum beverage cans', 'Newspapers & glass jars'],
    ruleTip: 'Quick-rinse and air-dry containers so food residue does not ruin paper bales.',
  },
  {
    id: 'hazardous',
    title: 'Hazardous & E-Waste',
    binColorName: 'Amber / Red Drop-Off',
    primaryColor: '#B45309',
    secondaryColor: '#FEF3C7',
    acceptedText: 'Toxic & Electronic Items',
    description:
      'Batteries, chemicals, bulbs, and retired electronics requiring specialized neutralization or component recovery.',
    examples: ['AA / Lithium batteries', 'Old chargers & circuit boards', 'CFL bulbs & thermometers', 'Expired paints & sprays'],
    ruleTip: 'Store dry in an isolated box until taken to a certified collection center.',
  },
  {
    id: 'sanitary',
    title: 'Reject / Residual',
    binColorName: 'Charcoal Slate Bin',
    primaryColor: '#334155',
    secondaryColor: '#F1F5F9',
    acceptedText: 'Non-Recyclable Solids',
    description:
      'Multi-layered wrappers, ceramics, and hygienic rejects safely contained for engineered disposal.',
    examples: ['Soiled tissues & masks', 'Greasy food-stained boxes', 'Foil-lined snack wrappers', 'Broken ceramic plates'],
    ruleTip: 'Keeping these out of blue bins keeps recycling recovery rates high.',
  },
];

export const SORTING_PRACTICE_ITEMS: SortingPracticeItem[] = [
  {
    id: 'banana',
    name: 'Banana Peel & Coffee Grounds',
    correctBin: 'wet',
    explanation: 'Organic plant matter decomposes rapidly in green wet-waste composting streams.',
  },
  {
    id: 'soda-can',
    name: 'Rinsed Aluminum Soda Can',
    correctBin: 'dry',
    explanation: 'Clean aluminum is infinitely recyclable and goes into the blue dry-waste bin.',
  },
  {
    id: 'battery',
    name: 'Used Lithium-Ion Battery',
    correctBin: 'hazardous',
    explanation: 'Batteries can ignite in compactor trucks and leak heavy metals; always route to hazardous/e-waste collection.',
  },
  {
    id: 'pizza-box',
    name: 'Oil-Soaked Pizza Box Bottom',
    correctBin: 'sanitary',
    explanation: 'Heavy grease bonds to paper fibers and spoils entire pulp batches; place soiled cardboard in residual waste.',
  },
  {
    id: 'pet-bottle',
    name: 'Crushed Water Bottle (#1 PET)',
    correctBin: 'dry',
    explanation: 'Empty PET bottles are high-value dry recyclables processed into new fibers and packaging.',
  },
  {
    id: 'charger',
    name: 'Broken USB Laptop Charger',
    correctBin: 'hazardous',
    explanation: 'Cables and power adapters contain copper and solder alloys recovered through e-waste drop-offs.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    stepNumber: '01',
    id: 'collection',
    title: 'Smart Collection & Weigh-In',
    shortDesc: 'Source-segregated pickup with IoT bin fill telemetry.',
    engineeringDetail:
      'Ultrasonic fill-level sensors optimize collection routes, cutting fuel emissions while ensuring wet, dry, and hazardous fractions remain physically separated inside compartmentalized vehicles.',
    keyEquipment: 'Compartmentalized EV trucks & IoT ultrasonic bin nodes',
    outputMetric: 'Up to 32% collection fuel reduction',
  },
  {
    stepNumber: '02',
    id: 'sorting',
    title: 'Automated Optical & Magnetic Sorting',
    shortDesc: 'Precision separation by density, spectrum, and conductivity.',
    engineeringDetail:
      'At the Material Recovery Facility (MRF), trommel screens size-grade waste, overhead magnets extract ferrous steel, eddy-current rotors repel aluminum, and Near-Infrared (NIR) optical cameras sort PET, HDPE, and paper at high speed.',
    keyEquipment: 'NIR optical sorters, eddy-current separators, ballistic screens',
    outputMetric: '94.5% automated stream purity',
  },
  {
    stepNumber: '03',
    id: 'cleaning',
    title: 'Washing, Granulation & Shredding',
    shortDesc: 'Removing adhesives, labels, and food residues.',
    engineeringDetail:
      'Sorted plastics and glass undergo hot-wash friction baths and float-sink density tanks to separate bottle caps from bodies before mechanical granulation into uniform flakes or cullet.',
    keyEquipment: 'Friction washers, float-sink tanks, rotary granulators',
    outputMetric: '< 0.5% residual moisture & label ash',
  },
  {
    stepNumber: '04',
    id: 'reprocessing',
    title: 'Thermal Melting & Hydro-Pulping',
    shortDesc: 'Transforming clean flakes and fibers into raw feedstock.',
    engineeringDetail:
      'Plastic flakes are extruded into uniform resin pellets, glass cullet is furnace-melted at lower temperatures than virgin sand, metal bales are smelted, and paper enters hydro-pulpers for de-inking.',
    keyEquipment: 'Twin-screw extruders, induction furnaces, hydro-pulpers',
    outputMetric: '65%–95% energy saved vs. virgin ore',
  },
  {
    stepNumber: '05',
    id: 'manufacturing',
    title: 'Circular Product Manufacturing',
    shortDesc: 'Closing the loop into new bottles, textiles, and cans.',
    engineeringDetail:
      'Certified secondary pellets, recycled aluminum sheets, and recovered paperboard re-enter supply chains as food-grade containers, automotive parts, and architectural insulation.',
    keyEquipment: 'Closed-loop injection molders & sheet rolling mills',
    outputMetric: 'Continuous multi-cycle material lifespan',
  },
];

export const MATERIAL_FACTORS: MaterialFactor[] = [
  {
    id: 'plastic',
    label: 'Plastic (PET / HDPE)',
    unitHint: 'Bottles, rigid containers',
    co2PerKg: 1.52,
    energyKwhPerKg: 5.8,
    waterLitersPerKg: 18.0,
    landfillLitersPerKg: 3.2,
    color: '#16A34A',
  },
  {
    id: 'paper',
    label: 'Paper & Cardboard',
    unitHint: 'Cartons, office paper',
    co2PerKg: 1.15,
    energyKwhPerKg: 4.1,
    waterLitersPerKg: 26.5,
    landfillLitersPerKg: 2.1,
    color: '#0369A1',
  },
  {
    id: 'glass',
    label: 'Glass Containers',
    unitHint: 'Jars, beverage bottles',
    co2PerKg: 0.34,
    energyKwhPerKg: 1.2,
    waterLitersPerKg: 4.5,
    landfillLitersPerKg: 0.8,
    color: '#0F766E',
  },
  {
    id: 'metal',
    label: 'Metal (Aluminum & Steel)',
    unitHint: 'Beverage cans, tins',
    co2PerKg: 8.9,
    energyKwhPerKg: 14.0,
    waterLitersPerKg: 32.0,
    landfillLitersPerKg: 1.6,
    color: '#133A29',
  },
];

export const RECYCLING_TIPS: RecyclingTip[] = [
  {
    id: 'tip-1',
    title: 'Maintain a Dual-Bin Kitchen Station',
    category: 'Home & Kitchen',
    description: 'Place green wet-waste and blue dry-waste bins side by side under the sink so segregation happens effortlessly at the point of disposal.',
    impactLabel: 'Prevents ~85% organic contamination',
  },
  {
    id: 'tip-2',
    title: 'Empty, Quick-Rinse, and Dry',
    category: 'Home & Kitchen',
    description: 'Use leftover dishwater to rinse yogurt tubs or sauce jars before placing them in the blue bin. Moisture-free dry waste keeps paper recyclable.',
    impactLabel: 'Protects cardboard bale quality',
  },
  {
    id: 'tip-3',
    title: 'Keep Recyclables Loose, Not Bagged',
    category: 'Home & Kitchen',
    description: 'Plastic trash bags tangle around MRF optical sorting star-screens. Empty dry recyclables loose directly into collection bins.',
    impactLabel: 'Cuts sorting downtime by 25%',
  },
  {
    id: 'tip-4',
    title: 'Flatten Corrugated Boxes Completely',
    category: 'Campus & Office',
    description: 'Breaking down delivery cartons triples bin storage capacity and reduces the number of collection truck trips required per week.',
    impactLabel: '3x bin volume efficiency',
  },
  {
    id: 'tip-5',
    title: 'Print Double-Sided & Reuse Scratch Sheets',
    category: 'Campus & Office',
    description: 'Set lab printers to duplex grayscale by default and collect single-sided printouts in a campus draft tray before recycling.',
    impactLabel: 'Cuts office paper demand up to 40%',
  },
  {
    id: 'tip-6',
    title: 'Establish a Shared E-Waste Battery Jar',
    category: 'Campus & Office',
    description: 'Keep a labeled non-conductive container in dorms or labs for dead batteries and cables, then drop them off monthly at an e-waste hub.',
    impactLabel: 'Eliminates heavy-metal leachate',
  },
  {
    id: 'tip-7',
    title: 'Choose Mono-Material Packaging',
    category: 'Shopping & Packaging',
    description: 'Prefer glass jars, aluminum cans, or single-resin #1/#2 bottles over laminated multi-layer foil pouches that cannot be separated.',
    impactLabel: 'Enables closed-loop recovery',
  },
  {
    id: 'tip-8',
    title: 'Carry a Refillable Bottle & Cloth Tote',
    category: 'Shopping & Packaging',
    description: 'Source reduction is always cleaner than recycling. Carrying reusable essentials eliminates hundreds of single-use items annually.',
    impactLabel: 'Saves ~180 PET bottles/year',
  },
  {
    id: 'tip-9',
    title: 'Check Local Resin Codes (#1–#7)',
    category: 'Shopping & Packaging',
    description: 'PET (#1), HDPE (#2), and PP (#5) have strong municipal recovery markets, whereas Polystyrene (#6) and mixed #7 rarely get recycled.',
    impactLabel: 'Eliminates wish-cycling waste',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Segregation Basics',
    question: 'Which colored bin is designated for biodegradable wet waste like vegetable peels and coffee grounds?',
    options: ['Cobalt Blue Bin', 'Emerald Green Bin', 'Charcoal Slate Bin', 'Amber E-Waste Box'],
    correctIndex: 1,
    explanation: 'The Emerald Green Bin collects biodegradable organic matter suitable for composting or anaerobic biogas recovery.',
  },
  {
    id: 2,
    topic: 'Contamination Control',
    question: 'Why should an oil-soaked pizza box bottom NOT be placed into the dry paper recycling bin?',
    options: [
      'Cardboard is always non-recyclable',
      'Grease binds to paper fibers and spoils clean pulp batches',
      'Pizza boxes contain metallic foil',
      'Cardboard absorbs too much sunlight',
    ],
    correctIndex: 1,
    explanation: 'During hydro-pulping, oil cannot be separated from cellulose fibers, weakening and contaminating the entire recycled paper batch.',
  },
  {
    id: 3,
    topic: 'Energy Savings',
    question: 'Approximately how much energy is saved by recycling aluminum cans compared to producing virgin aluminum from bauxite ore?',
    options: ['Around 15%', 'Around 35%', 'Up to 95%', 'Less than 5%'],
    correctIndex: 2,
    explanation: 'Smelting recycled aluminum requires only ~5% of the electricity needed for primary electrolytic refining of bauxite.',
  },
  {
    id: 4,
    topic: 'Hazardous & E-Waste',
    question: 'How should used lithium-ion batteries and broken chargers be disposed of?',
    options: [
      'Placed inside the blue dry recycling bin',
      'Flushed or washed down utility sinks',
      'Dropped off at a certified hazardous or e-waste collection point',
      'Mixed with wet kitchen compost',
    ],
    correctIndex: 2,
    explanation: 'Lithium batteries pose severe fire hazards in compaction trucks and contain toxic heavy metals that must be safely recovered.',
  },
  {
    id: 5,
    topic: 'Sorting Engineering',
    question: 'Which automated technology inside a modern Material Recovery Facility (MRF) separates aluminum cans from plastics?',
    options: [
      'Eddy-current separator',
      'Thermal incinerator',
      'Manual paper shredder',
      'Biological compost drum',
    ],
    correctIndex: 0,
    explanation: 'Eddy-current separators create a rapidly alternating magnetic field that induces repulsive currents in non-ferrous aluminum, propelling it off the belt.',
  },
  {
    id: 6,
    topic: 'Waste Hierarchy',
    question: 'In the 5Rs sustainability hierarchy, which action carries the highest environmental priority?',
    options: ['Recycle after use', 'Refuse & Reduce at source', 'Landfill compaction', 'Incineration'],
    correctIndex: 1,
    explanation: 'Preventing waste before it is generated (Refuse and Reduce) saves 100% of manufacturing, transport, and reprocessing energy.',
  },
  {
    id: 7,
    topic: 'Polymer Identification',
    question: 'Which two plastic resin codes are most widely accepted and valuable in municipal recycling systems?',
    options: [
      '#1 (PET) and #2 (HDPE)',
      '#3 (PVC) and #6 (Polystyrene)',
      '#6 (PS) and #7 (Other mixed)',
      'Unlabeled multi-layer snack films',
    ],
    correctIndex: 0,
    explanation: 'PET (#1, water bottles) and HDPE (#2, milk jugs/detergent bottles) are mono-materials with high optical sorting accuracy and strong resale demand.',
  },
  {
    id: 8,
    topic: 'Greenhouse Gases',
    question: 'What major environmental benefit comes from composting organic wet waste instead of burying it in a landfill?',
    options: [
      'It increases plastic decomposition speed',
      'It prevents potent anaerobic methane gas emissions',
      'It turns organic food scraps into glass cullet',
      'It removes all carbon from the atmosphere permanently',
    ],
    correctIndex: 1,
    explanation: 'Oxygen-starved organic waste in landfills produces methane, whereas aerobic composting yields nutrient-rich humus without high methane output.',
  },
];
