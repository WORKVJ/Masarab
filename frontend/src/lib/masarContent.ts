/**
 * Official site content for Masar Arabia First Trading Co.
 * Source: https://masararabia.com — home, about-us, contact-us, products and the 8 product pages.
 * The deeper product pages, valves, instrument catalogue and brands are in ./catalog.ts.
 * Copy is verbatim from the client's site; only obvious
 * typos were corrected ("Air Handing Units" → "Air Handling Units", a stray "...." and a lowercase
 * sentence start). Product photos are the client's own, saved under /public/images/masar/products/.
 */

export const CONTACT = {
  company: 'Masar Arabia First Trading Company',
  addressLines: ['Othman Bin Afan Street', 'PO Box No. 16301', 'Jeddah 22234, Saudi Arabia'],
  /** second office */
  address2Lines: ['Dammam', 'Eastern Province', 'KSA'],
  phoneDisplay: '+966 12 657 6896',
  phoneHref: 'tel:+966126576896',
  email: 'info@masararabia.com',
  mapUrl: 'https://maps.app.goo.gl/RAB2YFVWJQF3d8QG6',
  map2Url: 'https://www.google.com/maps/search/?api=1&query=Dammam%2C+Eastern+Province%2C+Saudi+Arabia',
  facebook: 'https://www.facebook.com/people/Masar-Arabia/100091987398412/',
  instagram: 'https://www.instagram.com/masararabia/',
};

/** Contact page ("Contact Us" section). */
export const CONTACT_PAGE = {
  heading: 'Contact Us',
  text: 'We understand the importance of approaching each work integrally and believe in the power of simple and easy communication.',
};

/** Home page "About" section. */
export const ABOUT = {
  eyebrow: 'About Masar Arabia',
  heading: 'Empowering Industries with Reliable Solutions for Success',
  paragraphs: [
    'Masar Arabia, a division of Masar Arabia First Trading Company, is the leading supplier of industrial products in Saudi Arabia, specializing in FRP Gratings. With expertise in various disciplines including chemical supply, safety equipment, manufacturing, water treatment, and more, we provide top-quality solutions.',
    'Our product range includes general construction materials, mechanical, electrical, and instrumentation products, with a focus on durable and skid-resistant gratings for maximum safety. As trusted FRP fan manufacturers in Saudi Arabia, we ensure our products meet stringent quality standards to enhance industrial ventilation systems.',
    'We are also renowned as safety equipment suppliers in Saudi Arabia, offering a comprehensive range of safety gear to promote workplace safety. Additionally, as chemical suppliers in Saudi Arabia, we provide high-quality chemicals for various industrial applications.',
    'Masar Arabia is committed to providing safe and secure services, guaranteeing high-quality products, excellent service, and timely delivery at competitive rates. As one of the premier suppliers of industrial products from renowned manufacturers, we contribute to improving the standard of living and participating in the global economy.',
    'Partner with Masar Arabia for trusted industrial solutions that prioritize quality, safety, and customer satisfaction. Whether you need water treatment solutions or reliable FRP fans, we have you covered.',
  ],
  stats: [
    { value: 500, suffix: '+', label: 'Customers' },
    { value: 5000, suffix: '+', label: 'Products Delivered' },
    { value: 10, suffix: '+', label: 'Years of Experience' },
  ],
};

/** About Us page. */
export const ABOUT_PAGE = {
  bannerHeading: 'Your Trusted Partner for Industrial Solutions',
  heading: 'Empowering Industries with Premium Supplies.',
  paragraphs: [
    'As Masar Arabia First Trading Company, we specialize in the procurement and supply of Mechanical, Electrical, and Instrumentation materials and equipment. Our expertise extends to providing services for plants in industries such as Industrial, Power, Water and Desalination, Oil & Gas, Cement, Fertilizers, Sugar, Chemicals, Steel mills, Mining, Pharmaceutical and Food Segments.',
    'At Masar Arabia, we take pride in offering a wide range of high-quality industrial products sourced from reputable manufacturers. Our commitment to excellence ensures that you receive reliable and durable solutions for your specific needs.',
    'Whether you require materials, equipment, or services, Masar Arabia is here to support your industrial ventures. Trust us as your dedicated partner in delivering superior industrial solutions that drive success in your operations.',
  ],
};

/** Home page stats banner. */
/** The home page banner slides of the old site (one per division), word for word. */
export const HOME_SLIDES = [
  { category: 'cooling', title: 'Optimize Cooling Efficiency with Masar Arabia', text: 'Optimize cooling performance with our expertly designed Cooling Towers and FRP Fans. Tailored for various industries, our solutions offer maximum efficiency and minimal downtime.' },
  { category: 'water', title: 'Advanced Water Treatment Solutions', text: 'Experience the future of water purification with Masar Arabia. Our cutting-edge solutions deliver exceptional water quality, tailored to your specific needs.' },
  { category: 'mechanical', title: 'Precision Mechanical Components for Superior Performance', text: "Enhance industrial operations with Masar Arabia's high-quality mechanical components, ensuring seamless performance, durability, and reliability." },
  { category: 'chemical', title: 'Effective and Sustainable Chemical Solutions for Industries', text: 'Discover high-quality chemicals from Masar Arabia. Our commitment to quality ensures reliable solutions that optimize your industrial processes and drive sustainable growth.' },
  { category: 'electrical', title: 'Power Your Industry with Premium Electrical Solutions', text: "Elevate your industrial operations with Masar Arabia's premium electrical solutions. From grating and handrails to specialized components, our comprehensive range of products ensures enhanced efficiency, safety, and reliability." },
  { category: 'safety', title: 'Uncompromising Safety for Your Workforce', text: 'Enhance workplace safety with our reliable, high-quality safety equipments. Exceeding industry standards, we offer comprehensive safety solutions to meet your needs.' },
] as const;

