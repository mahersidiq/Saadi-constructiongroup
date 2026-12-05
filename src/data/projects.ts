export interface ProjectImage {
  src: string;
  alt: string;
  type: 'exterior' | 'aerial' | 'interior' | 'bath' | 'pool';
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  style: string;
  location: string;
  sqft: string;
  coverImage: string;
  coverAlt: string;
  images: ProjectImage[];
  tags: string[];
  summary: string;
  materials: string;
  timeline: string;
  siteNotes: string;
}

// IMPORTANT: every entry below is a DESIGN CONCEPT (architectural rendering),
// not a home Saadi Construction Group has built. Keep wording conditional.
export const PROJECTS_ARE_CONCEPTS = true;

const commonTags = ['New Construction', 'Design-Build'];

export const projects: Project[] = [
  {
    id: 1,
    slug: 'modern-contemporary-houston',
    title: 'The Woodlands Contemporary Pavilion',
    style: 'Contemporary',
    location: 'Concept for The Woodlands, TX',
    sqft: '4,200 sq ft',
    coverImage: '/images/p1-exterior-front.png',
    coverAlt: 'Modern contemporary custom home exterior with warm wood accents and limestone at dusk in The Woodlands',
    images: [
      { src: '/images/p1-exterior-front.png', alt: 'Contemporary custom home front elevation with warm wood and smooth limestone detailing in The Woodlands TX', type: 'exterior' },
      { src: '/images/p1-exterior-aerial.png', alt: 'Aerial view of contemporary custom home and preserved forest canopy in The Woodlands', type: 'aerial' },
      { src: '/images/p1-interior-living.png', alt: 'Expansive open living, dining, and kitchen interior with seamless outdoor glass connection', type: 'interior' },
      { src: '/images/p1-interior-bath.png', alt: 'Contemporary primary bathroom with double vanity, honed stone, and frameless glass shower', type: 'bath' },
    ],
    tags: ['Contemporary', ...commonTags],
    summary: 'A design concept for a 4,200-square-foot single-story contemporary home on a wooded interior lot in The Woodlands. The brief: an open pavilion plan that connects the main living spaces to the preserved oak-pine canopy, deep roof overhangs for Texas sun, and a natural material palette. On a real lot, Saadi Construction Group would deliver this under one design-build contract — architectural plans, structural and MEP engineering, Development Standards Committee (DSC) submittal, Montgomery County permitting, and construction.',
    materials: 'Smooth Texas limestone and vertical tongue-and-groove cedar cladding, standing-seam metal roof, thermally broken aluminum-clad wood windows, oversized steel-and-glass pivot entry door, rift-sawn white oak flooring, honed quartzite kitchen surfaces, full-height limestone hearth, integrated panel-ready refrigeration.',
    timeline: 'Planning estimate for a home like this: roughly 4–6 months of preconstruction (schematics, geotech borings, DSC tree-preservation review, permitting) and 10–13 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations on a wooded Woodlands lot: a DSC-approved tree-preservation plan with protective fencing, a project-specific geotech report to size the post-tensioned slab, and drainage routed to the community system. Floodplain status is confirmed from FEMA data before design.',
  },
  {
    id: 2,
    slug: 'luxury-estate-with-pool',
    title: 'Sugar Land Waterfront Estate',
    style: 'Classical Transitional',
    location: 'Concept for Sugar Land, TX',
    sqft: '6,400 sq ft',
    coverImage: '/images/p2-exterior-front.png',
    coverAlt: 'Luxury custom waterfront estate front elevation at dusk in Sugar Land TX',
    images: [
      { src: '/images/p2-exterior-front.png', alt: 'Classical transitional estate front elevation with limestone portico and landscape lighting in Sugar Land TX', type: 'exterior' },
      { src: '/images/p2-exterior-aerial.png', alt: 'Elevated aerial view of waterfront estate, infinity pool terrace, and outdoor pavilion in Sugar Land', type: 'aerial' },
      { src: '/images/p2-interior-living.png', alt: 'Grand double-height living room opening onto the negative-edge pool terrace', type: 'interior' },
      { src: '/images/p2-interior-bath.png', alt: 'Marble primary retreat with freestanding soaking tub and custom rift-oak vanity', type: 'bath' },
    ],
    tags: ['Luxury Estate', 'Pool', 'New Construction'],
    summary: 'A design concept for a 6,400-square-foot waterfront estate on a half-acre lakefront lot in Sugar Land. The program: an owner suite with dual dressing rooms, wine room, four en-suite bedrooms, home theater, and a covered loggia with outdoor kitchen overlooking a negative-edge pool. On a real lot, Saadi Construction Group would coordinate architectural design, bulkhead and shoreline engineering, MUD utility connections, and City of Sugar Land permitting under one contract.',
    materials: 'Cream Texas limestone with carved cast-stone window architraves, slate-look composite tile roof, solid mahogany entry double doors with hand-forged bronze hardware, wide-plank French white oak floors, book-matched Calacatta marble in primary bath, leathered quartzite countertops, negative-edge gunite pool with coping.',
    timeline: 'Planning estimate for a home like this: roughly 5–7 months of preconstruction (schematic design, ARC review, bulkhead structural sign-off, permits) and 13–16 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations on a lakefront Sugar Land lot: civil engineering for bulkhead tie-in, community ARC masonry requirements, and expansive Beaumont clay that calls for a geotech-driven post-tensioned slab with deep grade beams.',
  },
  {
    id: 3,
    slug: 'french-chateau-estate',
    title: 'Katy Country Château',
    style: 'French Provincial',
    location: 'Concept for Katy, TX',
    sqft: '7,500 sq ft',
    coverImage: '/images/p3-exterior-front.png',
    coverAlt: 'French provincial country château exterior with arched stone entry in Katy TX',
    images: [
      { src: '/images/p3-exterior-front.png', alt: 'French provincial château exterior with arched entry portico and hand-carved stone in Katy TX', type: 'exterior' },
      { src: '/images/p3-exterior-aerial.png', alt: 'Aerial overview of one-acre Katy estate with slate mansard rooflines and motor court', type: 'aerial' },
      { src: '/images/p3-interior-living.png', alt: 'Grand open living salon with custom plaster walls, beamed ceilings, and limestone fireplace', type: 'interior' },
      { src: '/images/p3-interior-bath.png', alt: 'Calacatta marble bathroom with freestanding soaking tub and custom millwork in Katy home', type: 'bath' },
    ],
    tags: ['French Country', 'Luxury Estate', 'Design-Build'],
    summary: 'A design concept for a 7,500-square-foot French country residence on a one-acre estate lot in the Katy area. The architecture pairs classic European symmetry — mansard proportions, copper dormer details, cast-stone accents — with open modern interiors: five bedroom suites, library, butler pantry, upper-level gallery, porte-cochère, and a four-car motor court. On a real lot, Saadi Construction Group would manage it from civil grading through handover under one design-build contract.',
    materials: 'Full-bed Austin chalk limestone with hand-dressed quoins, slate composite mansard roof with soldered copper valleys, true divided-light clad windows, antique French terra-cotta tile accents, hand-troweled Venetian plaster, inset painted cabinetry, professional Sub-Zero / Wolf appliance suite.',
    timeline: 'Planning estimate for a home like this: roughly 6–8 months of preconstruction (design documents, ARC review, specialty stone and slate procurement) and 15–18 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations on a one-acre Katy-area parcel: on-site detention and drainage swales tied to county drainage, and high-plasticity clay that may require drilled piers in addition to the post-tensioned slab, per the geotech report.',
  },
  {
    id: 4,
    slug: 'modern-farmhouse',
    title: 'Bridgeland Modern Farmhouse',
    style: 'Modern Farmhouse',
    location: 'Concept for Cypress, TX',
    sqft: '4,100 sq ft',
    coverImage: '/images/p4-exterior-front.png',
    coverAlt: 'Modern farmhouse custom home exterior with board-and-batten and metal roof in Cypress TX',
    images: [
      { src: '/images/p4-exterior-front.png', alt: 'Modern farmhouse exterior with crisp white board-and-batten and dark bronze metal accents in Cypress TX', type: 'exterior' },
      { src: '/images/p4-exterior-aerial.png', alt: 'Aerial view of modern farmhouse property and neighborhood lake in Bridgeland Cypress', type: 'aerial' },
      { src: '/images/p4-interior-living.png', alt: 'Vaulted great room with exposed Douglas fir trusses, white oak floors, and large steel windows', type: 'interior' },
      { src: '/images/p4-interior-bath.png', alt: 'Farmhouse primary bathroom with black iron fixtures, soaking tub, and subway tile shower', type: 'bath' },
    ],
    tags: ['Farmhouse', ...commonTags],
    summary: 'A design concept for a 4,100-square-foot modern farmhouse in a Cypress master-planned community. Gable architecture with open-concept volume: a vaulted great room with exposed timber trusses, chef kitchen with hidden scullery, ground-floor primary suite, and a 600-square-foot screened outdoor living pavilion with fireplace.',
    materials: 'James Hardie artisan board-and-batten siding with standing-seam black metal roof accents, low-E black aluminum storefront glass, rough-sawn Douglas fir trusses, wide-plank wire-brushed white oak, honed quartz counters, apron-front fireclay sinks.',
    timeline: 'Planning estimate for a home like this: roughly 3–5 months of preconstruction (ARC submittal, grading plan, Harris County review) and 9–12 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations in a Cypress master plan: ARC rules on roofing and exterior colors, and Harris County flood-control review of finished-floor elevation relative to base flood elevation.',
  },
  {
    id: 5,
    slug: 'transitional-luxury',
    title: 'Shadow Creek Transitional Residence',
    style: 'Transitional',
    location: 'Concept for Pearland, TX',
    sqft: '5,400 sq ft',
    coverImage: '/images/p5-exterior-front.png',
    coverAlt: 'Transitional luxury custom home exterior with balanced stone and painted brick in Pearland TX',
    images: [
      { src: '/images/p5-exterior-front.png', alt: 'Transitional luxury home exterior at dusk with architectural lighting in Shadow Creek Ranch Pearland', type: 'exterior' },
      { src: '/images/p5-exterior-aerial.png', alt: 'Aerial perspective of transitional custom home and landscaped grounds in Pearland TX', type: 'aerial' },
      { src: '/images/p5-interior-living.png', alt: 'Open concept living pavilion with full-height stone fireplace and seamless kitchen connection', type: 'interior' },
      { src: '/images/p5-interior-bath.png', alt: 'Transitional master bath with freestanding tub, marble mosaic floor, and frameless glass enclosure', type: 'bath' },
    ],
    tags: ['Transitional', ...commonTags],
    summary: 'A design concept for a 5,400-square-foot transitional home in Pearland that balances formal proportions with an open interior: a ground-floor primary wing with private loggia, study, open chef kitchen with catering kitchen, media lounge, and a 3-car garage with EV charging.',
    materials: 'Split-face Texas limestone and slurry-washed brick, copper roof accents, custom 10-foot iron-and-glass double doors, European wide-plank white oak flooring, honed Taj Mahal quartzite countertops, custom inset painted cabinetry.',
    timeline: 'Planning estimate for a home like this: roughly 4–6 months of preconstruction (drainage and detention calculations, ARC review, City of Pearland permits) and 11–14 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations in Pearland: expansive clay with a relatively high water table in some sections, which can call for soil stabilization and a stiffened slab with a continuous vapor barrier — confirmed by the geotech report.',
  },
  {
    id: 6,
    slug: 'traditional-brick-stone',
    title: 'Spring Wooded Estate',
    style: 'Traditional Texas Stone',
    location: 'Concept for Spring, TX',
    sqft: '4,800 sq ft',
    coverImage: '/images/p6-exterior-front.png',
    coverAlt: 'Traditional brick and stone custom home exterior at dusk in Spring TX',
    images: [
      { src: '/images/p6-exterior-front.png', alt: 'Traditional brick and stone estate with arched portico and dormer windows in Spring TX', type: 'exterior' },
      { src: '/images/p6-exterior-aerial.png', alt: 'Aerial view of custom home nestled among preserved mature pine forest in Spring Texas', type: 'aerial' },
      { src: '/images/p6-interior-living.png', alt: 'Warm traditional great room with custom built-in cabinetry and stone hearth', type: 'interior' },
      { src: '/images/p6-interior-bath.png', alt: 'Traditional primary bathroom with soaking tub, marble counters, and custom millwork in Spring TX', type: 'bath' },
    ],
    tags: ['Traditional', ...commonTags],
    summary: 'A design concept for a 4,800-square-foot estate home on a wooded lot in Spring, in a Texas vernacular: stacked gables, limestone, tumbled brick, and copper accent canopies. Four bedrooms, a library with coffered ceiling, game room, and covered veranda.',
    materials: 'Tumbled brick with chopped Texas limestone accents, architectural shingles with standing seam copper details, solid mahogany exterior millwork, quarter-sawn white oak floors, leathered granite and soapstone surfaces.',
    timeline: 'Planning estimate for a home like this: roughly 4–6 months of preconstruction (tree-preservation review, MUD utility coordination, permits) and 10–13 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations on a wooded Spring lot: a tree-preservation plan where the community requires one, mixed clay-sand soils confirmed by geotech borings, and slab design that accounts for tree-root moisture drawdown.',
  },
  {
    id: 7,
    slug: 'modern-white-brick',
    title: 'Coastal Prairie Modern Residence',
    style: 'Modern Brick & Glass',
    location: 'Concept for League City, TX',
    sqft: '3,600 sq ft',
    coverImage: '/images/p7-exterior-front.png',
    coverAlt: 'Modern white brick custom home exterior in League City TX',
    images: [
      { src: '/images/p7-exterior-front.png', alt: 'Clean-lined modern white brick home exterior with black steel windows in League City TX', type: 'exterior' },
      { src: '/images/p7-exterior-aerial.png', alt: 'Aerial overview of modern home in League City showing low-pitch gable and landscaped courtyard', type: 'aerial' },
      { src: '/images/p7-interior-living.png', alt: 'Sun-drenched open living room with polished concrete and oak finishes', type: 'interior' },
      { src: '/images/p7-interior-bath.png', alt: 'Minimalist primary bathroom with freestanding tub and black matte fixtures in League City home', type: 'bath' },
    ],
    tags: ['Modern', ...commonTags],
    summary: 'A design concept for a 3,600-square-foot single-story modern home in League City: painted white masonry volumes, dark bronze glazing, and clean gable lines. Because League City is inside the Texas Department of Insurance (TDI) windstorm area, a home like this needs windstorm-engineered framing, impact-rated openings, and roof attachments with WPI-8 certification.',
    materials: 'Painted white brick with dark bronze metal reveals, standing-seam metal roof, high-impact TDI certified aluminum windows, wide-plank engineered oak, honed dolomite kitchen surfaces.',
    timeline: 'Planning estimate for a home like this: roughly 3–5 months of preconstruction (TDI windstorm engineering, soils report, City of League City permit) and 8–11 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations in League City: TDI windstorm design requirements, coastal-prairie clay, and hold-down anchors tied into the foundation grade beams.',
  },
  {
    id: 8,
    slug: 'ultra-modern-with-pool',
    title: 'Memorial Modernist Pavilion & Pool',
    style: 'Modern Architectural Luxury',
    location: 'Concept for Memorial (Houston), TX',
    sqft: '6,800 sq ft',
    coverImage: '/images/p8-exterior-front.png',
    coverAlt: 'Ultra-modern luxury custom home front exterior with limestone and glass at dusk in Memorial Houston TX',
    images: [
      { src: '/images/p8-exterior-front.png', alt: 'Ultra-modern Memorial residence front facade with floor-to-ceiling glass and Texas cream limestone', type: 'exterior' },
      { src: '/images/p8-exterior-aerial.png', alt: 'Aerial view of Memorial modern estate showing private courtyard and reflection pool', type: 'aerial' },
      { src: '/images/p8-interior-living.png', alt: 'Double-height modern living pavilion opening directly to pool terrace and live oaks in Memorial', type: 'interior' },
      { src: '/images/p8-interior-bath.png', alt: 'Spa-inspired primary bathroom with freestanding tub, bookmatched marble, and private garden view', type: 'bath' },
      { src: '/images/p8-exterior-pool.png', alt: 'Negative-edge swimming pool, covered outdoor kitchen, and illuminated modern rear elevation', type: 'pool' },
    ],
    tags: ['Modern', 'Luxury Estate', 'Pool', 'Design-Build'],
    summary: 'A design concept for a 6,800-square-foot modernist home on a Memorial-area teardown lot: floor-to-ceiling glass, deep cantilevered roof planes, and a central gallery opening to a reflecting and swimming pool. Five bedroom suites, glass study, wine room, fitness studio, and outdoor kitchen. On a real lot, Saadi Construction Group would handle demolition, Chapter 19 floodplain and drainage engineering, City of Houston permitting, and construction under one contract.',
    materials: 'Smooth Texas cream limestone, vertical clear western red cedar soffits, low-slope TPO roofing, oversized minimal-frame structural glass systems, large-format limestone and white oak floors, book-matched dolomite marble, Sub-Zero / Wolf refrigeration and cooking suite, pebble-sheen negative-edge pool with coping.',
    timeline: 'Planning estimate for a home like this: roughly 6–8 months of preconstruction (demolition, tree-protection permit, Chapter 19 drainage plan, building permit) and 14–17 months on site. Actual timelines depend on the lot, design, approvals, and selections.',
    siteNotes: 'Typical considerations on a Memorial teardown lot: active Beaumont clay that often calls for deep grade beams and void boxes, and a tree-protection plan for mature live oaks during demolition and construction.',
  },
];
