(function () {
  const assetBase = document.body.dataset.assetBase || "../../";
  const styleFolder = (discipline, slug) => {
    const folders = {
      "modern-architecture": "modern",
      "contemporary-architecture": "contemporary",
      "minimalist-architecture": "minimalist",
      "japanese-architecture": "japanese",
      "traditional-indian-architecture": "traditional-indian",
      "mediterranean-architecture": "mediterranean",
      "tropical-architecture": "tropical",
      "classical-architecture": "classical",
      "neoclassical-architecture": "neoclassical",
      "industrial-architecture": "industrial",
      "modern-interior": "modern",
      "contemporary-interior": "contemporary",
      "minimalist-interior": "minimalist",
      "japandi-interior": "japandi",
      "scandinavian-interior": "scandinavian",
      "industrial-interior": "industrial",
      "traditional-indian-interior": "traditional-indian",
      "mediterranean-interior": "mediterranean",
      "mid-century-modern-interior": "mid-century-modern",
      "luxury-contemporary-interior": "luxury-contemporary",
      "japanese-zen-garden": "japanese-zen",
      "contemporary-minimalist-landscape": "contemporary-minimalist",
      "traditional-indian-garden": "traditional-indian",
      "courtyard-landscape": "courtyard",
      "resort-style-landscape": "resort",
      "tropical-landscape": "tropical",
      "mediterranean-landscape": "mediterranean",
      "formal-landscape": "formal",
      "naturalistic-landscape": "naturalistic",
      "sustainable-landscape": "sustainable"
    };
    const folder = folders[slug] || slug.replace(`${discipline}-`, "");
    return `${assetBase}assets/images/design-styles/${discipline}/${folder}/`;
  };
  const missingImage = `${assetBase}assets/images/design-styles/placeholder.svg`;

  const disciplines = {
    architecture: {
      name: "Architecture",
      singular: "Architecture",
      intro: "Explore the forms, histories and spatial ideas that shape architecture.",
      image: missingImage
    },
    interior: {
      name: "Interior Design",
      singular: "Interior",
      intro: "Explore atmospheres, materials and spatial choices that shape interiors.",
      image: missingImage
    },
    landscape: {
      name: "Landscape Architecture",
      singular: "Landscape",
      intro: "Explore planting, terrain, water and circulation across outdoor spaces.",
      image: missingImage
    }
  };

  const style = (discipline, slug, name, tagline, intro, origin, philosophy, distinctions, experience, characteristics, materials, applications, related) => ({
    discipline,
    slug,
    name,
    tagline,
    intro,
    origin,
    philosophy,
    distinctions,
    experience,
    characteristics,
    materials,
    applications,
    related,
    folder: styleFolder(discipline, slug)
  });

  const architectureCharacteristic = (massing, planning, facade, openings, roof, outdoors) => [
    ["Form and massing", massing],
    ["Spatial planning", planning],
    ["Facade composition", facade],
    ["Openings", openings],
    ["Roof and structure", roof],
    ["Indoor-outdoor relation", outdoors]
  ].map(([title, text]) => ({ title, text }));

  const interiorCharacteristic = (planning, furniture, lighting, materials, texture, colour) => [
    ["Space planning", planning],
    ["Furniture language", furniture],
    ["Lighting", lighting],
    ["Materials", materials],
    ["Texture", texture],
    ["Colour palette", colour]
  ].map(([title, text]) => ({ title, text }));

  const landscapeCharacteristic = (planting, hardscape, softscape, circulation, zoning, climate) => [
    ["Planting composition", planting],
    ["Hardscape", hardscape],
    ["Softscape", softscape],
    ["Circulation", circulation],
    ["Levels and zoning", zoning],
    ["Climate adaptability", climate]
  ].map(([title, text]) => ({ title, text }));

  const neutralMaterials = [
    ["Natural stone", "#9b9386"], ["Timber", "#9b7957"], ["Concrete", "#aaa79e"],
    ["Textured plaster", "#d8d2c4"], ["Earthy brick", "#a66f55"], ["Muted metal", "#77766f"]
  ];

  const styles = [
    style("architecture", "modern-architecture", "Modern Architecture", "Purposeful form, honest structure and unembellished space.", "Modern architecture treats function, proportion and structure as the basis of design rather than decoration.", "A twentieth-century movement rooted in early modernism and later International Modernism.", "Its philosophy values clarity, efficient planning, technology and the honest expression of materials.", "Clean geometric volumes, open plans, flat or low-pitched roofs and a restrained palette distinguish it from historical styles.", "The experience is calm and direct, with clear circulation, generous daylight and visual continuity.", architectureCharacteristic("Balanced, often horizontal volumes with crisp setbacks.", "Open, flexible plans organised around circulation and daily use.", "Minimal articulation, large planes and clearly expressed structure.", "Broad windows and controlled frames that connect views and shade.", "Flat or gently sloping roofs supported by reinforced or framed structures.", "Direct transitions between interior rooms and terraces or gardens."), neutralMaterials, ["Independent residences", "Villas", "Urban apartments", "Workplaces", "Cultural buildings"], ["contemporary-architecture", "minimalist-architecture", "industrial-architecture"], [0, 2, 6]),
    style("architecture", "contemporary-architecture", "Contemporary Architecture", "A responsive architecture shaped by current life and emerging materials.", "Contemporary architecture is defined by its present-time relevance rather than a fixed visual formula.", "It evolved from late twentieth-century responses to postmodernism and global environmental concerns.", "The style emphasises responsiveness to site, climate, technology and the changing needs of occupants.", "Its forms may combine smooth and textured surfaces, varied volumes and expressive material combinations.", "Spaces feel current and fluid, often balancing enclosure with expansive views and adaptable zones.", architectureCharacteristic("Dynamic but proportionate volumes formed around site and programme.", "Flexible spaces that can shift between private, social and shared uses.", "Selective contrast of planes, texture and colour without ornamental excess.", "Large openings, skylights or brise-soleil adapted to orientation.", "Mixed structural systems, varied roof profiles and visible environmental strategies.", "Terraces, courtyards and landscape zones embedded into the plan."), neutralMaterials, ["Independent residences", "Apartments", "Commercial spaces", "Hospitality", "Institutions"], ["modern-architecture", "minimalist-architecture", "tropical-architecture"], [1, 3, 7]),
    style("architecture", "minimalist-architecture", "Minimalist Architecture", "Less, considered more carefully.", "Minimalism removes the non-essential so that proportion, light and material become the architecture.", "It developed through twentieth-century modernism and has strong connections to Japanese and European design traditions.", "Its philosophy seeks visual silence, precision and an atmosphere of calm through reduction.", "Strong geometries, limited palettes and carefully detailed junctions define the visual language.", "Occupants experience fewer distractions, slower movement and a heightened awareness of light and texture.", architectureCharacteristic("Simple volumes with precise edges and carefully controlled depth.", "Efficient, uncluttered plans with clear transitions between spaces.", "Continuous planes and quiet walls that reduce visual noise.", "Restrained openings positioned for frames, shadow and daylight.", "Simple roofs or concealed parapets with minimal structural display.", "Landscapes and views become the primary visual enrichment."), [["Concrete", "#aaa79e"], ["White plaster", "#e7e3d8"], ["Natural stone", "#9b9386"], ["Oak timber", "#a27b56"], ["Dark metal", "#53534f"], ["Clear glass", "#cdd2cc"]], ["Compact residences", "Luxury villas", "Apartments", "Meditation spaces", "Boutique commercial interiors"], ["modern-architecture", "japanese-architecture", "contemporary-architecture"], [0, 12, 14]),
    style("architecture", "japanese-architecture", "Japanese Architecture", "An architecture of simplicity, nature and thoughtful transitions.", "Japanese architecture is grounded in restraint, seasonal awareness and the careful relationship between inside and outside.", "Its traditions range from ancient timber buildings and shinden courts to twentieth-century modern reinterpretations.", "The design philosophy values impermanence, emptiness, natural materials and precise joins.", "Timber frames, sliding boundaries, layered thresholds and measured asymmetry create the visual identity.", "The occupant experiences measured movement, filtered light and a strong sense of seasonal change.", architectureCharacteristic("Light timber or concrete forms organised around an ordered centre.", "Flowing rooms, flexible screens and intentional thresholds.", "Screened elevations, deep eaves and rhythmic structural bays.", "Shōji-like screens, wide openings and carefully framed garden views.", "Low pitched or deep eaved roofs expressing shelter and proportion.", "Engawa-like transitions, courtyards and views to nature."), [["Natural timber", "#98704a"], ["Stone", "#91887a"], ["Bamboo", "#b8a66f"], ["Textured plaster", "#ded6c4"], ["Concrete", "#aaa79e"], ["Neutral finish", "#c9c5b7"]], ["Independent residences", "Courtyard homes", "Retreat villas", "Tea rooms", "Meditation spaces"], ["minimalist-architecture", "tropical-architecture", "wabi-sabi-residence"], [7, 14, 3]),
    style("architecture", "traditional-indian-architecture", "Traditional Indian Architecture", "Climate, craft and cultural continuity expressed through space.", "Traditional Indian architecture adapts local building craft to climate, ritual and family patterns.", "Vastu traditions, regional construction practices and courtyard house forms inform its historical development.", "It treats orientation, shade, water, proportion and craft as an integrated design system.", "Verandas, carved elements, courtyards and deep shadow are recurring visual features.", "Spaces create layered privacy, seasonal comfort and strong connections to daily rituals.", architectureCharacteristic("Courtyard-led, symmetrical or organically layered volumes.", "Gradual transitions from public to private and sacred to domestic.", "Porches, jaalis, mouldings and articulated parapets.", "Deep openings, perforated screens and shaded verandas.", "Flat terraces, sloped tiled roofs or domed and vaulted forms by region.", "Courtyards, chajjas and water spaces moderate climate."), [["Local stone", "#9e927d"], ["Terracotta", "#b36e52"], ["Lime plaster", "#dfd5bd"], ["Teak or hardwood", "#80583a"], ["Handcrafted tile", "#78806e"], ["Brass", "#a47c3a"]], ["Independent residences", "Havelis", "Courtyard houses", "Heritage renovations", "Cultural facilities"], ["mediterranean-architecture", "contemporary-architecture", "courtyard-house"], [8, 9, 4]),
    style("architecture", "mediterranean-architecture", "Mediterranean Architecture", "Sunlit rooms, shaded thresholds and a tactile relationship with place.", "Mediterranean architecture responds to heat with shaded rooms, white or earth-coloured surfaces and outdoor living.", "It draws from vernacular traditions across southern Europe, North Africa and the Levant.", "The philosophy combines climatic intelligence, artisan materials and relaxed social use.", "Arches, terraces, textured walls and intimate courtyards create a warm visual rhythm.", "The experience is airy and protective, moving freely between shade and sunlight.", architectureCharacteristic("Compact volumes arranged around courtyards and terraces.", "A sequence of shaded rooms, loggias and outdoor living areas.", "Stuccoed walls, arched openings and strongly moulded edges.", "Deep windows and shaded pergolas protect interiors.", "Terraces or tiled roofs appropriate to the local climate.", "Courts, pools and planted terraces extend daily life outdoors."), [["Lime plaster", "#ded4bc"], ["Terracotta", "#b36e52"], ["Local stone", "#9b9482"], ["Ceramic tile", "#6e8277"], ["Timber", "#96704d"], ["Wrought metal", "#48443d"]], ["Villas", "Courtyard residences", "Farmhouses", "Resorts", "Restaurants"], ["tropical-architecture", "traditional-indian-architecture", "contemporary-architecture"], [3, 8, 13]),
    style("architecture", "tropical-architecture", "Tropical Architecture", "Passive comfort shaped by rain, wind and abundant light.", "Tropical architecture is designed around heat, humidity, monsoon rain and prevailing breezes.", "It evolves from colonial, vernacular and modern responses to equatorial climates.", "The philosophy prioritises shade, cross-ventilation, rain protection and landscape integration.", "Deep verandas, lightweight roofs, permeable screens and strong plant edges are characteristic.", "Occupants experience air movement, filtered daylight and a close connection to rain and greenery.", architectureCharacteristic("Porous, low-rise volumes that respect prevailing winds.", "Cross-ventilated rooms with shaded buffer zones.", "Deep recesses and horizontal elements that cut solar gain.", "Large operable openings, louvers and screens.", "Broad overhangs and rain-resistant roof systems.", "Gardens, pools and covered terraces become part of living."), [["Textured plaster", "#d8d2c4"], ["Timber", "#98704a"], ["Local stone", "#91887a"], ["Terracotta", "#b36e52"], ["Perforated brick", "#a66f55"], ["Green metal", "#4f5a4b"]], ["Independent residences", "Villas", "Farmhouses", "Resorts", "Courtyard homes"], ["mediterranean-architecture", "contemporary-architecture", "japanese-architecture"], [3, 5, 11]),
    style("architecture", "classical-architecture", "Classical Architecture", "Order, proportion and enduring civic symbolism.", "Classical architecture uses the grammar of ancient Greek and Roman design to establish visual order.", "It originated in classical antiquity and was revived across Europe and its colonies.", "Its philosophy connects proportion, hierarchy and symmetry with ideas of permanence and public dignity.", "Columns, pediments, entablatures and carefully measured façades are visually distinctive.", "The experience conveys ceremony, clarity and a strong sense of arrival.", architectureCharacteristic("Balanced, axially arranged volumes with a clear hierarchy.", "Formal rooms arranged around a central hall or court.", "Columns, cornices and articulated bases or capitals.", "Regular openings aligned within a proportional order.", "Pediments and low sloped or coffered roof expressions.", "Formal terraces, courts and axial landscape approaches."), [["Limestone", "#dad2bc"], ["Marble", "#c9c7c0"], ["Stucco", "#e5dfd2"], ["Timber", "#9b7957"], ["Bronze", "#8a7751"], ["Terracotta", "#b36e52"]], ["Monumental residences", "Institutions", "Civic buildings", "Hotels", "Formal renovations"], ["neoclassical-architecture", "traditional-indian-architecture"], [8, 9, 1]),
    style("architecture", "neoclassical-architecture", "Neoclassical Architecture", "Classical discipline expressed through a refined modern presence.", "Neoclassical architecture draws classical order into more restrained and contemporary construction.", "It developed as an eighteenth-century reaction to ornament-heavy Rococo and Baroque traditions.", "The style seeks symmetry, proportion, balance and disciplined detailing.", "Columns, balanced elevations and orderly windows create a composed visual character.", "The experience is formal and reassuring, with clear axes and ceremonial transitions.", architectureCharacteristic("Symmetrical volumes with a clearly defined central element.", "Ordered rooms and ceremonial circulation from entrance to rear.", "Palladian or classical façades with precise moulding.", "Regular window rhythms and framed elevations.", "Low roofs, parapets or classical pediments.", "Formal forecourts and symmetrical gardens."), [["Lime plaster", "#ded6c4"], ["Marble", "#c9c7c0"], ["Sandstone", "#baa98c"], ["Dark timber", "#735940"], ["Muted brass", "#a47c3a"], ["Textured stone", "#91887a"]], ["Formal residences", "Villas", "Institutions", "Hotels", "Renovation projects"], ["classical-architecture", "traditional-indian-architecture", "contemporary-architecture"], [8, 9, 1]),
    style("architecture", "industrial-architecture", "Industrial Architecture", "Structure, utility and material honesty made into a spatial language.", "Industrial architecture celebrates load-bearing structure and the visual traces of construction.", "It grew from nineteenth-century factories and warehouses, later adapted for offices and homes.", "The philosophy values robustness, functional planning and the honest exposure of services.", "Steel frames, brick, concrete and open spans give the style its strong identity.", "Occupants experience loft-like scale, tactile surfaces and flexible, adaptable interiors.", architectureCharacteristic("Clear structural grids and robust, honest volumes.", "Open plans with adaptable zones and minimal partitions.", "Exposed brick, concrete and corrugated or framed facades.", "Large steel-framed windows and clerestory openings.", "Sawtooth, pitched or simple roof structures.", "Raw work-yards and service spaces treated as active fronts."), [["Exposed brick", "#9a634c"], ["Raw concrete", "#aaa79e"], ["Black steel", "#42423f"], ["Weathered metal", "#77766f"], ["Timber", "#98704a"], ["Safety glass", "#c4ccc8"]], ["Lofts", "Studios", "Workplaces", "Adaptive reuse", "Commercial interiors"], ["modern-architecture", "contemporary-architecture", "minimalist-architecture"], [11, 13, 2])
  ];

  const interiorStyles = [
    style("interior", "modern-interior", "Modern Interior", "Clarity, proportion and purposeful simplicity.", "Modern interiors reduce ornament and organise space around function, light and honest materials.", "Modernist interiors emerged with twentieth-century European and American modernism.", "The approach removes excess, uses rational proportions and lets structure and furnishings define the room.", "Low furniture, clean junctions and open visual relationships create a composed atmosphere.", "The experience is orderly and quiet, with attention directed to light, view and material.", interiorCharacteristic("Open, efficient layouts with clear circulation.", "Geometric furniture with visible function and minimal ornament.", "Integrated, indirect and focused sources.", "Wood, glass, leather and simple engineered surfaces.", "Smooth or finely textured finishes.", "Neutral bases with controlled accent colours."), [["Oak", "#9b7957"], ["Pale timber", "#c7ad87"], ["Concrete", "#aaa79e"], ["Leather", "#7a5a43"], ["Glass", "#cdd2cc"], ["White lacquer", "#ece8dc"]], ["Living rooms", "Apartments", "Kitchens", "Offices", "Boutique retail"], ["contemporary-interior", "minimalist-interior", "luxury-contemporary-interior"], [0, 1, 2]),
    style("interior", "contemporary-interior", "Contemporary Interior", "Current comfort interpreted with an expressive, flexible spirit.", "Contemporary interiors reflect present-day lifestyles and are open to evolving materials and craft.", "The style developed from late twentieth-century interior practice and continues to change.", "Its design philosophy adapts to the client rather than following a fixed historic formula.", "Clean bases, sculptural pieces and contrasting textures create a current visual identity.", "Rooms feel polished but comfortable, with enough contrast to avoid sameness.", interiorCharacteristic("Flexible plans that accommodate gathering and individual use.", "A mix of tailored and sculptural pieces.", "Layered ambient, task and accent lighting.", "Stone, timber, metal and soft finishes in balanced proportions.", "Matte and polished contrasts.", "Warm neutrals with occasional deeper accents."), neutralMaterials, ["Residences", "Apartments", "Boutique hospitality", "Offices", "Retail"], ["modern-interior", "luxury-contemporary-interior", "minimalist-interior"], [0, 2, 5]),
    style("interior", "minimalist-interior", "Minimalist Interior", "Quiet space where every retained element carries meaning.", "Minimalist interiors use restraint to reveal proportion, light and the tactile qualities of materials.", "The style grew from modernism and the influence of Japanese simplicity.", "It is less about empty rooms than deliberate editing of objects and visual noise.", "Simple planes, concealed storage and a limited palette define the character.", "The atmosphere is calm and restorative, making each activity feel clearly contained.", interiorCharacteristic("Clear zones and generous visual space.", "Essential pieces with pure proportions.", "Concealed, diffused or precisely placed fixtures.", "Stone, timber and plaster with exact detailing.", "Few materials repeated consistently.", "Monochrome neutrals with occasional natural variation."), [["White plaster", "#e7e3d8"], ["Ash wood", "#c0a98d"], ["Stone", "#9b9386"], ["Charcoal", "#4b4b46"], ["Beige textile", "#cfc7b7"], ["Black metal", "#343431"]], ["Apartments", "Villas", "Bedrooms", "Kitchens", "Wellness spaces"], ["modern-interior", "japandi-interior", "contemporary-interior"], [0, 1, 3]),
    style("interior", "japandi-interior", "Japandi Interior", "Japanese restraint meets Scandinavian warmth.", "Japandi combines Japanese attention to calm and imperfection with Scandinavian function and natural warmth.", "It emerged as a contemporary fusion of two traditions, not as a direct export of either.", "Japanese restraint supplies quiet lines and wabi-sabi nuance; Scandinavian craft supplies usability and cosy light.", "Low furniture, pale wood, uncluttered rooms and soft organic objects distinguish it.", "The experience is serene but warm, practical yet poetic.", interiorCharacteristic("Simple open layouts with purposeful negative space.", "Low, crafted furniture with softened edges.", "Warm ambient light and filtered natural daylight.", "Timber, linen, paper, clay and natural stone.", "Handmade and subtly irregular surfaces.", "Cream, pale wood, soft grey and muted charcoal."), [["Pale oak", "#c7ad87"], ["Rice white", "#eae5d7"], ["Warm grey", "#aaa69b"], ["Charcoal", "#4b4b46"], ["Woven linen", "#cfc5af"], ["Clay", "#b29a7e"]], ["Apartments", "Living rooms", "Bedrooms", "Dining spaces", "Home offices"], ["minimalist-interior", "scandinavian-interior", "wabi-sabi-residence"], [1, 3, 9]),
    style("interior", "scandinavian-interior", "Scandinavian Interior", "Light, warmth and everyday function for northern conditions.", "Scandinavian interiors create warmth and usefulness in spaces that receive limited winter daylight.", "It grew from twentieth-century Nordic social and craft traditions.", "The philosophy unites democratic functionality, human comfort and simple, high-quality materials.", "Pale surfaces, curved or crafted furniture and abundant natural light define the style.", "Rooms feel bright and welcoming, with a relaxed sense of order.", interiorCharacteristic("Efficient plans with open social spaces.", "Comfortable, functional furniture with softened lines.", "Large windows, pale shades and warm artificial light.", "Pale timber, wool, leather and painted surfaces.", "Light tactile finishes with small natural contrasts.", "White, soft grey, muted blue and natural wood tones."), [["Pale birch", "#d3bf9c"], ["Soft white", "#eeeae0"], ["Wool", "#d4cdbc"], ["Light grey", "#aaa9a1"], ["Muted blue", "#7e8d91"], ["Natural leather", "#a27b56"]], ["Apartments", "Family homes", "Bedrooms", "Living rooms", "Children's rooms"], ["japandi-interior", "minimalist-interior", "modern-interior"], [1, 4, 3]),
    style("interior", "industrial-interior", "Industrial Interior", "Raw structure and utilitarian objects adapted for expressive living.", "Industrial interiors preserve the visual memory of workshops, warehouses and factories.", "It emerged through the adaptive reuse of nineteenth- and twentieth-century industrial buildings.", "The philosophy makes structure, services and use visible rather than concealing them.", "Exposed brick, steel frames and open ceilings create strong spatial character.", "The experience is tactile and spacious, balancing raw surfaces with domestic comfort.", interiorCharacteristic("Open zones and exposed structural grids.", "Utilitarian furniture with strong profiles.", "Exposed fixtures and focused metal pendants.", "Brick, concrete, steel and reclaimed timber.", "Rough, worn or unfinished surfaces.", "Grey, black and earthy accents with warm highlights."), [["Exposed brick", "#9a634c"], ["Concrete", "#aaa79e"], ["Black steel", "#42423f"], ["Reclaimed timber", "#80583a"], ["Weathered leather", "#79604a"], ["Green glass", "#688078"]], ["Lofts", "Apartments", "Studios", "Restaurants", "Creative offices"], ["modern-interior", "contemporary-interior", "minimalist-interior"], [5, 6, 8]),
    style("interior", "traditional-indian-interior", "Traditional Indian Interior", "Craft, heritage and local climate expressed through everyday rooms.", "Traditional Indian interiors layer craft, colour and social use within a climate-responsive frame.", "Regional house traditions, artisan guilds and royal court interiors shape the language.", "The philosophy integrates zarih, woodwork or stone craft into rooms that support family life.", "Carved screens, handwoven textiles and richly coloured details create visual depth.", "The experience is convivial and intimate, with changing shades and textures through the day.", interiorCharacteristic("Defined social, family and private zones with layered thresholds.", "Low seating, carved wood pieces and locally made furnishings.", "Warm lamps, perforated screens and shaded daylight.", "Stone, timber, brass, textile and lime plaster.", "Carved, woven and hand-finished surfaces.", "Earth tones, jewel accents and naturally aged colour."), [["Sandstone", "#baa98c"], ["Teak", "#80583a"], ["Lime plaster", "#dfd5bd"], ["Brass", "#a47c3a"], ["Handwoven textile", "#9b765c"], ["Deep indigo", "#3f4c5a"]], ["Villas", "Havelis", "Courtyard homes", "Dining rooms", "Cultural spaces"], ["mediterranean-interior", "contemporary-interior", "luxury-contemporary-interior"], [7, 8, 9]),
    style("interior", "mediterranean-interior", "Mediterranean Interior", "Sun-washed simplicity, artisan texture and relaxed hospitality.", "Mediterranean interiors connect cool shaded rooms with sunlit terraces and tactile craft.", "They reflect vernacular traditions around the Mediterranean Sea.", "The philosophy welcomes indoor-outdoor life and uses local plaster, stone and ceramic in durable ways.", "White or earth-coloured walls, arches and rustic wood details create a lived-in warmth.", "Rooms feel relaxed and sensory, with changing daylight across plaster and stone.", interiorCharacteristic("Casual plans with strong connections to terraces.", "Simple timber or woven furniture with curved details.", "Natural filtered light and warm, shaded fixtures.", "Lime plaster, stone, terracotta and ceramic.", "Rough plaster, woven fibre and hand-glazed surfaces.", "White, sand, ochre and sea-inspired accents."), [["Lime plaster", "#ded4bc"], ["Terracotta", "#b36e52"], ["Sandstone", "#baa98c"], ["Olive wood", "#7d7953"], ["Woven cane", "#b49a72"], ["Cobalt accent", "#61758a"]], ["Villas", "Farmhouses", "Living rooms", "Kitchens", "Hospitality"], ["traditional-indian-interior", "contemporary-interior", "luxury-contemporary-interior"], [7, 8, 2]),
    style("interior", "mid-century-modern-interior", "Mid-century Modern Interior", "Human-scale modernism with playful geometry and organic warmth.", "Mid-century modern interiors combine modern principles with crafted, accessible furniture.", "The style flourished from the 1940s through the 1960s in Europe and North America.", "Its philosophy values functional simplicity, honest materials and a direct relationship to nature.", "Tapered legs, organic curves and strong modular patterns make it visually distinctive.", "Rooms feel social and relaxed, with furniture that enables informal movement.", interiorCharacteristic("Open family living centred on several flexible functions.", "Sculptural furniture with tapered or slender legs.", "Warm pendant, table and architectural lighting.", "Walnut, plywood, moulded plastic and stone.", "Smooth wood grain and crisp upholstery.", "Warm neutrals with mustard, teal or rust accents."), [["Walnut", "#76543b"], ["Teak", "#98704a"], ["Cream upholstery", "#ddd3bc"], ["Olive", "#74745a"], ["Mustard", "#b5a04c"], ["Teal", "#52706b"]], ["Living rooms", "Dining rooms", "Apartments", "Offices", "Studios"], ["modern-interior", "scandinavian-interior", "contemporary-interior"], [0, 4, 5]),
    style("interior", "luxury-contemporary-interior", "Luxury Contemporary Interior", "Rich material, precise detail and comfort without excess display.", "Luxury contemporary interiors combine high craftsmanship with modern restraint and tailored comfort.", "It reflects recent global interior practice rather than a single historical movement.", "The philosophy uses fewer but more significant materials, objects and moments of craftsmanship.", "Sculptural furniture, book-matched stone and controlled lighting create a refined identity.", "The experience is immersive and polished, without relying on decorative clutter.", interiorCharacteristic("Spatial sequencing that creates anticipation and privacy.", "Bespoke furniture with sculptural or tailored proportions.", "Architectural, concealed and feature lighting in layers.", "Natural stone, timber veneer, metal and fine textiles.", "Polished stone balanced by matte and tactile surfaces.", "Deep neutrals, ivory and one or two controlled accents."), [["Ivory stone", "#ded8c9"], ["Dark timber", "#735940"], ["Bronze", "#8a7751"], ["Warm taupe", "#a89d8d"], ["Velvet", "#77705f"], ["Charcoal", "#4b4b46"]], ["Penthouses", "Luxury residences", "Suites", "Private offices", "High-end hospitality"], ["contemporary-interior", "minimalist-interior", "mediterranean-interior"], [0, 2, 9])
  ];

  const landscapeStyles = [
    style("landscape", "tropical-landscape", "Tropical Landscape", "Dense, layered greenery designed for rain, heat and humidity.", "Tropical landscapes create shade and cooling through dense planting, water and generous softscape.", "The language draws on tropical vernacular gardens and modern humid-region landscape practice.", "The philosophy uses climate, season and habitat as active parts of the design.", "Broad leaves, layered canopy and high-contrast textures create its identity.", "The experience is lush and sheltering, with filtered light and the sound of water.", landscapeCharacteristic("Multi-layered canopy, shrubs and groundcover.", "Natural stone, timber decks and permeable paving.", "Dense foliage and seasonal flowering accents.", "Sheltered walking paths and clear visual axes.", "Level changes resolved with stairs and retaining edges.", "Shade, drainage and wind tolerance guide plant selection."), [["Laterite stone", "#9b6954"], ["Weathered timber", "#98704a"], ["Dark aggregate", "#696860"], ["Green foliage", "#52634d"], ["Terracotta", "#b36e52"], ["Water", "#7e9290"]], ["Courtyards", "Villas", "Resort gardens", "Rooftops", "Community entrances"], ["resort-style-landscape", "courtyard-landscape", "sustainable-landscape"], [0, 2, 6]),
    style("landscape", "japanese-zen-garden", "Japanese Zen Garden", "A distilled landscape of stone, moss, water and stillness.", "Zen gardens interpret nature through abstraction, restraint and careful visual composition.", "It is associated with Japanese temple gardens and influenced by Zen Buddhist practice.", "The philosophy values quiet observation, emptiness and the mental framing of a landscape.", "Gravel rakes, moss, pruned trees and selected stones form a disciplined visual language.", "The experience encourages slowing down and noticing texture, shadow and seasonal detail.", landscapeCharacteristic("Sparse plant groups, moss and carefully pruned forms.", "Stone, gravel, timber and restrained paving.", "Low-maintenance moss and evergreen groundcover.", "Short contemplative paths and framed viewpoints.", "Subtle grades and isolated rocks.", "Shade, moisture and seasonal colour are carefully balanced."), [["River stone", "#91887a"], ["Crushed gravel", "#aaa79e"], ["Moss green", "#66705a"], ["Dark timber", "#735940"], ["Charcoal", "#4b4b46"], ["Water", "#7e9290"]], ["Courtyard gardens", "Meditation spaces", "Terrace gardens", "Entry courts", "Hotels"], ["contemporary-minimalist-landscape", "courtyard-landscape", "formal-landscape"], [1, 4, 7]),
    style("landscape", "mediterranean-landscape", "Mediterranean Landscape", "Drought-aware planting with stone, shade and sun.", "Mediterranean landscapes combine aromatic planting with durable paving and outdoor rooms.", "They reflect vernacular landscapes across southern Europe and similar dry-summer climates.", "The philosophy creates beauty through seasonal restraint and water-efficient structure.", "Silvery foliage, terracotta, gravel and clipped evergreen forms are recognisable.", "The experience is dry and aromatic, with shaded pauses beneath pergolas or walls.", landscapeCharacteristic("Drought-tolerant herbs and evergreen shrubs.", "Stone, gravel, terracotta and clay paving.", "Silvery foliage and seasonal flowering accents.", "Shaded terraces and meandering walkways.", "Terraces, retaining walls and raised beds.", "Low irrigation demand and heat tolerance."), [["Limestone", "#dad2bc"], ["Terracotta", "#b36e52"], ["Gravel", "#aaa79e"], ["Olive green", "#74745a"], ["Lavender", "#8b8493"], ["Clay", "#b29a7e"]], ["Villas", "Courtyards", "Farmhouses", "Pool surrounds", "Terrace gardens"], ["sustainable-landscape", "tropical-landscape", "formal-landscape"], [2, 3, 5]),
    style("landscape", "contemporary-minimalist-landscape", "Contemporary Minimalist Landscape", "A precise outdoor composition of space, edge and limited planting.", "This style reduces landscape elements to carefully arranged planes and plant masses.", "It evolved from modernist landscape and architecture of the twentieth century.", "The philosophy connects indoor geometry with controlled outdoor materials and views.", "Strong edges, repeated plants and open gravel or lawn areas form the visual order.", "The experience is calm, legible and highly controlled.", landscapeCharacteristic("Limited species repeated for visual clarity.", "Concrete, stone, metal and refined paving.", "Simple grasses and low groundcover.", "Direct, straight or gently curved routes.", "One or two levels with crisp retaining edges.", "Climate response comes through planting and shade, not decorative complexity."), [["Concrete", "#aaa79e"], ["Charcoal stone", "#696860"], ["Corten", "#8b6048"], ["Pale gravel", "#c1bbaa"], ["Ornamental grass", "#a69a6b"], ["Dark mulch", "#4b4a42"]], ["Urban residences", "Villa entrances", "Terraces", "Commercial forecourts", "Courtyards"], ["japanese-zen-garden", "formal-landscape", "sustainable-landscape"], [1, 4, 7]),
    style("landscape", "formal-landscape", "Formal Landscape", "Symmetry, order and carefully composed ceremonial routes.", "Formal landscapes use geometry, hierarchy and repetition to organise outdoor space.", "It originates in European palace and classical garden traditions.", "The philosophy treats the garden as a designed extension of architecture.", "Axes, clipped hedges, parterres and water basins provide a strong visual rhythm.", "The experience is orderly and ceremonial, guiding movement toward focal points.", landscapeCharacteristic("Symmetrical or axial planting blocks.", "Cut stone, formal paving and decorative metalwork.", "Clipped hedges, topiary and repeated lawn beds.", "Defined paths and central or axial routes.", "Terraces, steps and levelled platforms.", "Water-efficient species and irrigation are adapted to local climate."), [["Cut stone", "#c0b69e"], ["Boxwood green", "#66705a"], ["Clipped lawn", "#69745a"], ["Dark gravel", "#696860"], ["Cast metal", "#53534f"], ["Reflecting water", "#7e9290"]], ["Formal residences", "Institutions", "Hotels", "Public squares", "Grand courtyards"], ["classical-architecture", "mediterranean-landscape", "contemporary-minimalist-landscape"], [3, 6, 8]),
    style("landscape", "naturalistic-landscape", "Naturalistic Landscape", "Seemingly informal planting guided by ecological relationships.", "Naturalistic landscapes mimic the structure and seasonal behaviour of living ecosystems.", "It emerged from nineteenth-century landscape traditions and modern ecological planting.", "The philosophy prioritises appropriate species, biodiversity and changing seasonal character.", "Drifts of grasses, layered shrubs and unforced paths define the visual language.", "The experience feels relaxed and immersive, with wildlife and seasonal change visible.", landscapeCharacteristic("Drifts and mixes that imitate natural communities.", "Local stone, timber and restrained paths.", "Long-season grasses and native flowering plants.", "Meandering routes that follow views or terrain.", "Gentle slopes and swales that manage water.", "Strong adaptability through local species and rainfall."), [["Local soil", "#75634e"], ["Native stone", "#91887a"], ["Warm grass", "#9a9666"], ["Wildflower", "#b1a065"], ["Wooden bridge", "#98704a"], ["Mulch", "#4b4a42"]], ["Large residences", "Farmhouses", "Public landscapes", "Lake edges", "Institutional campuses"], ["sustainable-landscape", "wildflower-meadow", "tropical-landscape"], [5, 8, 6]),
    style("landscape", "traditional-indian-garden", "Traditional Indian Garden", "Shade, water and social ritual arranged through an ordered garden.", "Traditional Indian gardens combine climate relief, ritual symbolism and family gathering.", "Charbagh geometry, temple tanks and courtyard gardens inform the historical traditions.", "The philosophy links planting and water with shade, ritual and controlled seasonal use.", "Symmetry, pavilions, fountains and fragrant plants create a culturally rich setting.", "The experience is shaded and sensory, moving between formal moments and intimate pockets.", landscapeCharacteristic("Formal beds mixed with shade trees and fragrant plants.", "Stone paving, carved details and masonry edges.", "Seasonal flowers, herbs and shaded planting.", "Shaded paths, channels and axial movement.", "Raised terraces, steps and sunken courts.", "Shade, evaporative cooling and monsoon drainage."), [["Red sandstone", "#a87860"], ["Terracotta", "#b36e52"], ["Marble", "#c9c7c0"], ["Neem green", "#66705a"], ["Fragrant flower", "#b1a065"], ["Water", "#7e9290"]], ["Courtyards", "Havelis", "Temple gardens", "Resorts", "Heritage residences"], ["formal-landscape", "courtyard-landscape", "mediterranean-landscape"], [3, 6, 8]),
    style("landscape", "courtyard-landscape", "Courtyard Landscape", "An outdoor room shaped for privacy, shade and daily use.", "Courtyard landscapes turn outdoor space into a protected and intimate part of the plan.", "Courts are found across Mediterranean, Indian, Middle Eastern and Asian building traditions.", "The philosophy brings landscape close to rooms while moderating heat, wind and privacy.", "Walls, paving, shade trees and a central water or planting feature create enclosure.", "The experience feels sheltered and connected, with changing light throughout the day.", landscapeCharacteristic("Compact, centrally framed planting or trees.", "Stone, brick or timber paving with low walls.", "Potted or planted focal elements for seasonal interest.", "Short routes that connect doors and gathering areas.", "Sunken or raised courts manage levels and drainage.", "Screening, shade and evaporative planting improve comfort."), [["Brick", "#9a634c"], ["Local stone", "#91887a"], ["Pale plaster", "#ded6c4"], ["Timber", "#98704a"], ["Focal green", "#66705a"], ["Water", "#7e9290"]], ["Courtyard homes", "Apartments", "Restaurants", "Hotels", "Community buildings"], ["tropical-landscape", "japanese-zen-garden", "traditional-indian-garden"], [3, 7, 6]),
    style("landscape", "resort-style-landscape", "Resort-style Landscape", "Immersive tropical comfort with pools, pavilions and layered greenery.", "Resort-style landscapes create a holiday atmosphere through sequence, shade and destination points.", "The style draws on tropical resort planning and luxury hospitality landscape practice.", "The philosophy prioritises arrival, relaxation, privacy and a strong relationship to water.", "Palm and broadleaf planting, pools, decks and pergolas create the visual setting.", "The experience is lush and leisurely, with multiple places to pause, dine or swim.", landscapeCharacteristic("Dense but carefully framed resort planting.", "Timber decks, stone paving and pool edges.", "Broadleaf, palm and flowering tropical layers.", "Curated routes to pools, dining and quiet views.", "Terraces and changes in level create destination zones.", "Shade, drainage and resilient planting suit humidity."), [["Pool stone", "#c4bdab"], ["Warm timber", "#98704a"], ["Palm green", "#52634d"], ["Flowering accent", "#b1a065"], ["Textile shade", "#ddd3bc"], ["Pool water", "#71989a"]], ["Resorts", "Luxury villas", "Pool houses", "Hotels", "Large courtyards"], ["tropical-landscape", "mediterranean-landscape", "sustainable-landscape"], [0, 2, 6]),
    style("landscape", "sustainable-landscape", "Sustainable Landscape", "An ecological landscape that conserves water, soil and habitat.", "Sustainable landscapes reduce resource use while improving resilience and biodiversity.", "The approach responds to environmental design movements and regional ecological practice.", "The philosophy measures soil health, runoff, planting, maintenance and life-cycle impact.", "Native planting, permeable surfaces and visible water systems distinguish the style.", "The experience changes naturally with rain and seasons while remaining useful and legible.", landscapeCharacteristic("Native or climate-adapted plant communities.", "Permeable paving, reclaimed stone and recycled materials.", "Pollinator-friendly and habitat-supporting planting.", "Accessible routes connected to stormwater paths.", "Swales, terraces and rain gardens manage runoff.", "Heat, drought and heavy rain inform every planting choice."), [["Local aggregate", "#91887a"], ["Reclaimed timber", "#80583a"], ["Native green", "#66705a"], ["Rainwater", "#7e9290"], ["Compost mulch", "#4b4a42"], ["Permeable sand", "#c1bbaa"]], ["Residential gardens", "Farmhouses", "Public parks", "Rooftops", "Institutional campuses"], ["naturalistic-landscape", "tropical-landscape", "mediterranean-landscape"], [5, 6, 8])
  ];

  const allStyles = [...styles, ...interiorStyles, ...landscapeStyles];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[character]);
  }

  function styleUrl(item) {
    return `../${item.discipline === "architecture" ? "architecture" : item.discipline === "interior" ? "interior" : "landscape"}/${item.slug}/`;
  }

  function disciplineRoot(discipline) {
    return discipline === "architecture" ? "architecture" : discipline === "interior" ? "interior" : "landscape";
  }

  async function loadStyleImages(item) {
    try {
      const manifestResponse = await fetch(`${item.folder}manifest.json`, { cache: "no-cache" });
      if (!manifestResponse.ok) return [];
      const manifest = await manifestResponse.json();
      return Array.isArray(manifest.images)
        ? manifest.images.filter((image) => typeof image.filename === "string" && typeof image.status === "string" && image.status === "approved")
        : [];
    } catch (_error) {
      return [];
    }
  }

  function imageUrl(item, filename) {
    return filename ? `${item.folder}${filename}` : missingImage;
  }

  function renderLanding() {
    const root = document.querySelector("[data-style-landing]");
    if (!root) return;
    root.innerHTML = ["architecture", "interior", "landscape"].map((discipline, index) => {
      const info = disciplines[discipline];
      return `<a class="style-landing-card" href="./${disciplineRoot(discipline)}/">
        <div class="style-landing-card__image"><img src="${info.image}" alt="${escapeHtml(info.name)} design styles" loading="${index === 0 ? "eager" : "lazy"}"></div>
        <span class="style-landing-card__number">${String(index + 1).padStart(2, "0")} / Disciplines</span>
        <h2>${escapeHtml(info.name)}</h2>
        <p>${escapeHtml(info.intro)}</p>
      </a>`;
    }).join("");
  }

  function renderLibrary() {
    const root = document.querySelector("[data-style-library]");
    if (!root) return;
    const discipline = root.dataset.styleLibrary;
    const items = allStyles.filter((item) => item.discipline === discipline);
    root.innerHTML = items.map((item, index) => `<a class="style-card" href="./${item.slug}/" data-library-style="${item.slug}">
      <div class="style-card__image"><img src="${missingImage}" alt="${escapeHtml(item.name)} design reference awaiting approved imagery" loading="${index < 4 ? "eager" : "lazy"}"></div>
      <div class="style-card__copy">
        <span class="style-card__number">${String(index + 1).padStart(2, "0")} / ${escapeHtml(disciplines[discipline].name)}</span>
        <h2>${escapeHtml(item.name)}</h2>
        <p>${escapeHtml(item.tagline)}</p>
      </div>
    </a>`).join("");
    root.querySelectorAll("[data-library-style]").forEach(async (card) => {
      const item = items.find((candidate) => candidate.slug === card.dataset.libraryStyle);
      if (!item) return;
      const images = await loadStyleImages(item);
      const image = card.querySelector("img");
      if (image && images[0]) {
        image.src = imageUrl(item, images[0].filename);
        image.alt = images[0].alt || `${item.name} design reference`;
      }
    });
  }

  async function renderDetail() {
    const root = document.querySelector("[data-style-detail]");
    if (!root) return;
    const slug = root.dataset.styleDetail;
    const item = allStyles.find((candidate) => candidate.slug === slug);
    if (!item) {
      root.innerHTML = `<section class="section"><div class="container"><h1>Style not found</h1><p><a href="../">Return to the style library</a></p></div></section>`;
      return;
    }

    const images = await loadStyleImages(item);
    const heroImage = images[0] ? imageUrl(item, images[0].filename) : missingImage;
    const galleryImages = images.map((image) => ({
      ...image,
      url: imageUrl(item, image.filename)
    }));
    if (!galleryImages.length) {
      galleryImages.push({ url: missingImage, alt: `${item.name} reference imagery awaiting review`, filename: "placeholder.svg" });
    }

    document.title = `${item.name} | ${disciplines[item.discipline].name} | Thrayee Studio Hyderabad`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", `${item.tagline} Explore ${item.name} with Thrayee Studio in Hyderabad.`);

    const disciplineLabel = disciplines[item.discipline].name;
    const libraryUrl = `../`;
    const previousIndex = allStyles.filter((candidate) => candidate.discipline === item.discipline).findIndex((candidate) => candidate.slug === item.slug);
    const siblings = allStyles.filter((candidate) => candidate.discipline === item.discipline);
    const previous = siblings[(previousIndex - 1 + siblings.length) % siblings.length];
    const next = siblings[(previousIndex + 1) % siblings.length];
    const related = item.related.map((relatedSlug) => allStyles.find((candidate) => candidate.slug === relatedSlug)).filter(Boolean);

    root.innerHTML = `
      <section class="style-detail-hero">
        <img class="style-detail-hero__image" src="${heroImage}" alt="${escapeHtml(images[0]?.alt || `${item.name} reference imagery awaiting review`)}" fetchpriority="high">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../../../">Home</a><span>/</span><a href="../../">Design Styles</a><span>/</span><a href="${libraryUrl}">${escapeHtml(disciplineLabel)}</a></nav>
          <p class="eyebrow" style="color:rgba(255,255,255,.78)">${escapeHtml(disciplineLabel)}</p>
          <h1>${escapeHtml(item.name)}</h1>
          <p class="style-detail-hero__tagline">${escapeHtml(item.tagline)}</p>
        </div>
      </section>
      <section class="section">
        <div class="container style-editorial">
          <div><p class="eyebrow">Design philosophy</p><h2>What defines this style?</h2></div>
          <div class="style-editorial__copy">
            <p>${escapeHtml(item.intro)}</p>
            <p><strong>Origins.</strong> ${escapeHtml(item.origin)}</p>
            <p><strong>Philosophy.</strong> ${escapeHtml(item.philosophy)}</p>
            <p><strong>Visual distinction.</strong> ${escapeHtml(item.distinctions)}</p>
            <p><strong>The experience.</strong> ${escapeHtml(item.experience)}</p>
          </div>
        </div>
        <div class="container">
          <div class="style-characteristics">
            ${item.characteristics.map((characteristic) => `<article class="style-characteristic"><h3>${escapeHtml(characteristic.title)}</h3><p>${escapeHtml(characteristic.text)}</p></article>`).join("")}
          </div>
        </div>
      </section>
      <section class="section section--tint">
        <div class="container">
          <p class="eyebrow">Material palette</p>
          <h2>Materials and finishes</h2>
          <p class="intro">Selections vary with site, climate, budget and project requirements.</p>
          <div class="material-board">
            ${item.materials.map(([name, colour]) => `<article class="material-swatch"><div class="material-swatch__color" style="background:${colour}" aria-label="${escapeHtml(name)} colour"></div><p>${escapeHtml(name)}</p></article>`).join("")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <p class="eyebrow">Design references</p>
          <h2>Spatial and material references</h2>
          <p class="style-reference-note">The images below are general design references selected for the language described on this page. They are not presented as completed Thrayee Studio projects.</p>
          <div class="style-gallery">
            ${galleryImages.map((image, index) => `<button type="button" data-style-image="${escapeHtml(image.url)}" aria-label="Enlarge reference image ${index + 1}"><img src="${image.url}" alt="${escapeHtml(image.alt || `${item.name} design reference ${index + 1}`)}" loading="${index < 2 ? "eager" : "lazy"}"></button>`).join("")}
          </div>
        </div>
      </section>
      <section class="section section--tint">
        <div class="container">
          <p class="eyebrow">Where this style works</p>
          <h2>Suitable applications</h2>
          <ul class="style-applications">${item.applications.map((application) => `<li>${escapeHtml(application)}</li>`).join("")}</ul>
        </div>
      </section>
      <section class="section">
        <div class="container style-editorial">
          <div><p class="eyebrow">Thrayee Studio approach</p><h2>How we interpret this style</h2></div>
          <div class="style-editorial__copy"><p>We adapt the design language to your lifestyle, site context, local climate and budget. Rather than reproducing a style literally, we study proportion, materials, orientation and daily use to create a considered interpretation for Hyderabad and beyond.</p></div>
        </div>
      </section>
      ${related.length ? `<section class="section section--tint"><div class="container"><p class="eyebrow">Related directions</p><h2>Explore related styles</h2><div class="style-related">${related.map((candidate) => `<a href="../${candidate.slug}/"><h3>${escapeHtml(candidate.name)}</h3></a>`).join("")}</div></div></section>` : ""}
      <section class="section">
        <div class="container style-navigation">
          <a href="../${previous.slug}/"><span>Previous style</span>${escapeHtml(previous.name)} →</a>
          <a href="../${next.slug}/"><span>Next style</span>${escapeHtml(next.name)} →</a>
        </div>
      </section>
      <section class="section section--deep">
        <div class="container cta-panel">
          <div><p class="eyebrow">Like this design direction?</p><h2>Let's translate this inspiration into a space that reflects your lifestyle and aspirations.</h2></div>
          <a class="button button--light" href="../../../contact/">Discuss Your Project →</a>
        </div>
      </section>
      <dialog class="style-lightbox" data-style-lightbox aria-label="Enlarged design reference">
        <button type="button" data-style-lightbox-close aria-label="Close enlarged image">Close</button>
        <img src="" alt="" data-style-lightbox-image>
      </dialog>
    `;

    const dialog = root.querySelector("[data-style-lightbox]");
    const dialogImage = root.querySelector("[data-style-lightbox-image]");
    root.querySelectorAll("[data-style-image]").forEach((button) => {
      button.addEventListener("click", () => {
        if (!dialog || !dialogImage) return;
        dialogImage.src = button.dataset.styleImage;
        dialogImage.alt = `${item.name} design reference`;
        dialog.showModal();
      });
    });
    root.querySelector("[data-style-lightbox-close]")?.addEventListener("click", () => dialog?.close());
    dialog?.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  renderLanding();
  renderLibrary();
  renderDetail();
})();