/** contact-us.php intro (also the editable default in the admin panel) */
export const CONTACT_INTRO = 'We understand the importance of approaching each work integrally and believe in the power of simple and easy communication.';

export const STATS_BANNER = {
  heading: ['Comprehensive Product Range', 'Uncompromising Quality'],
  text: 'With years of experience serving a diverse range of industries, Masar Arabia is your trusted industrial supplier. We take pride in delivering exceptional service and consistently exceeding customer expectations.',
};

export interface CategoryProduct {
  name: string;
  description: string;
  /** the client's product photo */
  image?: string;
  /** the individual products in this category (shown as a list on the card) */
  items?: string[];
  /** sub-heading the product is listed under on its division page */
  group?: string;
}

export interface Category {
  id: string;
  /** URL segment for /products/[slug] */
  slug: string;
  name: string;
  /** banner heading of the category page */
  headline: string;
  /** short card text from the products catalogue page — also the meta description */
  summary: string;
  /** full intro text of the category page (one string per paragraph) */
  intro: string[];
  image: string;
  products: CategoryProduct[];
}

const photo = (dir: string) => (file: string) => `/images/masar/products/${dir}/${file}`;
const cooling = photo('cooling-and-frp');
const water = photo('water-treatment');
const chem = photo('chemical');
const elec = photo('electrical');
const mech = photo('mechanical');
const safe = photo('safety-equipment');
const instr = photo('instrumentation');

export const CATEGORIES: Category[] = [
  {
    id: 'cooling',
    slug: 'cooling-solutions',
    name: 'Cooling Solutions',
    headline: 'Efficient Cooling Solutions',
    summary:
      'Optimize cooling efficiency with high-performance Cooling Towers, FRP Fans, and Ventilator Fans, designed for reliable heat dissipation, energy savings, and enhanced productivity across various industries.',
    intro: [
      "Experience optimal cooling with Masar Arabia's innovative Cooling Towers, FRP Fans, and Ventilator Fans. Tailored for diverse industries, our products ensure peak performance and energy efficiency. From dissipating heat effectively to maintaining ideal environments, our solutions stand as a testament to quality and reliability. Partner with us to enhance processes, reduce downtime, and drive productivity. Choose sustainability and excellence with Masar Arabia's Cooling Towers & FRP Fans.",
    ],
    image: '/images/masar/cooling-and-frp.webp',
    products: [
      { name: 'Cooling Towers', image: cooling('cooling-solutions-in-saudi.webp'), description: 'Energy-efficient cooling towers ensure optimal heat exchange, supporting industrial and HVAC systems with durable designs for maximum performance and cost savings.' },
      { name: 'Chiller', image: cooling('industrial-air-cooled-chiller.webp'), description: 'Masar Arabia supplies energy-efficient chillers for precise temperature control for industrial & commercial applications. Ensure reliable performance, reduced energy costs and durability for optimal cooling solutions.' },
      { name: 'Portable Ventilation / Exhaust Fans', image: safe('ventilation-exhaust-fan.webp'), description: 'Portable ducted fans and wall-mounted, tubular and large-diameter axial fans for fresh-air supply, spot cooling and the extraction of hot or stale air in plants, workshops and confined spaces.' },
    ],
  },
  {
    id: 'water',
    slug: 'water-treatment',
    name: 'Water Treatment',
    headline: 'Elevating Water Treatment Excellence',
    summary:
      'Advanced water treatment solutions featuring EDI, EDR, Membrane Degassing, and high-purity systems, delivering efficient, sustainable, and reliable water purification for various industries.',
    intro: [
      'Masar Arabia, in collaboration with Pure Water Group, emerges as a leading water treatment company in Saudi Arabia, providing state-of-the-art solutions. Our offerings include Electro Deionization-EDI, Electro Dialysis Reversal-EDR, Membrane Degassing, High Purity Water Systems, Ready-to-Run Equipment, and Modules & Parts. Explore Vnx-Max, Edipure Advanced, Basic Compact Lx, and Basic Compact Mx solutions for unparalleled water treatment excellence. Trust Masar Arabia to deliver innovation, reliability, and pure water solutions that redefine industry standards.',
    ],
    image: '/images/masar/water-treatment.webp',
    products: [
      { name: 'Electro Deionization – EDI', image: water('industrial-water-purification.webp'), description: 'Advanced Electro Deionization (EDI) technology produces continuous, chemical-free High Purity and Ultra Pure Water, reducing costs, improving efficiency, and eliminating hazardous chemicals for consistent, eco-friendly water treatment solutions.' },
      { name: 'Electro Dialysis Reversal – EDR', image: water('water-and-water-treatment.webp'), description: 'EDR enhances traditional electrodialysis with polarity reversal, improving feed water tolerance, reducing pretreatment needs, and offering efficient desalination and wastewater recovery with lower energy consumption.' },
      { name: 'Membrane Degassing – MD', image: water('water-treatment-equipment.webp'), description: 'Membrane Degassing offers chemical-free, energy-efficient gas removal, protecting deionization equipment and improving water quality. It uses gas-permeable membranes, supported by vacuum or stripping gas, for efficient degassing.' },
      { name: 'Ready-To-Run Equipment', image: water('water-treatment-equipment-ready-to-run.webp'), description: 'Fully tested, certified, and designed for seamless integration, ensuring quick setup, reliable operation, and compatibility with any Reverse Osmosis system, backed by comprehensive support and documentation.' },
      { name: 'High Purity Water Systems', image: water('pure-water-solutions.webp'), description: 'Used in pharmaceuticals and hemodialysis, High Purity and Ultra Pure Water systems remove contaminants through deionization, Reverse Osmosis (RO), and Electrodeionization (EDI), ensuring consistent, high-quality water for critical applications.' },
      { name: 'VNX-Max', image: water('industrial-water-purification-vnx-max.webp'), description: 'Provides ultra-pure water with high flow rates (15-180 m³/h), low maintenance, no chemicals, and efficient ionic removal, ideal for reliable, eco-friendly water purification.' },
      { name: 'Modules and Parts', image: water('water-purification-systems.webp'), description: 'Ensures rapid delivery of Ionpure modules and parts, offering OEM training, system design, and expert support from a strategically located European warehouse for global distribution.' },
      { name: 'Basic Compact LX', image: water('water-treatment-system.webp'), description: 'Provides ultra-pure water with high ionic removal (0.22 to 7.67 m³/h), featuring advanced plug-and-play CEDI technology, low maintenance, and chemical-free operation for reliable water purification.' },
      { name: 'EDIpure Advanced', image: water('water-purification.webp'), description: 'Delivers ultra-pure water with flow rates of 0.22 to 7.67 m³/h, featuring high ionic removal, low maintenance, and chemical-free, plug-and-play operation for efficient, eco-friendly water purification.' },
      { name: 'Basic Compact MX', image: water('best-industrial-water-purification.webp'), description: 'Delivers ultra-pure water with high ionic removal (15 to 750 l/h), featuring advanced plug-and-play CEDI technology, low maintenance, and chemical-free operation for efficient water purification.' },
    ],
  },
  {
    id: 'chemical',
    slug: 'chemical',
    name: 'Chemical',
    headline: 'Driving Progress through Advanced Chemical Solutions',
    summary:
      'Wide range of high-quality chemicals including alcohols, aromatics, ketones, and oleo chemicals, designed to enhance operational efficiency and drive innovation across diverse industries.',
    intro: [
      'Masar Arabia stands as a reliable source for a wide range of high-quality chemicals, catering to diverse industries in Saudi Arabia. As prominent chemical suppliers and distributors in Saudi Arabia, we offer alcohols, aromatics, ketones, oleo chemicals, and more. Our unwavering commitment to excellence guarantees top-notch products that not only optimize operational efficiency but also fuel innovation. Partner with Masar Arabia today to access superior chemical solutions and empower your business for enduring success in a sustainable future.',
    ],
    image: '/images/masar/chemical.webp',
    products: [
      { name: 'Alcohols', image: chem('industrial-chemical-suppliers-ksa.webp'), description: 'Offering a wide range of industrial-grade alcohols, ensuring quality and consistency for chemical, pharmaceutical, and manufacturing applications.', items: ['Methanol', 'Ethanol', 'Isopropyl Alcohol (IPA)', 'n-Butanol'] },
      { name: 'Aromatics', image: chem('chemical-manufacturing-company-saudi.webp'), description: 'High-purity aromatic solvents designed for industries requiring precision in chemical formulations and manufacturing processes.', items: ['Toluene', 'Xylene (Mixed / o-Xylene)', 'Ethylbenzene', 'Styrene Monomer', 'Aromatic Solvent 100'] },
      { name: 'Ketones', image: chem('industrial-chemical-suppliers.webp'), description: 'Reliable ketone solutions tailored for industrial coatings, adhesives, and chemical synthesis needs.', items: ['Acetone', 'Methyl Ethyl Ketone (MEK)', 'Methyl Isobutyl Ketone', 'Cyclohexanone'] },
      { name: 'Oleo Chemicals', image: chem('chemical-products.webp'), description: 'Sustainable oleo chemicals, ideal for industrial applications in lubricants, surfactants, and personal care products.', items: ['Glycerine'] },
      { name: 'Chlorinated Solvents', image: chem('industrial-chemical-cleaning-products.webp'), description: 'Premium chlorinated solvents engineered for cleaning, degreasing, and advanced chemical processing.', items: ['Methylene Chloride (DCM)', 'Trichloroethylene (TCE)', 'Perchloroethylene (PCE)', 'Chloroform'] },
      { name: 'Esters', image: chem('industrial-chemical-suppliers-near-me.webp'), description: 'Top-quality esters perfect for use in industrial formulations like coatings, adhesives, and plastic manufacturing.', items: ['Ethyl Acetate', 'Butyl Acetate', 'Methyl Acetate', 'Isopropyl Acetate', 'Methyl Methacrylate (MMA)'] },
      { name: 'Aliphatics', image: chem('industrial-chemicals-saudi-arabia.webp'), description: 'High-performance aliphatic solvents catering to the needs of paints, coatings, and agrochemical industries.', items: ['n-Hexane', 'n-Heptane', 'White Spirit'] },
      { name: 'Plasticizers', image: chem('industrial-chemical-products.webp'), description: 'Durable plasticizers enhancing flexibility, durability, and resilience in a variety of industrial plastic products.', items: ['DOP (DEHP)', 'DOTP', 'DINP', 'DBP', 'DOA'] },
      { name: 'Glycols', image: chem('chemical-products-saudi-arabia.webp'), description: 'Industrial-grade glycols for applications in antifreeze, resins, and diverse chemical formulations.', items: ['Mono Ethylene Glycol (MEG)', 'Diethylene Glycol (DEG)', 'Triethylene Glycol (TEG)', 'Propylene Glycol (PG)', 'Butylene Glycol'] },
      { name: 'Other Chemicals', image: chem('industrial-chemical-suppliers-ksa-bulk-bags.webp'), description: 'Comprehensive chemical solutions for diverse industrial needs, ensuring quality and reliability.', items: ['EDTA-2Na', 'Sodium Metabisulphite', 'Process Additives', 'Surfactants'] },
      { name: 'Glycol Ethers', image: chem('industrial-chemical-cleaning-products-glycol-ethers.webp'), description: 'Superior glycol ethers for use in paints, coatings, and advanced cleaning formulations.', items: ['Butyl Glycol (EGBE)', 'Butyl Diglycol (DEGBE)'] },
      { name: 'Inorganic Chemicals', image: chem('chemical-manufacturing-company-saudi-inorganic.webp'), description: 'Industrial inorganic salts and minerals for water treatment, detergents, glass, food processing and chemical manufacturing.', items: ['Sodium Sulphate', 'Sodium Carbonate', 'Calcium Chloride', 'Ammonium Chloride', 'Sodium Metabisulphite'] },
      { name: 'Acids & Alkalis', image: chem('acids-alkalis.webp'), description: 'Industrial acids and alkalis for pH control, cleaning, metal treatment and chemical processing.', items: ['Hydrochloric Acid (HCl)', 'Sulphuric Acid (H₂SO₄)', 'Nitric Acid (HNO₃)', 'Phosphoric Acid (H₃PO₄)', 'Sodium Hydroxide (NaOH)', 'Potassium Hydroxide (KOH)', 'Soda Ash / Sodium Bicarbonate'] },
      { name: 'Water Treatment Chemicals', image: chem('industrial-water-purification-chemicals.webp'), description: 'Chemicals for disinfection, clarification and scale and corrosion control in cooling, boiler and process water systems.', items: ['Sodium Hypochlorite', 'Coagulants (PAC, Alum)', 'Flocculants (Polymer)', 'Antiscalants', 'Corrosion Inhibitors', 'Biocides', 'Oxygen Scavengers'] },
    ],
  },
  {
    id: 'electrical',
    slug: 'electrical',
    name: 'Electrical',
    headline: 'Empowering Electrical Excellence',
    summary:
      'Comprehensive industrial solutions for sectors like Power, Oil & Gas, Chemicals, and more. We offer high-quality grating options including FRP, Steel, and Stainless Steel, ensuring durable, reliable, and timely solutions for all your plant needs.',
    intro: [
      'Masar Arabia is a trusted supplier specializing in premium industrial solutions. With a focus on industries such as Industrial, Power, Water and Desalination, Oil & Gas, Cement, Fertilizers, Sugar, Chemicals, Steel mills, Mining, Pharmaceutical, and Food Segments, we provide comprehensive solutions to meet your plant requirements.',
      'Choose from our wide range of high-quality grating options, including FRP, Steel, and Stainless Steel. Our commitment to excellence ensures timely delivery and competitive rates. Whether you need Electro forged Steel Grating, FRP/GRP Grating, Manually Welded Steel Grating, Stainless Steel Grating, or other related products like Stair Tread & Grating Clips, Press Locked Grating, Duct Iron Grating, and Steel/FRP Handrail & Ladders, we have you covered.',
    ],
    image: '/images/masar/electrical.webp',
    products: [
      // LED flood lights (client request, names from the supplier's page)
      { name: '1500W LED Flood Light', image: elec('led/industrial-electrical-equipment.webp'), group: 'LED Flood Lights', description: '1500W LED flood light.' },
      { name: '300W S-1 Series LED Flood Light', image: elec('led/electrical-items-supplier.webp'), group: 'LED Flood Lights', description: '300W LED flood light from the S-1 series.' },
      { name: '200W Outdoor LED Flood Light', image: elec('led/industrial-electrical-supply.webp'), group: 'LED Flood Lights', description: '200W LED flood light for outdoor use.' },
      { name: '960W Tennis Court LED Flood Light', image: elec('led/electrical-products-suppliers-saudi.webp'), group: 'LED Flood Lights', description: '960W LED flood light for tennis courts.' },
      { name: '1200W Outdoor LED Flood Light', image: elec('led/industrial-electrical-equipment-led-flood-light-1200w.webp'), group: 'LED Flood Lights', description: '1200W LED flood light for outdoor use.' },
      { name: 'Anti-Corrosion Marine LED Flood Light (C5M)', image: elec('led/electrical-items-supplier-marine-led-flood-light.webp'), group: 'LED Flood Lights', description: 'C5M anti-corrosion LED flood light for marine use.' },
      { name: '600W Circular LED High Mast Light', image: elec('led/industrial-electrical-supply-led-high-mast-light.webp'), group: 'LED Flood Lights', description: '19 inch circular LED high mast light, 600W.' },
      { name: '1000W Waterproof LED Flood Light', image: elec('led/electrical-products-suppliers-saudi-led-flood-light-1000w.webp'), group: 'LED Flood Lights', description: '1000W waterproof LED flood light.' },
      { name: '1200W High-Power LED Spotlight', image: elec('led/industrial-electrical-equipment-led-spotlight-1200w.webp'), group: 'LED Flood Lights', description: '1200W high-power LED spotlight.' },
    ],
  },
  {
    id: 'instrumentation',
    slug: 'instrumentation',
    name: 'Instrumentation',
    headline: 'Delivering Premium Instrumentation Solutions with Unmatched Quality',
    summary:
      'Precision instrumentation solutions including Flow Meters, Gas Detectors, Gauges, Sensors, and more, designed to enhance safety, accuracy, and operational efficiency across diverse industries.',
    intro: [
      "Experience the pinnacle of accuracy and reliability with Masar Arabia's comprehensive range of quality-tested instrumentation solutions. Our offerings span Flow Meters, Gas Detectors, Gauges, Level Measurement tools, Sensors, Accelerometers, Probe Sets, Test & Measurement devices, Positioners, Valves, IP Converters, Pressure Measurement instruments, and Temperature Monitoring systems. Tailored to meet the unique demands of various industries, our precision instruments redefine measurement standards. Whether you seek enhanced safety with Gas Detectors, optimized operations with Level Monitoring, or precise control with Positioners, Masar Arabia is your trusted partner for innovation and excellence in instrumentation.",
      'With a commitment to exceptional customer service and timely delivery, Masar Arabia is your trusted partner for all your instrumentation needs.',
    ],
    image: '/images/masar/instrumentation.webp',
    products: [
      { name: 'Flow Meters & Analyzers', image: instr('instrumentation-equipment-suppliers-gcc.webp'), description: "Ensure precise flow measurement and analysis with Masar Arabia's high-accuracy Flow Meters and Analyzers, tailored for reliable and efficient industrial operations." },
      { name: 'Gas Detector', image: instr('industrial-gas-detector.webp'), description: 'Enhance workplace safety with advanced Gas Detectors from Masar Arabia, designed to provide accurate, real-time detection of hazardous gases.' },
      { name: 'Gauges', image: instr('industrial-measurement-gauges.webp'), description: "Monitor pressure, temperature, and other critical parameters with Masar Arabia's durable and precision-engineered gauges for consistent performance." },
      { name: 'Level Measurements', image: instr('level-measurement-instruments.webp'), description: 'Optimize processes with reliable Level Measurement tools, delivering accurate monitoring and control of fluid levels across various applications.' },
      { name: 'Pressure Measurement', image: instr('pressure-measurement-instruments.webp'), description: "Achieve superior accuracy and control with Masar Arabia's robust Pressure Measurement instruments, designed for diverse industrial needs." },
      { name: 'Temperature Monitoring', image: instr('temperature-monitoring-equipment.webp'), description: 'Maintain operational efficiency with advanced Temperature Monitoring systems, ensuring precise and consistent thermal regulation.' },
      { name: 'Positioners, Valves & IP Converters', image: instr('industrial-valve-positioners.webp'), description: "Maximize control and reliability with Masar Arabia's Positioners, Valves, and IP Converters, engineered for seamless industrial automation." },
    ],
  },
  {
    id: 'mechanical',
    slug: 'mechanical',
    name: 'Mechanical',
    headline: 'Unveiling Mechanical Mastery',
    summary:
      'Precision-engineered mechanical solutions including Ball Joints, Expansion Joints, Pumps, Valves, and Actuators, designed for seamless operations, durability, and enhanced performance across diverse industrial applications.',
    intro: [
      "Masar Arabia sets the stage for mechanical excellence with its range of precision-engineered solutions. From versatile Ball Joints and adaptable Expansion Joints to efficient Pumps, Valves, and Actuators, our offerings cater to diverse industrial needs. With a steadfast commitment to quality, our products ensure seamless operations, durability, and optimal performance. Whether it's enhancing fluid transfer, regulating flow, or enabling smooth movement, Masar Arabia's mechanical solutions redefine industry standards, making us your trusted partner in elevating mechanical operations to new heights.",
    ],
    image: '/images/masar/mechanical.webp',
    products: [
      { name: 'Expansion Joints', image: mech('expansion-joints-mechanical-equipment-saudi.webp'), description: "Absorb thermal expansion and reduce mechanical stress with Masar Arabia's adaptable Expansion Joints for reliable industrial applications." },
      { name: 'Valves & Actuators', image: mech('valves-and-actuators-mechanical-equipment-saudi.webp'), description: "Achieve precise flow control and automation with Masar Arabia's robust Valves and Actuators, engineered for peak industrial performance." },
    ],
  },
  {
    id: 'safety',
    slug: 'safety-equipment',
    name: 'Safety Equipments',
    headline: 'Elevating Workplace Safety',
    summary:
      'Comprehensive safety solutions including Chemical Coveralls, Fall Protection, Fire Retardant Gear, Lifting Equipment, and Personal Protection, rigorously tested to ensure reliability and workplace safety across various industries.',
    intro: [
      "Masar Arabia stands as your steadfast partner, delivering top-tier Safety Equipment suppliers in Saudi Arabia. Our comprehensive offerings encompass Chemical Coveralls, Fall Protection Equipment, Fire & Safety Gear, Fire Retardant Coveralls, Vests & Arc Flash Suits, Lifting Equipment, and Personal Protection Gear. Discover a wide array of safety solutions tailored to your industry needs. From shielding against hazardous substances to ensuring workplace safety and enhancing preparedness, our range undergoes stringent testing, exceeding industry standards for reliability. Masar Arabia goes beyond supply, fostering secure work environments. Partner with us to minimize risks, innovate safety measures, and elevate workplace safety standards. Your workforce's safety is our top priority.",
    ],
    image: '/images/masar/safety.webp',
    products: [
      { name: 'Protective Clothing / Protective Coveralls', image: safe('protective-clothing/protective-clothing.webp'), description: 'Disposable protective coveralls for dust, liquid splash, chemical, biohazard and flame-retardant use, with hoods, sleeve covers, boot covers and aprons.' },
      { name: 'Chemical Cover All', image: safe('chemical-protective-coverall.webp'), description: "Protect your workforce from hazardous substances with Masar Arabia's durable and reliable Chemical Coveralls, designed for maximum safety and comfort." },
      { name: 'Fall Protection Equipments', image: safe('fall-protection-equipment.webp'), description: "Ensure worker safety at heights with Masar Arabia's advanced Fall Protection Equipment, offering dependable support and enhanced security." },
      { name: 'Fire and Safety Equipment', image: safe('fire-and-safety-equipment.webp'), description: "Be prepared for emergencies with Masar Arabia's Fire and Safety Equipment, meeting the highest industry standards for reliability and effectiveness." },
      { name: 'Lifting Equipments', image: safe('industrial-lifting-equipment.webp'), description: "Handle heavy loads securely with Masar Arabia's robust Lifting Equipment, designed for safety and operational efficiency." },
      { name: 'Spill Pad Oil / Chemical & Universal', image: safe('oil-and-chemical-spill-pads-suppliers-ksa.webp'), description: "Control spills efficiently with Masar Arabia's Spill Pads, designed to absorb oil, chemicals, and universal liquids for a safer workplace." },
      { name: 'Spill Pillow & Sock Oil / Chemical & Universal', image: safe('oil-chemical-spill-pillow-sock.webp'), description: "Contain leaks quickly using Masar Arabia's Spill Pillows and Socks, providing reliable absorption and spill containment solutions." },
      { name: 'Spill Pallet 2 Drum & 4 Drum', image: safe('spill-pallet-drum-containment.webp'), description: "Store hazardous drums securely with Masar Arabia's Spill Pallets, engineered to prevent leaks and maintain environmental safety." },
      { name: 'Orange Plastic Mesh / Safety Fence Barrier', image: safe('plastic-safety-fence-barrier.webp'), description: "Improve site safety with Masar Arabia's Safety Fence Barriers, offering high visibility and durable protection for restricted areas." },
      { name: 'Sign Board Stickers', image: safe('industrial-safety-signs-stickers.webp'), description: "Enhance workplace communication using Masar Arabia's Sign Board Stickers, ensuring clear safety instructions and hazard awareness." },
      { name: 'Safety Cone 75 cm & 1 Mtr', image: safe('safety-cone-safety-equipment-suppliers-saudi.webp'), description: "Manage traffic and hazardous zones effectively with Masar Arabia's Safety Cones, designed for high visibility and durability." },
      { name: 'Warning Post', image: safe('safety-warning-post.webp'), description: "Mark restricted or hazardous areas clearly with Masar Arabia's Warning Posts, ensuring improved workplace safety management." },
      { name: 'Warning Tape Blue & White / Red & White / Black & Yellow', image: safe('safety-warning-tape-ksa.webp'), description: "Secure danger zones with Masar Arabia's Warning Tapes, providing clear visual alerts for safety and hazard prevention." },
      { name: 'Breathing Apparatus (SCBA) Honeywell', image: safe('breathing-apparatus-scba-ksa.webp'), description: "Ensure respiratory protection in hazardous environments with Masar Arabia's SCBA systems, delivering reliable air supply and safety performance." },
      { name: 'Welding Apron', image: safe('welding-apron-safety-equipment-ksa.webp'), description: "Protect against sparks and heat exposure with Masar Arabia's Welding Aprons, offering comfort and reliable industrial protection." },
      { name: 'Auto Welding Helmet', image: safe('auto-darkening-welding-helmet.webp'), description: "Enhance welding safety with Masar Arabia's Auto Welding Helmets, providing automatic shade adjustment and superior eye protection." },
      { name: 'Danger Card', image: safe('danger-tag-safety-card.webp'), description: "Promote safety awareness using Masar Arabia's Danger Cards, clearly identifying risks and ensuring compliance with safety standards." },
      { name: 'Safety Padlock 38mm', image: safe('safety-padlock-38mm.webp'), description: "Secure equipment and isolation points with Masar Arabia's Safety Padlocks, ensuring effective lockout and tagout procedures." },
      { name: 'Safety Padlock 76mm', image: safe('safety-padlock-76mm.webp'), description: "Provide enhanced lockout security with Masar Arabia's Heavy-Duty Safety Padlocks, designed for industrial safety applications." },
      { name: 'Rescue Stretcher', image: safe('rescue-stretcher-fire-and-safety-equipment.webp'), description: "Enable safe emergency evacuation with Masar Arabia's Rescue Stretchers, engineered for durability and patient safety." },
      { name: 'Green / Orange Coated Gloves', image: safe('industrial-coated-safety-gloves-suppliers-ksa.webp'), description: "Improve grip and hand protection using Masar Arabia's Coated Gloves, ideal for handling tasks in demanding environments." },
      { name: 'Single / Double Side Dotted Gloves', image: safe('dotted-safety-gloves-ksa.webp'), description: "Enhance handling precision with Masar Arabia's Dotted Gloves, providing excellent grip and user comfort." },
      { name: 'Disposable Coverall', image: safe('disposable-coverall-ksa.webp'), description: "Maintain hygiene and protection with Masar Arabia's Disposable Coveralls, designed for lightweight full-body safety." },
      { name: 'Cartridge', image: safe('respirator-cartridge-6003.webp'), description: "Ensure effective respiratory filtration with Masar Arabia's Filter Cartridges, offering protection against harmful vapors and particles." },
      { name: 'Full Face Respirator', image: safe('full-face-respirator-ksa.webp'), description: "Achieve complete respiratory and eye protection with Masar Arabia's Full Face Respirators, suitable for hazardous environments." },
      { name: 'Half Face Respirator', image: safe('half-face-respirator-ksa.webp'), description: "Provide dependable breathing protection with Masar Arabia's Half Face Respirators, combining comfort with safety performance." },
      { name: 'Corded Ear Plugs', image: safe('corded-ear-plugs-hearing-protection.webp'), description: "Reduce workplace noise exposure with Masar Arabia's Corded Ear Plugs, ensuring reliable hearing protection and comfort." },
      { name: 'Earmuff – EML Taiwan', image: safe('safety-earmuff-hearing-protection.webp'), description: "Protect hearing in high-noise environments using Masar Arabia's Earmuffs, designed for durability and superior noise reduction." },
      { name: 'Eye / Face Wash Station', image: safe('eye-face-wash-station-top-fire-and-safety-equipment.webp'), description: "Ensure immediate emergency response with Masar Arabia's Eye and Face Wash Stations, providing rapid decontamination support." },
      { name: 'Eye / Face Wash Shower', image: safe('emergency-eye-face-wash-shower.webp'), description: "Deliver full emergency cleansing with Masar Arabia's Eye and Face Wash Showers, designed for industrial safety compliance." },
      { name: 'Helmet with Pinlock Suspension VHV', image: safe('industrial-safety-helmet-suppliers-ksa.webp'), description: "Protect workers from impact hazards with Masar Arabia's Safety Helmets featuring Pinlock Suspension for secure comfort." },
      { name: 'Helmet with Ratchet Suspension', image: safe('industrial-safety-helmet-ratchet.webp'), description: "Enhance head protection with Masar Arabia's Ratchet Suspension Helmets, offering adjustable fit and reliable safety." },
      { name: 'Safety Vest with 4 Pocket & Zip', image: safe('high-visibility-safety-vest-suppliers-in-ksa.webp'), description: "Improve visibility and functionality with Masar Arabia's Multi-Pocket Safety Vests, designed for comfort and practicality." },
      { name: 'Safety Vest 120 GSM', image: safe('high-visibility-safety-vest-120-gsm.webp'), description: "Ensure worker visibility with Masar Arabia's Lightweight Safety Vests, providing comfort for extended use." },
      { name: 'Safety Goggles', image: safe('safety-goggles-ksa.webp'), description: "Protect eyes from dust and debris using Masar Arabia's Safety Goggles, engineered for clarity and comfort." },
      { name: 'Goggles', image: safe('safety-goggles-eye-protection.webp'), description: "Experience advanced eye protection with Masar Arabia's Virtua Safety Goggles, offering lightweight design and impact resistance." },
      { name: 'Safety Shoes', image: safe('industrial-safety-shoes-suppliers-ksa.webp'), description: "Step into reliable protection with Masar Arabia's Vaultex Safety Shoes, combining durability, comfort, and workplace safety." },
      { name: 'Aluminium Fire Suit', image: safe('aluminium-fire-suit-fire-safety-gear.webp'), description: "Defend against extreme heat exposure with Masar Arabia's Aluminium Fire Suits, designed for high-temperature industrial environments." },
      { name: 'Rain Coat', image: safe('industrial-safety-raincoat.webp'), description: "Stay protected during wet conditions with Masar Arabia's Rain Coats, ensuring comfort and weather resistance at work sites." },
      { name: 'Fire Retardant Coverall', image: safe('fire-retardant-coverall.webp'), description: "Provide flame-resistant protection with Masar Arabia's Fire Retardant Coveralls, safeguarding workers from heat and sparks." },
      { name: 'Twill-Cotton (Pant & Shirt)', image: safe('twill-cotton-work-uniform.webp'), description: "Ensure everyday industrial comfort with Masar Arabia's Twill-Cotton Workwear, combining durability with professional appearance." },
      { name: 'Portable Ventilation Exhaust Fan Ducted', image: safe('ventilation-exhaust-fan.webp'), description: "Maintain safe airflow in confined spaces with Masar Arabia's Portable Ducted Exhaust Fan for efficient ventilation and improved safety." },
      { name: 'Spill Kit 20/30/60 Gallon', image: safe('oil-chemical-spill-kit.webp'), description: 'Manage workplace spills quickly, ensuring efficient containment, absorption, and safe cleanup of oil, chemical, and universal liquids.' },
      { name: 'Fire Blanket Roll', image: safe('industrial-fire-blanket.webp'), description: 'Control small fires quickly, providing reliable flame suppression and essential emergency safety protection.' },
      { name: 'Pure Cotton Rag', image: safe('industrial-cotton-cleaning-rags.webp'), description: 'Provide efficient cleaning and wiping performance, offering high absorbency and durability for industrial maintenance and housekeeping tasks.' },
    ],
  },
];

/**
 * Product Range — the 16 lines on the client's showroom display board, in the same 4×4 order.
 * `image` is the product photo shown in the grid (none yet for lines the board has no picture of).
 */
export type RangeGroup = 'piping' | 'drainage' | 'valves' | 'accessories' | 'instrumentation' | 'chemicals' | 'ventilation';

export interface RangeProduct {
  id: string;
  name: string;
  group: RangeGroup;
  image?: string;
  /** CSS object-position for the round photo on the board (default: centre) */
  focus?: string;
  /** the individual products in this line (chemical categories) */
  items?: string[];
  /** short text for the line's page (instrumentation lines) */
  description?: string;
  /** a related page linked from the line's page */
  more?: { label: string; href: string };
  /** opens this existing product page instead of a /product-range page */
  href?: string;
}

const rangeId = (name: string) =>
  name.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The Instrumentation products as Product Range lines (same names, photos and text as the Instrumentation page). */
const INSTRUMENT_RANGE: RangeProduct[] = (CATEGORIES.find((c) => c.id === 'instrumentation')?.products ?? []).map((p) => ({
  id: rangeId(p.name),
  name: p.name,
  group: 'instrumentation',
  image: p.image,
  description: p.description,
  more: { label: 'Instrument catalogue', href: '/products/instrumentation-equipment-suppliers-gcc#instrument-catalogue' },
}));

/** where the subject sits in a chemical photo, for the round crop on the board */
const CHEMICAL_FOCUS: Record<string, string> = {
  Plasticizers: '0% 50%',
  Ketones: '55% 50%',
};

/** The chemical categories from the client's mock-up, as Product Range lines (same names, photos and lists as the Chemical page). */
const CHEMICAL_RANGE: RangeProduct[] = (CATEGORIES.find((c) => c.id === 'chemical')?.products ?? []).map((p) => ({
  id: rangeId(p.name),
  name: p.name,
  group: 'chemicals',
  image: p.image,
  focus: CHEMICAL_FOCUS[p.name],
  items: p.items,
}));

export const PRODUCT_RANGE: RangeProduct[] = [
  { id: 'couplings', image: '/images/products/range/couplings.webp', name: 'Mechanical Coupling & Flange Adaptors', group: 'accessories' },
  { id: 'pressure', image: '/images/products/range/pressure.webp', name: 'Pressure Reducing & Vacuum Breakers', group: 'valves' },
  { id: 'drains', image: '/images/products/range/drains.webp', name: 'Drains', group: 'drainage' },
  { id: 'copper', image: '/images/products/range/copper.webp', name: 'Copper Pipes & Fittings', group: 'piping' },
  { id: 'metal-valves', image: '/images/products/range/metal-valves.webp', name: 'Metal Valves', group: 'valves' },
  { id: 'fire-fighting', image: '/images/products/range/fire-fighting.webp', name: 'Fire Fighting Valves', group: 'valves' },
  ...INSTRUMENT_RANGE,
  ...CHEMICAL_RANGE,
  // recently added fan lines: they open the Cooling Solutions product page
  {
    id: 'portable-ventilation-fans',
    image: '/images/masar/products/safety-equipment/ventilation-exhaust-fan.webp',
    name: 'Portable Ventilation / Exhaust Fans',
    group: 'ventilation',
    href: '/products/cooling-solutions/portable-ventilation-exhaust-fans',
  },
  {
    id: 'axial-fans',
    image: '/images/masar/products/cooling-and-frp/axial-fans/industrial-cooling-saudi.webp',
    name: 'Industrial Axial Fans',
    group: 'ventilation',
    href: '/products/cooling-solutions/portable-ventilation-exhaust-fans#range',
  },
];

export const INDUSTRIES = [
  'Industrial', 'Power', 'Water & Desalination', 'Oil & Gas', 'Cement', 'Fertilizers',
  'Sugar', 'Chemicals', 'Steel Mills', 'Mining', 'Pharmaceutical', 'Food',
];

export const WHY_CHOOSE = {
  heading: 'Why Choose Masar Arabia!',
  intro: "Masar Arabia is your trusted partner for a wide range of industrial solutions. Here's why you should choose us:",
  closing: 'Choose Masar Arabia for reliable, innovative, and sustainable solutions that drive your business success.',
  items: [
    { title: 'Comprehensive Products', text: 'We offer a wide range of products to meet your diverse needs.' },
    { title: 'Uncompromising Quality', text: 'We source our products from top brands to ensure the highest quality standards.' },
    { title: 'Tailored Solutions', text: 'Our experts work closely with you to create customized solutions.' },
    { title: 'Reliability and Efficiency', text: 'Count on us for timely delivery and efficient operations.' },
    { title: 'Expert Support', text: 'Our team provides expert guidance and support throughout your project.' },
    { title: 'Competitive Pricing', text: 'We offer competitive pricing without compromising on quality.' },
    { title: 'Strong Industry Relationships', text: 'Our network allows us to source the best products and services.' },
    { title: 'Customer Satisfaction', text: 'We are committed to providing exceptional customer service.' },
    { title: 'Fast Delivery', text: 'We prioritize timely delivery to minimize disruptions.' },
    { title: 'Sustainable Solutions', text: 'We offer sustainable solutions for a greener future.' },
  ],
};

export const CLIENTS = [
  { name: 'NEOM', logo: '/images/masar/clients/neom-logo-masar-arabia-client.webp' },
  { name: "Ma'aden", logo: '/images/masar/clients/maaden-logo-masar-arabia-client.png' },
  { name: 'SABIC', logo: '/images/masar/clients/sabic-logo-masar-arabia-client.png' },
  { name: 'ACWA Power', logo: '/images/masar/clients/acwa-power-logo-masar-arabia-client.png' },
  { name: 'Marafiq', logo: '/images/masar/clients/marafiq-logo-masar-arabia-client.png' },
  { name: 'National Water Company', logo: '/images/masar/clients/national-water-company-logo-masar-arabia-client.png' },
  { name: 'NOMAC', logo: '/images/masar/clients/nomac-logo-masar-arabia-client.png' },
  { name: 'Water Transmission and Technologies Co.', logo: '/images/masar/clients/water-transmission-technologies-logo-masar-arabia-client.png' },
  { name: 'Saudi Binladin Group', logo: '/images/masar/clients/saudi-binladin-group-logo-masar-arabia-client.png' },
  { name: 'Al Bawani', logo: '/images/masar/clients/al-bawani-logo-masar-arabia-client.jpg' },
  { name: 'Almabani', logo: '/images/masar/clients/almabani-logo-masar-arabia-client.jpg' },
  { name: 'Client', logo: '/images/masar/clients/masar-arabia-client-logo-04.png' },
  { name: 'Client', logo: '/images/masar/clients/masar-arabia-client-logo-05.png' },
];

export const CTA = {
  heading: 'Safe, Reliable & Prompt Service Saving You Time and Money',
  text: 'At Masar Arabia, we take pride in offering top-quality products tailored to industrial needs. Backed by deep expertise and industry knowledge, we ensure that every solution we provide meets the highest standards.',
  achievementsHeading: 'Our Achievements',
  achievements: ['Trusted by Leading Industries', 'Superior Quality Products', 'Prompt Delivery', 'Competitive Pricing'],
};
