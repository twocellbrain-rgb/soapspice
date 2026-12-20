export type PublishedSoapmakingItem = {
  id: string;
  name: string;
  searchTerm: string;
  note?: string;
  amazonLink?: string;
};

export type PublishedSoapmakingImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type PublishedSoapmakingPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  kind: 'article' | 'recipe';
  collection?: 'SoapSpice 2027 Recipes';
  excerpt: string;
  publishedAt: string;
  author?: string;
  image?: PublishedSoapmakingImage;
  recipeDetails?: {
    yield: string;
    oilWeight: string;
    superfat: string;
    cure: string;
    scent: string;
    validationNote: string;
    formulaCaption?: string;
    formula: Array<{
      name: string;
      amount: string;
      oilShare?: string;
      note?: string;
      amazonSearchTerm?: string;
      amazonLink?: string;
    }>;
    notes: string[];
    showIngredientAmazonLinks?: boolean;
  };
  body: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    images?: PublishedSoapmakingImage[];
    table?: {
      caption: string;
      headers: string[];
      rows: string[][];
    };
    steps?: Array<string | {
      text: string;
      images?: PublishedSoapmakingImage[];
    }>;
  }>;
  ingredients: PublishedSoapmakingItem[];
  equipment: PublishedSoapmakingItem[];
  sidebarProducts?: PublishedSoapmakingItem[];
  citationContext?: string;
  citations?: Array<{
    title: string;
    url: string;
  }>;
};

const soapmakingEssentialsImages = {
  cover: {
    src: '/images/soapmaking-essentials-cover.jpeg',
    alt: 'Soapmaking scale, protective gloves, safety goggles, tools, recipe notes, and finished bars arranged on a worktop',
    width: 1536,
    height: 1024,
    caption: 'A prepared workspace supports careful formulation, weighing, handling, and curing.',
  },
  calculator: {
    src: '/images/soapmaking-essentials-calculator.jpeg',
    alt: 'A soapmaker reviewing a formula beside measured oils, small weighing cups, and a written batch record',
    width: 1536,
    height: 1024,
    caption: 'Review the exact oil identities, weights, alkali, and calculator settings before weighing.',
  },
  scale: {
    src: '/images/soapmaking-essentials-scale.jpeg',
    alt: 'A gloved soapmaker weighing a container of oils on a digital scale',
    width: 1536,
    height: 1024,
    caption: 'Tare the empty vessel, add ingredients slowly, and record the settled mass.',
  },
  ppe: {
    src: '/images/soapmaking-essentials-ppe.jpeg',
    alt: 'A soapmaker wearing splash goggles, chemical-resistant gloves, long sleeves, and an apron',
    width: 1536,
    height: 1024,
    caption: 'Use eye, hand, and skin protection suited to the actual chemical and work conditions.',
  },
  lyeHandling: {
    src: '/images/soapmaking-essentials-lye-handling.jpeg',
    alt: 'A gloved maker slowly adding measured sodium hydroxide to water in a compatible pitcher',
    width: 1536,
    height: 1024,
    caption: 'Add sodium hydroxide to water slowly in a stable, compatible vessel—never water to dry alkali.',
  },
  tools: {
    src: '/images/soapmaking-essentials-tools.jpeg',
    alt: 'Dedicated soapmaking tools including a stainless-steel pot, compatible pitcher, scale, goggles, gloves, spatulas, blender, and supported mold',
    width: 1536,
    height: 1024,
    caption: 'Prepare dedicated, compatible tools and a supported mold before mixing begins.',
  },
  curing: {
    src: '/images/soapmaking-essentials-curing.jpeg',
    alt: 'Finished soap bars spaced apart on an open rack to allow air circulation during curing',
    width: 1536,
    height: 1024,
    caption: 'Leave space around curing bars so air can circulate over their surfaces.',
  },
};

const freshStartSageImages = {
  cover: {
    src: '/images/fresh-start-sage-swirl-cover.jpg',
    alt: 'Cream and sage-green soap bars with soft swirls arranged on an ivory tray',
    width: 1536,
    height: 1024,
    caption: 'A visual reference for the cream-and-sage in-the-pot swirl; real bars and patterns vary.',
  },
  prepare: {
    src: '/images/fresh-start-sage-swirl-prepare-mold.jpg',
    alt: 'Measured soapmaking oils, shea butter, scale, and loaf mold arranged on a worktop',
    width: 1536,
    height: 1024,
    caption: 'Set out the measured ingredients and supported mold before mixing.',
  },
  lye: {
    src: '/images/fresh-start-sage-swirl-lye-solution.jpg',
    alt: 'Protective gloves used while slowly adding sodium hydroxide to water in a safe pitcher',
    width: 1536,
    height: 1024,
    caption: 'Always add sodium hydroxide to water, never water to dry sodium hydroxide.',
  },
  emulsify: {
    src: '/images/fresh-start-sage-swirl-emulsify.jpg',
    alt: 'Immersion blender mixing pale soap batter in a stainless-steel pot',
    width: 1536,
    height: 1024,
    caption: 'Use brief submerged pulses and hand stirring to keep the batter fluid.',
  },
  divide: {
    src: '/images/fresh-start-sage-swirl-divide-color.jpg',
    alt: 'Cream soap batter divided between a large pitcher and a smaller pitcher with sage color',
    width: 1536,
    height: 1024,
    caption: 'Keep most of the batter ivory and color about one quarter sage.',
  },
  swirl: {
    src: '/images/fresh-start-sage-swirl-in-pot-swirl.jpg',
    alt: 'A spatula making one broad sweep through sage and ivory soap batter in a pitcher',
    width: 1536,
    height: 1024,
    caption: 'Make one relaxed sweep, stopping while the two colors remain distinct.',
  },
  pour: {
    src: '/images/fresh-start-sage-swirl-pour-mold.jpg',
    alt: 'Sage and ivory marbled soap batter poured into a supported loaf mold',
    width: 1536,
    height: 1024,
    caption: 'Pour steadily along the loaf to carry the marbling through the mold.',
  },
  cut: {
    src: '/images/fresh-start-sage-swirl-cut-bars.jpg',
    alt: 'Gloved hands cutting a firm sage-and-ivory soap loaf into even bars',
    width: 1536,
    height: 1024,
    caption: 'Wait until the loaf is firm enough to release cleanly and cut without smearing.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const januarySkyImages = {
  cover: {
    src: '/images/january-sky-ombre-cover.jpg',
    alt: 'Four layered soap bars shaded from deep blue through lavender to creamy ivory',
    width: 1536,
    height: 1024,
    caption: 'The four-tone January Sky ombré shown in the supplied recipe; actual colors and layers vary.',
  },
  prepare: {
    src: '/images/january-sky-prepare-oils.jpg',
    alt: 'Measured olive oil, coconut oil, shea butter, castor oil, scale, and supported loaf mold arranged on a worktop',
    width: 1536,
    height: 1024,
    caption: 'Measure the oils and set up a level, supported mold before mixing.',
  },
  lye: {
    src: '/images/january-sky-prepare-lye.jpg',
    alt: 'A gloved maker carefully adds sodium hydroxide to water in a heat-resistant pitcher',
    width: 1536,
    height: 1024,
    caption: 'Add sodium hydroxide to water, never water to sodium hydroxide, while wearing full protective gear.',
  },
  colors: {
    src: '/images/january-sky-divide-colors.jpg',
    alt: 'Four soap batter portions prepared in dark blue, medium blue, lavender-blue, and ivory',
    width: 1536,
    height: 1024,
    caption: 'Arrange the four layers from darkest blue to uncolored ivory.',
  },
  darkBase: {
    src: '/images/january-sky-pour-dark-base.jpg',
    alt: 'Dark blue soap batter poured gently into the bottom of a supported loaf mold',
    width: 1536,
    height: 1024,
    caption: 'Start with the darkest blue layer and keep the mold level.',
  },
  gradient: {
    src: '/images/january-sky-layer-gradient.jpg',
    alt: 'A pale blue layer poured over a spatula onto darker blue batter in a loaf mold',
    width: 1536,
    height: 1024,
    caption: 'Pour each new layer low and slowly over the back of a spatula.',
  },
  cut: {
    src: '/images/january-sky-cut-bars.jpg',
    alt: 'Gloved hands cutting a four-color blue, lavender, and ivory soap loaf into bars',
    width: 1536,
    height: 1024,
    caption: 'Once firm, cut across the loaf to reveal the full gradient in each bar.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const midnightResetImages = {
  cover: {
    src: '/images/midnight-reset-charcoal-lavender-cover.jpg',
    alt: 'Finished ivory soap bars with sweeping charcoal and lavender ribbons arranged on a tray',
    width: 1536,
    height: 1024,
    caption: 'Illustrative finished-bar reference; actual patterns, colors, and results vary.',
  },
  colors: {
    src: '/images/midnight-reset-prepare-colors.jpg',
    alt: 'Gloved hands mixing smooth charcoal and lavender color dispersions in reserved olive oil',
    width: 1536,
    height: 1024,
    caption: 'Wet the charcoal and mica in measured portions of the recipe olive oil before adding them to batter.',
  },
  lye: {
    src: '/images/midnight-reset-prepare-lye-and-oils.jpg',
    alt: 'Maker wearing protective gloves slowly adds sodium hydroxide to water in a suitable pitcher',
    width: 1536,
    height: 1024,
    caption: 'Add sodium hydroxide to water, never water to sodium hydroxide, while wearing protective equipment.',
  },
  emulsify: {
    src: '/images/midnight-reset-emulsify-batter.jpg',
    alt: 'Immersion blender mixing fluid soap batter beside charcoal and lavender color portions',
    width: 1536,
    height: 1024,
    caption: 'Use short, submerged blender pulses and hand stirring to reach a stable thin emulsion.',
  },
  divide: {
    src: '/images/midnight-reset-divide-colors.jpg',
    alt: 'Soap batter divided into a large ivory portion, charcoal portion, and smaller lavender portion',
    width: 1536,
    height: 1024,
    caption: 'Keep ivory dominant, with charcoal as the secondary ribbon and lavender as a restrained accent.',
  },
  pour: {
    src: '/images/midnight-reset-pour-bands.jpg',
    alt: 'Ivory, charcoal, and lavender soap batter poured in broad parallel bands into a loaf mold',
    width: 1536,
    height: 1024,
    caption: 'Pour broad ivory bands with narrower charcoal and lavender accents while the batter remains fluid.',
  },
  hanger: {
    src: '/images/midnight-reset-hanger-swirl.jpg',
    alt: 'A fitted hanger tool makes one controlled sweep through charcoal, lavender, and ivory soap batter',
    width: 1536,
    height: 1024,
    caption: 'One slow, fitted hanger-tool movement draws the bands into loose ribbons without repeated stirring.',
  },
  cut: {
    src: '/images/midnight-reset-cut-bars.jpg',
    alt: 'Gloved hands cut a firm loaf into ivory soap bars with charcoal and lavender swirls',
    width: 1536,
    height: 1024,
    caption: 'Once firm, cut across the loaf to reveal the individual ribbon pattern in each bar.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const springMeadowLavenderImages = {
  cover: {
    src: '/images/spring-meadow-lavender-cover.jpg',
    alt: 'Ivory cold-process soap bars with lavender, blush-pink, and sage-green swirl ribbons displayed on a pale tray',
    width: 1536,
    height: 1024,
    caption: 'Spring Meadow combines an ivory base with lilac, blush, and sage ribbons; the pattern varies in every bar.',
  },
  prepare: {
    src: '/images/spring-meadow-lavender-prepare.jpg',
    alt: 'A gloved soapmaker carefully adding sodium hydroxide to water in a compatible pitcher',
    width: 1536,
    height: 1024,
    caption: 'Add sodium hydroxide slowly to water in a stable, compatible vessel while wearing protective equipment.',
  },
  oilsAndColors: {
    src: '/images/spring-meadow-lavender-oils-colors.jpg',
    alt: 'Measured oils, melted coconut oil and shea butter, lavender fragrance, scale, and a supported soap mold arranged for batching',
    width: 1536,
    height: 1024,
    caption: 'Measure the five oils and prepare the mold before combining the cooled lye solution and oils.',
  },
  divide: {
    src: '/images/spring-meadow-lavender-divide.jpg',
    alt: 'Cold-process soap batter separated into ivory, lilac, blush-pink, and sage-green pouring pitchers',
    width: 1536,
    height: 1024,
    caption: 'Keep ivory as the largest portion and prepare three smaller pastel colors for the swirl.',
  },
  swirl: {
    src: '/images/spring-meadow-lavender-swirl.jpg',
    alt: 'A silicone spatula making one broad sweep through pastel soap batter in an ivory base',
    width: 1536,
    height: 1024,
    caption: 'One relaxed sweep draws the separate color pools into ribbons without overmixing.',
  },
  pour: {
    src: '/images/spring-meadow-lavender-pour.jpg',
    alt: 'Pastel ivory, lilac, pink, and sage soap batter being poured in a controlled stream into a loaf mold',
    width: 1536,
    height: 1024,
    caption: 'Pour steadily along the length of the supported mold to carry the ribbons through the loaf.',
  },
  cut: {
    src: '/images/spring-meadow-lavender-cut.jpg',
    alt: 'A soapmaker using a straight cutter to slice a firm pastel-swirl loaf into bars',
    width: 1536,
    height: 1024,
    caption: 'Cut only once the loaf is firm enough to hold its shape; each slice reveals a different swirl.',
  },
  cure: {
    src: '/images/spring-meadow-lavender-cure.jpg',
    alt: 'A cured pastel-swirl soap bar on a draining dish with other bars spaced on a curing rack',
    width: 1536,
    height: 1024,
    caption: 'Leave bars spaced in a dry, airy place for the full cure, then assess the batch before use or gifting.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const blushRibbonLavenderImages = {
  cover: {
    src: '/images/blush-ribbon-lavender-p1.jpeg',
    alt: 'Ivory soap bars with flowing blush-pink ribbons arranged on a pale tray beside lavender sprigs',
    width: 1536,
    height: 1024,
    caption: 'Blush ribbons descend through an ivory base; the lavender scent does not determine the soap color.',
  },
  workspace: {
    src: '/images/blush-ribbon-lavender-p2.jpeg',
    alt: 'Olive oil, solid coconut oil, a supported loaf mold, scale, fragrance, splash goggles, and protective gloves arranged for soapmaking',
    width: 1536,
    height: 1024,
    caption: 'Prepare the ingredients, mold, scale, and suitable protective equipment before starting.',
  },
  lye: {
    src: '/images/blush-ribbon-lavender-p4.jpeg',
    alt: 'A gloved soapmaker slowly adding sodium hydroxide to water in a lye-compatible pitcher',
    width: 1536,
    height: 1024,
    caption: 'Add sodium hydroxide slowly to water in a stable, compatible vessel; never pour water onto dry lye.',
  },
  blend: {
    src: '/images/blush-ribbon-lavender-p5.jpeg',
    alt: 'A protected soapmaker using an immersion blender in an oil-and-lye mixture beside pastel color cups and a supported mold',
    width: 1536,
    height: 1024,
    caption: 'Use short blender pulses and hand stirring to keep the batter fluid for the ribbon design.',
  },
  designGuide: {
    src: '/images/blush-ribbon-lavender-p7.jpeg',
    alt: 'Four-panel guide showing ivory and pink batter portions, an ivory mold pour, pink ribbon pours, and sliced finished soap',
    width: 1254,
    height: 1254,
    caption: 'The visual guide shows the sequence from batter division to pouring and cutting.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const seaGlassSpoonSwirlImages = {
  cover: {
    src: '/images/sea-glass-spoon-swirl-cover.jpeg',
    alt: 'Finished ivory soap bars with flowing sea-glass aqua swirls arranged on a pale tray',
    width: 1536,
    height: 1024,
    caption: 'The finished bars show broad aqua and ivory patches; each cut reveals a different pattern.',
  },
  workspace: {
    src: '/images/sea-glass-spoon-swirl-ingredients-workspace.jpeg',
    alt: 'Olive oil, coconut oil, a supported loaf mold, scale, fragrance, splash goggles, and gloves arranged for soapmaking',
    width: 1536,
    height: 1024,
    caption: 'Prepare the weighed oils, supported mold, scale, and protective equipment before mixing.',
  },
  lye: {
    src: '/images/sea-glass-spoon-swirl-lye-safety.jpeg',
    alt: 'A protected soapmaker slowly adding sodium hydroxide to water in a compatible pitcher',
    width: 1536,
    height: 1024,
    caption: 'Add sodium hydroxide slowly to water in a stable, lye-compatible vessel—never water to dry lye.',
  },
  blending: {
    src: '/images/sea-glass-spoon-swirl-oils-blending.jpeg',
    alt: 'A protected soapmaker blending pale soap batter in a stainless-steel pot beside aqua color cups and a supported loaf mold',
    width: 1536,
    height: 1024,
    caption: 'Use brief submerged pulses and hand stirring to keep the batter workable for spooning.',
  },
  designGuide: {
    src: '/images/sea-glass-spoon-swirl-spoon-swirl-guide.jpeg',
    alt: 'Four-panel guide showing ivory and aqua portions, alternating spoonfuls in a mold, broad patches, and sliced sea-glass soap',
    width: 1254,
    height: 1254,
    caption: 'Follow the four views from divided batter to alternating spoonfuls, broad patches, and the later cut loaf.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const violetTrioImages = {
  cover: {
    src: '/images/violet-trio-lavender-cover.jpeg',
    alt: 'Finished cold-process soap bars with three horizontal layers of deep violet, lilac, and natural ivory',
    width: 1536,
    height: 1024,
    caption: 'The finished bars show the deep-violet, lilac, and ivory layers; colors and edges vary between batches.',
  },
  workspace: {
    src: '/images/violet-trio-lavender-workspace.jpeg',
    alt: 'Olive oil, coconut oil, a supported loaf mold, scale, lavender fragrance, safety goggles, and gloves arranged for soapmaking',
    width: 1536,
    height: 1024,
    caption: 'Gather the weighed oils, supported mold, scale, fragrance, and protective equipment before starting.',
  },
  blending: {
    src: '/images/violet-trio-lavender-blending.jpeg',
    alt: 'A protected soapmaker blending pale soap batter in a stainless-steel pot beside violet and lilac color cups',
    width: 1536,
    height: 1024,
    caption: 'Use short, submerged blender pulses and hand stirring to keep the batter fluid for dividing.',
  },
  layerGuide: {
    src: '/images/violet-trio-lavender-layer-guide.jpeg',
    alt: 'Four-panel guide showing violet, lilac, and ivory batter portions, pouring the bottom and middle layers, and cutting the finished loaf',
    width: 1254,
    height: 1254,
    caption: 'Follow the four views from the three prepared portions to pouring and cutting the later firm loaf.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const firstLightArchImages = {
  cover: {
    src: '/images/first-light-arch-cover.jpeg',
    alt: 'Apricot-colored cold-process soap bars with cream half-round sunrise inserts rising from the bottom edge',
    width: 1536,
    height: 1024,
    caption: 'First Light Arch uses one cream half-round insert inside each apricot-colored bar; the photo is a visual reference.',
  },
  workspace: {
    src: '/images/first-light-workspace.jpeg',
    alt: 'Supported loaf mold, half-round insert channel, soapmaking tools, protective gear, scales, and finished apricot-and-cream bars arranged on a worktop',
    width: 1536,
    height: 1024,
    caption: 'Check the actual mold dimensions, supports, tool compatibility, and protective equipment before either session.',
  },
  mixingRoutine: {
    src: '/images/first-light-mixing-routine.jpeg',
    alt: 'Two-panel illustration showing sodium hydroxide being added to water and an immersion blender mixing soap batter',
    width: 1774,
    height: 887,
    caption: 'Add sodium hydroxide to water, then emulsify the oils and cooled solution with the blender bell submerged.',
  },
  insertMold: {
    src: '/images/first-light-insert-mold.jpeg',
    alt: 'Two-panel illustration showing unscented cream soap poured into a supported half-round channel and the firm insert released',
    width: 1254,
    height: 1254,
    caption: 'Make the cream insert first, allow it to firm, then release and dry-fit the half-round rod.',
  },
  archPlacement: {
    src: '/images/first-light-arch-placement.jpeg',
    alt: 'Two-panel illustration showing a cream half-round insert anchored flat-side down and apricot batter poured along both sides',
    width: 1774,
    height: 887,
    caption: 'Seat the insert flat-side down on a thin film of batter and keep the gaps even on both sides.',
  },
  fillAndCut: {
    src: '/images/first-light-fill-and-cut.jpeg',
    alt: 'Two-panel illustration showing apricot batter covering the insert and a firm loaf being cut crosswise into bars',
    width: 1774,
    height: 887,
    caption: 'Pour low over a spatula to cover the insert; cut the loaf only after it is firm enough to release cleanly.',
  },
  curing: {
    src: '/images/first-light-curing.jpeg',
    alt: 'Apricot-colored soap bars with cream sunrise inserts spaced out for curing, one loosely wrapped with a paper band',
    width: 1536,
    height: 1024,
    caption: 'Keep the insert visible when wrapping, and cure the bars with space for airflow before assessing them.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const cleanSlateImages = {
  cover: {
    src: '/images/clean-slate-cover.jpeg',
    alt: 'Finished warm-gray and natural-ivory soap bars with a crisp diagonal division',
    width: 1536,
    height: 1024,
    caption: 'Clean Slate pairs a warm-gray diagonal layer with the natural ivory color of the soap base.',
  },
  safetyKit: {
    src: '/images/clean-slate-safety-kit.jpeg',
    alt: 'Splash goggles, protective gloves, apron, and closed shoes arranged before soapmaking',
    width: 1800,
    height: 600,
    caption: 'Prepare splash goggles, compatible gloves, protective clothing, and closed shoes before handling NaOH.',
  },
  lyeSolution: {
    src: '/images/clean-slate-lye-solution.jpeg',
    alt: 'A protected soapmaker slowly adding sodium hydroxide to water in a compatible vessel',
    width: 1536,
    height: 1024,
    caption: 'Add sodium hydroxide to measured water in a stable, compatible vessel—never water to dry NaOH.',
  },
  emulsify: {
    src: '/images/clean-slate-emulsify-batter.jpeg',
    alt: 'A protected soapmaker blending pale soap batter beside a gray color portion and loaf mold',
    width: 1536,
    height: 1024,
    caption: 'Alternate short, submerged blender pulses with hand stirring until the emulsion stays uniform.',
  },
  grayPour: {
    src: '/images/clean-slate-pour-gray-layer.jpeg',
    alt: 'Gray soap batter being poured into a loaf mold tilted securely across its width',
    width: 1536,
    height: 1024,
    caption: 'Pour the gray portion into the supported mold while it is tilted across its width.',
  },
  levelGray: {
    src: '/images/clean-slate-level-gray-layer.jpeg',
    alt: 'A soapmaker checking the gray layer in a supported loaf mold before leveling it',
    width: 1536,
    height: 1024,
    caption: 'Wait until the gray layer holds its slope, then level the supported mold and check that the layer stays in place.',
  },
  ivoryPour: {
    src: '/images/clean-slate-pour-ivory-layer.jpeg',
    alt: 'Natural ivory soap batter gently poured over a spatula onto the gray layer',
    width: 1536,
    height: 1024,
    caption: 'Deflect the ivory batter over a broad spatula so it spreads gently over the gray layer.',
  },
  cutAndCure: {
    src: '/images/clean-slate-cut-and-cure.jpeg',
    alt: 'A soapmaker cutting a cured warm-gray and ivory diagonal-layer loaf into bars',
    width: 1536,
    height: 1024,
    caption: 'Cut the firm loaf crosswise to reveal the diagonal, then cure the bars with airflow.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

const citrusConfettiImages = {
  cover: {
    src: '/images/citrus-confetti-cover.jpeg',
    alt: 'Cream soap bars with small orange, yellow, and coral soap pieces distributed through each bar',
    width: 1536,
    height: 1024,
    caption: 'Citrus Confetti uses prepared soap pieces for color; the bars shown are an illustrative reference.',
  },
  safetyAndMolds: {
    src: '/images/citrus-confetti-safety-and-molds.jpeg',
    alt: 'Splash goggles, alkali-resistant gloves, protective clothing, and closed shoes arranged for soapmaking',
    width: 1800,
    height: 600,
    caption: 'Wear suitable eye, hand, and skin protection, and use supported molds sized for each batch.',
  },
  prepareColors: {
    src: '/images/citrus-confetti-prepare-colors.jpeg',
    alt: 'Three separate soap colors—orange, yellow, and coral—prepared as firm rectangular slabs',
    width: 1254,
    height: 1254,
    caption: 'Make and identify the three colored soaps separately, then allow them to firm before chopping.',
  },
  chopEmbeds: {
    src: '/images/citrus-confetti-chop-embeds.jpeg',
    alt: 'Firm orange, yellow, and coral soap slabs being cut into small confetti-sized pieces',
    width: 1536,
    height: 1024,
    caption: 'Cut firm soap into small, even pieces with a dedicated board and a smooth cutter.',
  },
  mixBase: {
    src: '/images/citrus-confetti-mix-base.jpeg',
    alt: 'A soapmaker in splash goggles and gloves adds sodium hydroxide to water, then blends oils and lye solution',
    width: 1254,
    height: 1254,
    caption: 'For each batch, add sodium hydroxide to water, then blend the cooled solution with the measured oils.',
  },
  foldAndFill: {
    src: '/images/citrus-confetti-fold-and-fill.jpeg',
    alt: 'Orange, yellow, and coral soap pieces folded into ivory batter before the mixture is scooped into a loaf mold',
    width: 1254,
    height: 1254,
    caption: 'Fold the prepared pieces into medium-trace batter by hand, then fill the supported mold in sections.',
  },
  cutAndCure: {
    src: '/images/citrus-confetti-cut-and-cure.jpeg',
    alt: 'A firm confetti soap loaf being cut into bars beside finished cream bars with colorful embeds',
    width: 1254,
    height: 1254,
    caption: 'Cut only after the loaf is firm, then cure the bars from the main pour with airflow.',
  },
} satisfies Record<string, PublishedSoapmakingImage>;

// Add owner-written, reviewed content here. Rebuild and redeploy to publish.
// Keep external-source posts to SoapSpice-written summaries and citations.
export const publishedSoapmakingPosts: PublishedSoapmakingPost[] = [
  {
    slug: 'beginner-cold-process-soap-recipe',
    title: 'Beginner Cold Process Soap Recipe for Firm, Bubbly Bars',
    seoTitle: 'Beginner Cold Process Soap Recipe | SoapSpice',
    seoDescription: 'Try a beginner cold-process soap recipe with olive, palm, coconut, and castor oils, exact NaOH and water weights, safety guidance, and a simple swirl.',
    kind: 'recipe',
    excerpt: 'Try a beginner cold-process soap recipe with olive, palm, coconut, and castor oils, exact NaOH and water weights, safety guidance, and a simple swirl.',
    publishedAt: '2026-11-16',
    author: 'SoapSpice',
    image: {
      src: '/images/beginner-cold-process-soap-swirl.webp',
      alt: 'Two AI-generated views of cream soap bars with sea-green and coral swirls',
      width: 1400,
      height: 700,
      caption: 'AI-generated illustrations show the intended color palette and swirl; real results vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'Calculator-checked for the listed oils and settings, but not physically batch-tested. Verify supplier SAP values, oil types, NaOH purity, and all weights before making.',
      formula: [
        { name: 'Olive oil', amount: '200 g', oilShare: '40%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '70.66 g', note: 'Amount assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.95 g' },
        { name: 'Sea-green mica (optional swirl)', amount: 'About ⅛ tsp', note: 'Use a colorant rated by its supplier for cold-process soap.' },
        { name: 'Coral-pink mica (optional swirl)', amount: 'About ⅛ tsp', note: 'Use a colorant rated by its supplier for cold-process soap.' },
      ],
      notes: [
        'Reserve about 1 teaspoon of the measured olive oil for each mica dispersion; do not add this oil on top of the 200 g.',
        'SoapSpice estimates the distilled water at roughly 22% of the full batch weight for this calculator setup. This is a baseline, not an ideal amount for every formula or process.',
      ],
    },
    body: [
      {
        heading: 'What this recipe makes',
        paragraphs: [
          'This unscented cold-process batch uses 500 g of oils and is planned to yield about 6–8 bars, depending on cut size. Olive oil contributes a creamier lather, coconut oil brings quick bubbles, palm oil helps the bar hold its shape, and a small amount of castor oil helps support lasting lather.',
          'The optional sea-green and coral-pink swirl uses two small portions of colored batter. The color illustration above is AI-generated and shows an intended look; real soap colors and swirls vary.',
        ],
      },
      {
        heading: 'Check the formula before weighing',
        paragraphs: [
          'The listed sodium hydroxide amount is calculated for a 5% superfat and assumes 100% NaOH purity. The water amount follows SoapSpice’s disclosed cold-process baseline. Recalculate if you change the oil weights, oils, superfat, or liquid setting.',
        ],
        bullets: [
          'Select regular palm oil and 76° coconut oil. Palm kernel oil and fractionated coconut oil use different SAP values.',
          'Check the SAP references and NaOH purity against your suppliers’ specifications before making the batch.',
          'Weigh every ingredient with a suitable digital scale. Do not substitute volume measures for the oil, NaOH, or water weights.',
        ],
      },
      {
        heading: 'Tools and lye safety',
        paragraphs: [
          'Prepare a digital scale that reads to 0.01 g for the NaOH amount, a thermometer, stick blender, silicone spatula, two small mixing cups, stainless-steel pot, lye-safe heat-resistant plastic pitcher, approximately 800 mL silicone loaf mold, and a soap cutter or straight knife.',
          'Before handling sodium hydroxide (NaOH, commonly called lye) or raw soap batter, put on splash goggles, chemical-resistant gloves, and long sleeves. Work with good ventilation, keep children and pets away, and use dedicated soapmaking equipment.',
        ],
        bullets: [
          'Use stainless steel or lye-rated heat-resistant plastic for the NaOH setup. Keep glass and aluminum out of it.',
          'Always add sodium hydroxide slowly to the water while stirring—never pour water onto dry NaOH. Avoid breathing the rising vapors.',
          'Follow supplier handling instructions and keep the NaOH and raw batter away from skin and eyes.',
        ],
      },
      {
        heading: 'Make the soap, step by step',
        paragraphs: ['Gather the equipment and ingredients first, then work carefully through each stage in order.'],
        steps: [
          'Prepare the mold and colorants. Set the mold on a level surface. Weigh ingredients separately. Reserve about 1 teaspoon of the measured olive oil for each mica color, then mix each color until smooth.',
          'Mix the NaOH solution. Slowly sprinkle the weighed NaOH into the distilled water while gently stirring. Keep your face away from vapors. Once dissolved, leave the solution to cool in a secure, ventilated place.',
          'Melt and combine the oils. Mix the palm oil thoroughly before measuring, especially if it came from a bulk container. Gently melt the palm and coconut oils; use a warm-water bath if needed and avoid overheating. Add the castor oil and remaining olive oil.',
          'Bring the oil blend and NaOH solution to roughly 100–110°F (38–43°C), with the oils fully liquid.',
          'Blend to light trace. Carefully pour the NaOH solution into the oils. Keep the stick-blender head submerged and alternate short pulses with hand stirring. Stop when the batter is uniform and a drizzle briefly leaves a faint line on the surface.',
          'Make the optional swirl. Divide about one-quarter of the batter between two small pitchers, leaving about three-quarters plain. Stir one mica dispersion into each pitcher. Pour the colored batter into opposite sides of the main pot, make one slow sweep with a spatula, then pour into the mold.',
          'Unmold and cut. Leave the loaf undisturbed and check it after 24–48 hours. Wearing gloves, ease back one side of the mold. If the loaf releases cleanly and holds its shape, unmold and slice; if it sticks or dents, leave it another day and check again.',
          'Cure for 4–6 weeks. Space bars apart on a rack in a dry place with airflow, away from direct sunlight. Let each bar dry between uses on a draining soap dish.',
        ],
      },
      {
        heading: 'Simple variations and scaling',
        paragraphs: [
          'To make the soap without a swirl, omit the mica and add all the oils to the main pot. Keep the formula’s NaOH and distilled-water amounts only for this exact oil blend and batch size.',
          'For a different mold or batch size, keep the oil proportions at 40% olive, 30% palm, 25% coconut, and 5% castor, then enter the new oil weights in the SoapSpice calculator to calculate fresh NaOH and liquid amounts. Do not scale the listed NaOH by guesswork.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'Why can this bar feel firm and bubbly? Palm oil contributes to bar firmness, coconut oil contributes quick bubbles, and a small amount of castor oil helps support the lather. A full cure also helps the bars firm up.',
          'Is fragrance included? No. This recipe is unscented, so there is no fragrance amount to weigh.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 200 g', searchTerm: 'olive oil for cold process soap making', note: 'Regular olive oil; weigh 200 g.' },
      { id: 'palm-oil', name: 'Palm oil · 150 g', searchTerm: 'regular palm oil soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil for soap making', note: 'Use 76° coconut oil, not fractionated coconut oil.' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 70.66 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Confirm purity and supplier safety information; the formula assumes 100% NaOH.' },
      { id: 'distilled-water', name: 'Distilled water · 160.95 g', searchTerm: 'distilled water soap making' },
      { id: 'sea-green-mica', name: 'Sea-green mica · about ⅛ tsp', searchTerm: 'sea green mica cold process soap colorant', note: 'Optional. Check that the supplier rates it for cold-process soap.' },
      { id: 'coral-pink-mica', name: 'Coral-pink mica · about ⅛ tsp', searchTerm: 'coral pink mica cold process soap colorant', note: 'Optional. Check that the supplier rates it for cold-process soap.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale', searchTerm: 'digital soap making scale 0.01 g', note: 'Readability suitable for weighing the NaOH amount.' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'soap making thermometer' },
      { id: 'stick-blender', name: 'Stick blender', searchTerm: 'stainless steel immersion blender soap making' },
      { id: 'silicone-spatula', name: 'Silicone spatula', searchTerm: 'silicone spatula soap making' },
      { id: 'mixing-cups', name: 'Two small mixing cups', searchTerm: 'small measuring cups for soap making colorants' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-safe heat-resistant pitcher', searchTerm: 'heat resistant lye safe plastic pitcher soap making' },
      { id: 'loaf-mold', name: 'Silicone loaf mold · about 800 mL', searchTerm: '800 ml silicone loaf mold cold process soap' },
      { id: 'soap-cutter', name: 'Soap cutter or straight knife', searchTerm: 'soap loaf cutter straight knife soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'long-sleeves', name: 'Long sleeves', searchTerm: 'protective long sleeve work shirt' },
    ],
  },
  {
    slug: 'one-oil-olive-oil-castile-soap',
    title: 'One-Oil Olive Oil Soap Recipe (Castile Soap)',
    seoTitle: 'Olive Oil Castile Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make unscented cold-process Castile soap with one oil. This 500 g olive oil recipe includes calculator-checked NaOH and water weights, six steps, and lye safety.',
    kind: 'recipe',
    excerpt: 'A simple unscented cold-process bar made with 500 g of plain olive oil, sodium hydroxide, and distilled water, with clear safety notes and six steps.',
    publishedAt: '2026-11-16',
    author: 'SoapSpice',
    image: {
      src: '/images/olive-oil-castile-soap-curing-ai.jpeg',
      alt: 'AI-generated illustration of pale olive-oil soap bars spaced on a curing rack',
      width: 505,
      height: 508,
      caption: 'AI-generated illustration of cut bars curing on a rack; actual soap color, texture, and cure vary.',
    },
    recipeDetails: {
      yield: 'One 500 g oil batch',
      oilWeight: '500 g',
      superfat: '5%',
      cure: 'About 6 months',
      scent: 'Unscented',
      validationNote: 'The NaOH amount matches 500 g of regular olive oil at SoapSpice’s current 0.135 SAP reference and 5% superfat, assuming 100% NaOH purity. Calculator-checked, not physically batch-tested; verify the oil grade, supplier SAP, NaOH purity, and weights before making.',
      formula: [
        { name: 'Plain olive oil', amount: '500 g', oilShare: '100%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '64.13 g', note: 'Assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '159.11 g', note: 'SoapSpice’s 22% complete-batch estimate.' },
      ],
      notes: [
        'Use plain regular olive oil. Pomace and other grades may use different SAP references, so select the matching calculator entry.',
        'The water amount is SoapSpice’s disclosed starting baseline, not an ideal amount for every formula or process.',
      ],
    },
    body: [
      {
        heading: 'A simple Castile bar with one oil',
        paragraphs: [
          'This SoapSpice recipe keeps the oil blend simple: olive oil is the only base oil. It makes an unscented, uncolored cold-process bar, so you can focus on the basic process without fragrance or optional additives.',
          'Olive-oil batter can take longer to reach trace than some blends. Give it time, keep the stick blender submerged, and use short pulses with hand stirring between them.',
        ],
      },
      {
        heading: 'Check the formula in the calculator',
        paragraphs: [
          'The listed NaOH amount uses the calculator’s regular olive-oil SAP reference, a 5% superfat, and the assumption that the NaOH is 100% pure. The distilled-water amount follows SoapSpice’s disclosed estimate of about 22% of the complete pre-saponification batch.',
        ],
        bullets: [
          'Choose grams (g) and add 500 g of plain regular olive oil.',
          'Set superfat to 5%, choose distilled water, and leave fragrance off.',
          'Validate the formula. If you change the oil grade, batch size, or settings, use the newly calculated weights instead.',
        ],
      },
      {
        heading: 'Gather equipment and prepare safely',
        paragraphs: [
          'Set out a digital scale readable to 0.01 g, a thermometer, a stainless-steel mixing bowl, a lye-rated heat-resistant plastic pitcher, an immersion blender, a spatula, and a silicone loaf mold.',
          'Wear splash goggles, chemical-resistant gloves, and long sleeves. Work with good ventilation, away from children and pets. Use stainless steel or lye-rated plastic for NaOH contact; do not use glass or aluminum. Long sleeves can be clothing you already own.',
        ],
        bullets: [
          'Keep the NaOH dry until you are ready to weigh and mix it.',
          'Always add NaOH slowly to the distilled water while stirring—never pour water onto dry NaOH. Keep your face back from the solution and let it cool in a secure, ventilated place.',
          'Follow the NaOH supplier’s handling instructions and keep the solution and raw batter away from skin and eyes.',
        ],
      },
      {
        heading: 'Make olive oil soap in six steps',
        paragraphs: ['Gather everything first and work through these stages in order. Do not leave NaOH or raw soap batter unattended.'],
        steps: [
          {
            text: 'Weigh the olive oil, distilled water, and NaOH separately. Tare the scale with each empty container. Put on splash goggles, gloves, and long sleeves before opening the NaOH.',
            images: [{
              src: '/images/olive-castile-step-weigh-ingredients.jpg',
              alt: 'Olive oil, a scale, water, and a loaf mold arranged for weighing soap ingredients',
              width: 506,
              height: 506,
              caption: 'AI-generated guide illustration: weigh the oil, water, and sodium hydroxide separately.',
            }],
          },
          {
            text: 'Set the lye-safe pitcher on a stable surface. Slowly add the NaOH to the distilled water while stirring. Keep your face back, then leave the solution to cool in a secure, ventilated spot.',
            images: [{
              src: '/images/olive-castile-step-mix-lye-solution.jpg',
              alt: 'Gloved hands slowly adding sodium hydroxide to water in a heat-resistant pitcher',
              width: 506,
              height: 506,
              caption: 'AI-generated guide illustration: add sodium hydroxide to water, never water to sodium hydroxide.',
            }],
          },
          {
            text: 'Once the solution is about 100–110°F (38–43°C), gently warm the olive oil to a similar temperature if needed. Carefully pour the solution into the oil. Keep the blender head submerged and alternate short pulses with hand stirring until a drizzle briefly leaves a faint line.',
            images: [{
              src: '/images/olive-castile-step-blend-trace.jpg',
              alt: 'An immersion blender mixing soap batter in a stainless-steel bowl',
              width: 505,
              height: 506,
              caption: 'AI-generated guide illustration: blend until the batter reaches a uniform light trace.',
            }],
          },
          {
            text: 'Pour the batter into a silicone loaf mold on a flat, level surface. Leave it undisturbed in a secure place while it firms.',
            images: [{
              src: '/images/olive-castile-step-pour-mold.jpg',
              alt: 'Soap batter being poured into a green silicone loaf mold',
              width: 506,
              height: 508,
              caption: 'AI-generated guide illustration: pour the batter into a level loaf mold.',
            }],
          },
          {
            text: 'Check the loaf after about 48 hours. Wearing gloves, gently peel back the mold. If the loaf dents or sticks, wait another day; slice once it releases cleanly and holds its shape.',
            images: [{
              src: '/images/olive-castile-step-unmold-slice.jpg',
              alt: 'A firm olive-oil soap loaf being cut into bars with a wire cutter',
              width: 506,
              height: 508,
              caption: 'AI-generated guide illustration: unmold and slice once the loaf holds its shape.',
            }],
          },
          {
            text: 'Place the bars apart on a rack in a dry, airy place away from direct sunlight. Allow about six months of cure for a firmer, longer-lasting Castile bar; humid conditions need plenty of airflow.',
            images: [{
              src: '/images/olive-castile-step-cure-rack.jpg',
              alt: 'Three pale Castile soap bars spaced on a wire curing rack',
              width: 505,
              height: 508,
              caption: 'AI-generated guide illustration: leave air space around bars as they cure.',
            }],
          },
        ],
      },
      {
        heading: 'Give Castile soap a long cure',
        paragraphs: [
          'Olive-oil-only bars can feel soft when first unmolded. Space them apart on a rack and keep air moving around each bar while they cure for about six months. A dry location out of direct sunlight helps the bars cure evenly.',
          'The illustrations in the supplied guide are AI-generated. They show example stages only; they are not photographs of a batch made from this formula.',
        ],
      },
      {
        heading: 'Common questions',
        paragraphs: [
          'Is this recipe scented or colored? No. It intentionally uses no fragrance or colorant, so neither needs to be purchased for this batch.',
          'Can I substitute olive pomace oil? Do not assume the same lye amount. Pomace and other grades can use different SAP references; choose the matching oil in SoapSpice and validate the formula again.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Plain olive oil · 500 g', searchTerm: 'plain regular olive oil for cold process soap making', note: 'Use plain regular olive oil and weigh 500 g.' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 64.13 g', searchTerm: 'sodium hydroxide lye beads soap making', note: 'The calculation assumes 100% NaOH purity; follow supplier safety instructions.' },
      { id: 'distilled-water', name: 'Distilled water · 159.11 g', searchTerm: 'distilled water for soap making' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale · 0.01 g readability', searchTerm: 'digital scale 0.01 g soap making NaOH' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'mixing-bowl', name: 'Stainless-steel mixing bowl', searchTerm: 'stainless steel mixing bowl soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated heat-resistant pitcher', searchTerm: 'lye safe heat resistant plastic pitcher soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'spatula', name: 'Spatula', searchTerm: 'silicone spatula soap making' },
      { id: 'loaf-mold', name: 'Silicone loaf mold', searchTerm: 'silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
    ],
  },
  {
    slug: 'lavender-drop-swirl-cold-process-soap',
    title: 'Lavender Drop Swirl Cold-Process Soap Recipe',
    seoTitle: 'Lavender Drop Swirl Soap Recipe | SoapSpice',
    seoDescription: 'Make a lavender drop swirl cold-process soap recipe with a 500 g oil batch, calculator-set fragrance amount, clear swirl steps, and lye safety guidance.',
    kind: 'recipe',
    excerpt: 'Deep plum and soft lilac ribbons fall through a cream-colored base in this lavender-scented cold-process soap. Every slice gets its own drop-swirl pattern.',
    publishedAt: '2026-11-17',
    author: 'SoapSpice',
    image: {
      src: '/images/lavender-drop-swirl.jpeg',
      alt: 'Cream-colored soap bars with deep plum and soft lilac drop swirls',
      width: 1536,
      height: 1024,
      caption: 'Illustrative image supplied with the SoapSpice recipe; actual soap colors and swirl patterns vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Lavender fragrance oil, weighed from calculator results',
      validationNote: 'The NaOH amount is calculator-checked for this 500 g oil blend at 5% superfat and assumes 100% NaOH purity. The listed water is the calculator baseline with fragrance off; selecting a fragrance changes the water estimate. Choose the exact fragrance and strength in the calculator, then verify its supplier usage limit and all material specifications.',
      formula: [
        { name: 'Olive oil', amount: '200 g', oilShare: '40%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '70.66 g', note: 'Amount assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.95 g', note: 'Calculator baseline with fragrance off; use the validated scented result if fragrance is selected.' },
        { name: 'Lavender fragrance oil', amount: 'Use the final calculator amount', note: 'Choose the exact supplier product and check its usage limit and handling notes.' },
        { name: 'Lilac and deep-plum mica', amount: 'About ⅛ tsp each', note: 'Optional; use colorants rated for cold-process soap and stay within supplier rates for each colored portion.' },
      ],
      notes: [
        'Reserve about 1 teaspoon of the measured olive oil for each mica dispersion; do not add this oil on top of the 200 g.',
        'SoapSpice’s light, medium, and strong fragrance levels are general scent guides, not IFRA maximums. Follow the exact fragrance supplier’s safe-use limit.',
      ],
    },
    body: [
      {
        heading: 'What makes the lavender drop swirl?',
        paragraphs: [
          'This cold-process loaf starts with a cream-colored soap base. Two small portions are colored lilac and deep plum, then poured into the mold from different heights: the higher stream pushes deeper into the batter, while the lower stream leaves a shallower ribbon.',
          'The finished pattern varies with batter thickness, pouring speed, and the way the colored streams move through the loaf. Prepare the colors and mold before blending so the batter stays fluid enough to pour.',
        ],
      },
      {
        heading: 'Set the fragrance amount in the calculator',
        paragraphs: [
          'This recipe provides a 500 g oil blend and a 5% superfat. Its listed 70.66 g NaOH and 160.95 g distilled water are the calculator results with fragrance off. The calculator’s water estimate changes when fragrance is selected, while the NaOH amount remains the same for this oil blend and setting.',
        ],
        bullets: [
          'Choose grams and enter 200 g olive oil, 150 g regular palm oil, 125 g 76° coconut oil, and 25 g castor oil.',
          'Set superfat to 5%, choose distilled water, add the exact lavender fragrance product you plan to use, and select light, medium, or strong.',
          'Check the fragrance supplier’s safe-use rate for cold-process, rinse-off soap. The calculator strength guide is not a substitute for that limit.',
          'Validate the formula and use the displayed NaOH, water, and fragrance weights. Recalculate if you change an oil, weight, or setting.',
        ],
      },
      {
        heading: 'Equipment and lye safety',
        paragraphs: [
          'Gather a scale readable to 0.01 g, thermometer, stick blender, stainless-steel pot, lye-rated heat-resistant plastic pitcher, two spouted pouring cups, silicone spatula, and a silicone loaf mold with enough room for the batter.',
          'Wear splash goggles, chemical-resistant gloves, and long sleeves. Work with good ventilation and keep children and pets out of the work area. Use stainless steel or lye-rated plastic for NaOH contact; keep glass and aluminum out of the lye setup.',
        ],
        bullets: [
          'Weigh every ingredient; do not substitute volume measures for the oils, NaOH, water, or fragrance.',
          'Slowly add NaOH to the distilled water while stirring—never pour water onto dry NaOH. Keep your face away from vapors and let the solution cool in a secure, ventilated place.',
          'Follow the NaOH and fragrance suppliers’ handling instructions, and keep lye solution and raw batter away from skin and eyes.',
        ],
      },
      {
        heading: 'Make the lavender drop swirl',
        paragraphs: ['Set out the mold, prepared colors, and measured fragrance before you begin. Work carefully through each stage in order.'],
        steps: [
          {
            text: 'Set the loaf mold on a level surface. Mix each mica separately with about 1 teaspoon of olive oil reserved from the measured 200 g. Weigh the final calculator fragrance amount into a separate cup.',
            images: [{
              src: '/images/lavender-drop-step-prepare-colorants.jpg',
              alt: 'Lilac and plum mica being mixed beside a purple silicone loaf mold',
              width: 617,
              height: 617,
              caption: 'Guide illustration from the supplied recipe: prepare the mold and both mica colors.',
            }],
          },
          {
            text: 'Slowly sprinkle the weighed NaOH into the distilled water while gently stirring. Keep your face back from the rising vapors, then leave the solution to cool in a secure, ventilated area.',
            images: [{
              src: '/images/lavender-drop-step-mix-lye-solution.jpg',
              alt: 'Gloved hands adding sodium hydroxide to distilled water in a lye-safe pitcher',
              width: 617,
              height: 617,
              caption: 'Guide illustration from the supplied recipe: add sodium hydroxide to water and let it cool safely.',
            }],
          },
          {
            text: 'If using bulk palm oil, melt and stir it thoroughly before weighing. Melt the palm and coconut oils, then stir in the castor oil and remaining olive oil. Aim for roughly 100–110°F (38–43°C) for both oils and lye solution, with the oils fully liquid.',
            images: [{
              src: '/images/lavender-drop-step-combine-oils.jpg',
              alt: 'Measured soapmaking oils being poured into a stainless-steel pot',
              width: 617,
              height: 617,
              caption: 'Guide illustration from the supplied recipe: combine the measured oils.',
            }],
          },
          {
            text: 'Pour the lye solution into the oils. Use short stick-blender pulses and hand stirring until the batter is uniformly emulsified and still fluid at light trace. Stir in the fragrance by hand, following the supplier’s acceleration guidance.',
            images: [{
              src: '/images/lavender-drop-step-blend-fragrance.jpg',
              alt: 'A stick blender mixing cream-colored soap batter in a stainless-steel pot',
              width: 617,
              height: 617,
              caption: 'Guide illustration from the supplied recipe: blend to light trace, then stir in fragrance.',
            }],
          },
          {
            text: 'Pour about 100 g of batter into each spouted cup. Mix lilac into one and deep plum into the other. Pour the remaining cream-colored batter into the loaf mold.',
            images: [{
              src: '/images/lavender-drop-step-divide-color.jpg',
              alt: 'Lilac and deep-plum soap batter in separate cups beside a loaf mold',
              width: 617,
              height: 617,
              caption: 'Guide illustration from the supplied recipe: color two portions and keep the rest cream.',
            }],
          },
          {
            text: 'Pour a thin plum stream along the loaf from several inches above the surface to push it deeper. Pour the lilac stream closer to the surface for a shallower ribbon. Repeat along different parts of the mold. Use remaining colored batter for a few lines on top, then lightly draw a skewer through the surface.',
            images: [{
              src: '/images/lavender-drop-step-pour-swirl.jpg',
              alt: 'A thin plum stream creating a drop swirl in a cream soap loaf',
              width: 617,
              height: 617,
              caption: 'Guide illustration from the supplied recipe: pour the colored streams at different heights.',
            }],
          },
          {
            text: 'Check the loaf after 24–48 hours. With gloves on, unmold and slice when it releases cleanly and holds its shape. If it dents easily, check it again the next day. Space the bars on a rack in a dry, ventilated spot out of direct sun for a 4–6 week cure.',
            images: [
              {
                src: '/images/lavender-drop-step-cut-bars.jpg',
                alt: 'A firm lavender drop-swirl soap loaf being cut into bars',
                width: 617,
                height: 617,
                caption: 'Guide illustration from the supplied recipe: slice the loaf once it holds its shape.',
              },
              {
                src: '/images/lavender-drop-step-cure-rack.jpg',
                alt: 'Lavender drop-swirl soap bars spaced on a wire curing rack',
                width: 617,
                height: 617,
                caption: 'Guide illustration from the supplied recipe: leave airflow around curing bars.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Troubleshoot the swirl',
        paragraphs: [
          'If the colored swirl sits mostly on top, the batter may have thickened before pouring. Use short blender pulses, stop at a fluid light trace, and have the two colored portions ready before you start. A slightly higher pour can help a stream sink while the base is still fluid.',
          'Lavender fragrance oils can differ in acceleration and discoloration. Check the exact supplier product notes and prepare your colors before adding fragrance so you can pour promptly if the batter thickens.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 200 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve about 1 teaspoon each for the two mica dispersions.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for soap making', note: 'Do not substitute palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 70.66 g', searchTerm: 'sodium hydroxide lye soap making', note: 'The formula assumes 100% NaOH purity; confirm the supplier specification.' },
      { id: 'distilled-water', name: 'Distilled water · 160.95 g baseline', searchTerm: 'distilled water for soap making', note: 'Use the final validated water result when fragrance is selected.' },
      { id: 'lavender-fragrance-oil', name: 'Lavender fragrance oil', searchTerm: 'lavender fragrance oil cold process soap', note: 'Use the calculator amount for the exact product and follow its supplier usage limit.' },
      { id: 'lilac-mica', name: 'Lilac mica · about ⅛ tsp', searchTerm: 'lilac mica cold process soap colorant', note: 'Optional; check supplier rates for the colored portion.' },
      { id: 'deep-plum-mica', name: 'Deep-plum mica · about ⅛ tsp', searchTerm: 'deep plum mica cold process soap colorant', note: 'Optional; check supplier rates for the colored portion.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale · 0.01 g readability', searchTerm: 'digital scale 0.01 g soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stick-blender', name: 'Stick blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated heat-resistant pitcher', searchTerm: 'lye safe heat resistant plastic pitcher soap making' },
      { id: 'spouted-cups', name: 'Two spouted pouring cups', searchTerm: 'spouted pouring cups soap making swirl' },
      { id: 'silicone-spatula', name: 'Silicone spatula', searchTerm: 'silicone spatula soap making' },
      { id: 'loaf-mold', name: 'Silicone loaf mold', searchTerm: 'silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
    ],
  },
  {
    slug: 'caribbean-sunset-layered-cold-process-soap',
    title: 'Caribbean Sunset Layered Cold-Process Soap Recipe',
    seoTitle: 'Caribbean Sunset Layered Soap Recipe | SoapSpice',
    seoDescription: 'Make Caribbean sunset layered cold-process soap with 500 g of oils, coral and gold mica, exact NaOH and water weights, lye safety, and seven clear steps.',
    kind: 'recipe',
    excerpt: 'Build three distinct bands of coral, golden yellow, and creamy soap with this unscented 500 g cold-process recipe and gentle spoon-pour technique.',
    publishedAt: '2026-11-19',
    author: 'SoapSpice',
    image: {
      src: '/images/caribbean-sunset-layered-soap.jpg',
      alt: 'Illustration of three soap bars with coral-pink, golden-yellow, and creamy layered colors',
      width: 1536,
      height: 1024,
      caption: 'Illustrative recipe artwork; the colors and shape of each real batch will vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'This is a SoapSpice planning formula calculated with the current oil SAP references at 5% superfat and the assumption of 100% NaOH purity. Confirm oil types and supplier specifications, then validate the final batch in the calculator before weighing.',
      formula: [
        { name: 'Olive oil', amount: '200 g', oilShare: '40%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '70.66 g', note: 'Assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.95 g', note: 'SoapSpice’s disclosed 22% complete-batch water baseline for this unscented setup.' },
        { name: 'Coral-pink mica', amount: 'About ¼ tsp', note: 'Optional color layer; check the supplier’s recommended rate for roughly 240 g of batter.' },
        { name: 'Golden-yellow mica', amount: 'About ¼ tsp', note: 'Optional color layer; check the supplier’s recommended rate for roughly 240 g of batter.' },
      ],
      notes: [
        'Disperse each mica in about 1 teaspoon of olive oil taken from the measured 200 g; do not add extra oil to the formula.',
        'The water amount is a disclosed starting baseline, not an ideal amount for every formula or process. Recalculate if you change the oils, weights, or settings.',
        'The coral and gold portions are colored while the third portion stays its natural cream shade. Omit the micas for an uncolored batch.',
      ],
    },
    body: [
      {
        heading: 'A three-layer sunset',
        paragraphs: [
          'This unscented cold-process loaf is designed to reveal three horizontal bands when cut: coral-pink at the base, golden yellow through the middle, and a creamy natural top. A spoon helps the upper layers land gently so they stay distinct.',
          'The included artwork shows an example of the intended colors and shape. Soap color, layer thickness, and the final pattern will vary with the ingredients and pouring stage.',
        ],
      },
      {
        heading: 'Check the formula before weighing',
        paragraphs: [
          'The formula uses a 500 g oil blend, a 5% superfat, and the assumption that the NaOH is 100% pure. The 160.95 g distilled-water amount follows SoapSpice’s disclosed 22% complete-batch baseline. Use the calculator to verify the current numbers before making the batch.',
        ],
        bullets: [
          'Choose grams (g), regular palm oil, and 76° coconut oil. Palm kernel oil and fractionated coconut oil are different ingredients.',
          'Check your suppliers’ oil type, SAP information, and NaOH purity; make sure the measured materials match the recipe.',
          'Weigh all oils, NaOH, and water. Do not replace weight measurements with volume measures.',
          'The recipe is unscented. No fragrance is needed for these layers.',
        ],
      },
      {
        heading: 'Tools and lye safety',
        paragraphs: [
          'Set out a scale readable to 0.01 g for the NaOH, thermometer, stick blender, stainless-steel mixing pot, lye-rated heat-resistant plastic pitcher, three lye-safe pouring cups, silicone spatula, spoon, and an approximately 800 mL silicone loaf mold.',
          'Before handling sodium hydroxide (NaOH, commonly called lye) or raw soap batter, wear splash goggles, chemical-resistant gloves, and long sleeves. Work with good ventilation, keep children and pets away, and use dedicated soapmaking equipment.',
        ],
        bullets: [
          'Use stainless steel or lye-rated heat-resistant plastic for the NaOH setup. Do not use glass or aluminum.',
          'Slowly add NaOH to the distilled water while stirring—never pour water onto dry NaOH. Keep your face away from the rising vapors.',
          'Follow the NaOH supplier’s handling instructions and keep the lye solution and raw batter away from skin and eyes.',
        ],
      },
      {
        heading: 'Make the sunset layers step by step',
        paragraphs: ['Prepare the colors and mold before blending so you can pour each layer while the batter is workable.'],
        steps: [
          {
            text: 'Set the loaf mold on a level surface. Weigh the oils, NaOH, and distilled water separately. Disperse each mica in about 1 teaspoon of olive oil reserved from the measured 200 g.',
            images: [{
              src: '/images/caribbean-sunset-step-prepare-colors.jpg',
              alt: 'Coral-pink and golden-yellow mica being prepared beside a silicone loaf mold',
              width: 613,
              height: 613,
              caption: 'AI-generated guide illustration: prepare the mold and two color dispersions.',
            }],
          },
          {
            text: 'Mix the lye solution. Slowly sprinkle the NaOH into the distilled water while stirring gently. Keep your face back from the vapors and let the solution cool in a secure, ventilated place.',
            images: [{
              src: '/images/caribbean-sunset-step-mix-lye.jpg',
              alt: 'Gloved hands adding sodium hydroxide to water in a heat-resistant pitcher',
              width: 613,
              height: 613,
              caption: 'AI-generated guide illustration: add sodium hydroxide to water and allow it to cool.',
            }],
          },
          {
            text: 'Melt and combine the oils. If using bulk palm oil, melt and stir it thoroughly before weighing. Gently melt the palm and coconut oils, then stir in the castor oil and the remaining olive oil. Aim for roughly 100–110°F (38–43°C) for both the oils and lye solution, with the oils fully liquid.',
            images: [{
              src: '/images/caribbean-sunset-step-combine-oils.jpg',
              alt: 'Measured oils being poured into a stainless-steel soapmaking pot',
              width: 613,
              height: 613,
              caption: 'AI-generated guide illustration: melt and combine the measured oils.',
            }],
          },
          {
            text: 'Blend the batter. Carefully pour the lye solution into the oils. Alternate short stick-blender pulses with hand stirring until the batter is uniform and a drizzle leaves a faint line, or light trace. Divide the batter into three roughly equal portions. Stir coral mica into one portion, golden-yellow mica into another, and leave the third plain.',
            images: [
              {
                src: '/images/caribbean-sunset-step-blend-batter.jpg',
                alt: 'A stick blender mixing cream soap batter in a stainless-steel pot',
                width: 613,
                height: 613,
                caption: 'AI-generated guide illustration: blend the batter to light trace.',
              },
              {
                src: '/images/caribbean-sunset-step-divide-colors.jpg',
                alt: 'Three soap batter portions colored coral, gold, and cream in separate cups',
                width: 617,
                height: 609,
                caption: 'AI-generated guide illustration: divide the batter and color two portions.',
              },
            ],
          },
          {
            text: 'Pour the coral base. Stir the coral portion until it reaches a soft pudding consistency, then pour it into the mold. If you want a gently wavy boundary, drag a spoon lightly over its surface.',
            images: [{
              src: '/images/caribbean-sunset-step-pour-coral.jpg',
              alt: 'Coral soap batter being poured into a loaf mold for the bottom layer',
              width: 617,
              height: 609,
              caption: 'AI-generated guide illustration: pour the coral base layer.',
            }],
          },
          {
            text: 'Add the gold and cream layers. Wait until the coral can support a small spoonful with little mixing. Hold a spoon close to the surface and pour the gold batter over its back. Repeat with the cream layer once the gold can support it. Finish with shallow spoon ridges if desired.',
            images: [
              {
                src: '/images/caribbean-sunset-step-pour-gold.jpg',
                alt: 'Golden-yellow soap batter poured over the back of a spoon onto the coral layer',
                width: 613,
                height: 613,
                caption: 'AI-generated guide illustration: use a spoon to pour the gold layer gently.',
              },
              {
                src: '/images/caribbean-sunset-step-pour-cream.jpg',
                alt: 'Cream-colored soap batter poured gently over the gold layer',
                width: 613,
                height: 613,
                caption: 'AI-generated guide illustration: add the cream layer once the gold can support it.',
              },
            ],
          },
          {
            text: 'Unmold, cut, and cure. Check the loaf after 24–48 hours. Wearing gloves, slice it when it releases cleanly and holds its shape; if it sticks or dents, wait another day. Cure the bars for 4–6 weeks on a rack in a dry, airy place away from direct sunlight.',
            images: [
              {
                src: '/images/caribbean-sunset-step-cut-loaf.jpg',
                alt: 'A firm layered soap loaf being cut across its short width',
                width: 873,
                height: 873,
                caption: 'AI-generated guide illustration: cut the loaf once it releases and holds its shape.',
              },
              {
                src: '/images/caribbean-sunset-step-cure-bars.jpg',
                alt: 'Caribbean sunset soap bars spaced apart on a wire curing rack',
                width: 873,
                height: 873,
                caption: 'AI-generated guide illustration: leave airflow around the bars during the cure.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Keep the colored bands separate',
        paragraphs: [
          'Before pouring a full layer, test with a spoonful of batter. If it sinks into the layer below, give the lower layer a little more time to thicken. Hold the spoon close to the surface and pour slowly so the batter lands gently.',
          'Small differences in trace and thickness are normal and give each cut bar a slightly different sunset pattern. Avoid moving or tilting the mold once the layers are in place.',
        ],
      },
      {
        heading: 'Unmold, slice, and cure',
        paragraphs: [
          'Check the loaf after about 24–48 hours and wear gloves while handling it. If it releases cleanly and holds its shape, slice it across the short width. If the loaf still sticks to the mold or dents easily, give it another day.',
          'Space the cut bars apart on a rack in a dry, airy spot out of direct sunlight for a 4–6 week cure. Airflow around each bar helps it dry evenly.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 200 g', searchTerm: 'olive oil cold process soap making', note: 'Reserve about 2 teaspoons for dispersing the micas.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil soap making', note: 'Do not substitute palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 70.66 g', searchTerm: 'sodium hydroxide soap making', note: 'The formula assumes 100% NaOH purity; follow supplier handling guidance.' },
      { id: 'distilled-water', name: 'Distilled water · 160.95 g', searchTerm: 'distilled water soap making' },
      { id: 'coral-pink-mica', name: 'Coral-pink mica · about ¼ tsp', searchTerm: 'coral pink mica cold process soap colorant', note: 'Optional; check the supplier’s recommended rate.' },
      { id: 'golden-yellow-mica', name: 'Golden-yellow mica · about ¼ tsp', searchTerm: 'golden yellow mica cold process soap colorant', note: 'Optional; check the supplier’s recommended rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale · 0.01 g readability', searchTerm: 'digital soap making scale 0.01 g' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stick-blender', name: 'Stick blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated heat-resistant pitcher', searchTerm: 'heat resistant lye safe plastic pitcher soap making' },
      { id: 'pouring-cups', name: 'Three lye-safe pouring cups', searchTerm: 'soap making lye safe pouring cups' },
      { id: 'spatula', name: 'Silicone spatula', searchTerm: 'silicone spatula soap making' },
      { id: 'spoon', name: 'Spoon for layering', searchTerm: 'stainless steel spoon soap making layers' },
      { id: 'loaf-mold', name: 'Silicone loaf mold · about 800 mL', searchTerm: '800 ml silicone loaf mold cold process soap' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'long-sleeves', name: 'Long sleeves', searchTerm: 'protective long sleeve work shirt' },
    ],
  },
  {
    slug: 'unscented-oatmeal-cold-process-soap',
    title: 'Unscented Oatmeal Cold-Process Soap Recipe',
    seoTitle: 'Unscented Oatmeal Soap Recipe | SoapSpice',
    seoDescription: 'Make unscented oatmeal cold-process soap with 500 g oils, exact NaOH and water weights, 5 g colloidal oatmeal, lye safety, and six clear steps.',
    kind: 'recipe',
    excerpt: 'Add finely milled colloidal oatmeal to a familiar 500 g cold-process oil blend for a simple, fragrance-free bar with a warm oatmeal-beige finish.',
    publishedAt: '2026-11-20',
    author: 'SoapSpice',
    image: {
      src: '/images/unscented-oatmeal-soap.jpg',
      alt: 'Illustration of unscented oatmeal soap bars with colloidal oatmeal alongside',
      width: 1536,
      height: 1024,
      caption: 'Illustrative recipe artwork; actual bar color, texture, and appearance will vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'This SoapSpice planning formula uses the current SAP references for the listed oils at 5% superfat and assumes 100% NaOH purity. Confirm the exact oil types and supplier specifications, then validate the formula in the calculator before weighing.',
      formula: [
        { name: 'Olive oil', amount: '200 g', oilShare: '40%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '70.66 g', note: 'Assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.95 g', note: 'SoapSpice’s disclosed 22% complete-batch water baseline for this unscented setup.' },
        { name: 'Colloidal oatmeal', amount: '5 g', note: '1% of total oil weight; this additive is not included in the oil total.' },
      ],
      notes: [
        'Mix the 5 g of colloidal oatmeal with about 10 g of olive oil taken from the measured 200 g; do not add extra oil to the recipe.',
        'The distilled-water amount is a disclosed starting baseline, not an ideal amount for every formula or process. Recalculate if you change the oils, weights, or settings.',
        'This recipe is unscented and uncolored; no fragrance or mica is needed.',
      ],
    },
    body: [
      {
        heading: 'A simple unscented oatmeal bar',
        paragraphs: [
          'This cold-process recipe starts with a 500 g blend of olive, palm, coconut, and castor oils, then adds 5 g of finely milled colloidal oatmeal. The oatmeal gives the batter a soft beige appearance without fragrance or added colorants.',
          'Colloidal oatmeal is an additive, not a base oil, so it does not change the oil percentages in the formula. The recipe artwork is illustrative; real bars may differ in color, texture, and shape.',
        ],
      },
      {
        heading: 'Check the formula before weighing',
        paragraphs: [
          'The sodium hydroxide amount is calculated for the listed oils at 5% superfat, assuming 100% NaOH purity. The water amount follows SoapSpice’s disclosed 22% complete-batch baseline. Validate the current numbers in the calculator before making a batch.',
        ],
        bullets: [
          'Choose grams (g), regular palm oil, 76° coconut oil, olive oil, and castor oil.',
          'Enter 200 g olive oil, 150 g regular palm oil, 125 g 76° coconut oil, and 25 g castor oil. Set superfat to 5% and choose distilled water.',
          'Keep colloidal oatmeal separate from the oil blend and weigh it as an additive.',
          'Verify the oil types, supplier SAP information, NaOH purity, and every measured weight before starting.',
        ],
      },
      {
        heading: 'Gather tools and prepare safely',
        paragraphs: [
          'Set out a digital scale readable to 0.01 g for the NaOH, a thermometer, stick blender, silicone spatula, stainless-steel mixing pot, lye-rated heat-resistant plastic pitcher, and an approximately 800 mL silicone loaf mold.',
          'Wear splash goggles, chemical-resistant gloves, and long sleeves before handling sodium hydroxide (NaOH, commonly called lye) or raw soap batter. Work with good ventilation, keep children and pets away, and use dedicated soapmaking equipment.',
        ],
        bullets: [
          'Use stainless steel or lye-rated heat-resistant plastic for NaOH contact. Do not use glass or aluminum.',
          'Slowly add NaOH to the distilled water while stirring—never pour water onto dry NaOH. Keep your face away from the vapors.',
          'Follow the NaOH supplier’s handling instructions and keep the solution and raw batter away from skin and eyes.',
        ],
      },
      {
        heading: 'Make the oatmeal soap in six steps',
        paragraphs: ['Prepare the mold and measure each ingredient before you begin. Keep protective gear on while handling the lye solution and raw batter.'],
        steps: [
          {
            text: 'Set the silicone loaf mold on a level surface. Weigh the oils, NaOH, water, and colloidal oatmeal separately. Stir the 5 g of oatmeal into about 10 g of olive oil reserved from the measured 200 g until smooth.',
            images: [{
              src: '/images/oatmeal-soap-prepare-colloidal-oatmeal.jpg',
              alt: 'Gloved hands stirring colloidal oatmeal into a small amount of olive oil',
              width: 615,
              height: 615,
              caption: 'AI-generated illustration: prepare a smooth oatmeal slurry with reserved olive oil.',
            }],
          },
          {
            text: 'Mix the lye solution. Slowly sprinkle the NaOH into the distilled water while stirring gently. Keep your face back from the rising vapors and let the solution cool in a secure, ventilated place.',
            images: [{
              src: '/images/oatmeal-soap-mix-lye-solution.jpg',
              alt: 'Gloved hands adding sodium hydroxide to water in a heat-resistant pitcher',
              width: 615,
              height: 615,
              caption: 'AI-generated illustration: add sodium hydroxide to water, never water to sodium hydroxide. Wear full protective gear.',
            }],
          },
          {
            text: 'Combine the oils. If using bulk palm oil, melt and stir it thoroughly before measuring. Gently melt the palm and coconut oils, then stir in the castor oil and remaining olive oil. Let both the oils and lye solution reach about 100–110°F (38–43°C), keeping the oils fully liquid.',
            images: [{
              src: '/images/oatmeal-soap-combine-oils.jpg',
              alt: 'Melted oils being poured into a stainless-steel soapmaking pot',
              width: 615,
              height: 615,
              caption: 'AI-generated illustration: combine the measured oils in a stainless-steel pot.',
            }],
          },
          {
            text: 'Blend to light trace. Carefully pour the lye solution into the oils. Alternate short stick-blender pulses with hand stirring until the batter is uniform and a drizzle briefly leaves a faint line. Stir in the oatmeal slurry until evenly distributed.',
            images: [
              {
                src: '/images/oatmeal-soap-blend-to-trace.jpg',
                alt: 'Immersion blender mixing soap batter in a stainless-steel pot',
                width: 615,
                height: 615,
                caption: 'AI-generated illustration: alternate short blender pulses and hand stirring to reach light trace.',
              },
              {
                src: '/images/oatmeal-soap-stir-oatmeal-slurry.jpg',
                alt: 'Oatmeal slurry being folded into light-trace soap batter',
                width: 615,
                height: 615,
                caption: 'AI-generated illustration: stir the oatmeal slurry through the batter evenly.',
              },
            ],
          },
          {
            text: 'Pour the batter into the mold and leave the loaf in a secure place. Check it after 24–48 hours. Wearing gloves, unmold and slice once it releases cleanly and holds its shape; if it sticks or dents easily, give it another day.',
            images: [
              {
                src: '/images/oatmeal-soap-pour-mold.jpg',
                alt: 'Oatmeal soap batter being poured into a silicone loaf mold',
                width: 615,
                height: 615,
                caption: 'AI-generated illustration: pour the batter into a level silicone loaf mold.',
              },
              {
                src: '/images/oatmeal-soap-cut-loaf.jpg',
                alt: 'A firm soap loaf being cut into bars with a wire cutter',
                width: 615,
                height: 615,
                caption: 'AI-generated illustration: cut the loaf after it releases cleanly and holds its shape.',
              },
            ],
          },
          {
            text: 'Cure for 4–6 weeks. Space the bars apart on a rack in a dry, ventilated spot away from direct sunlight. Leave room for air around each bar, especially in humid weather.',
            images: [{
              src: '/images/oatmeal-soap-cure-bars.jpg',
              alt: 'Unscented oatmeal soap bars spaced apart on a wire curing rack',
              width: 615,
              height: 615,
              caption: 'AI-generated illustration: leave air space around each bar during the cure.',
            }],
          },
        ],
      },
      {
        heading: 'Choose the right oatmeal and scale the batch',
        paragraphs: [
          'Use colloidal oatmeal for the fine texture described in this recipe. Rolled oats are coarser and will change the soap’s appearance.',
          'To scale the batch, keep the oil blend at 40% olive oil, 30% regular palm oil, 25% 76° coconut oil, and 5% castor oil. Enter the new oil weights in SoapSpice to recalculate NaOH and water. Weigh colloidal oatmeal separately at 1% of total oil weight.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 200 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve about 10 g to disperse the oatmeal.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil soap making', note: 'Do not substitute palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 70.66 g', searchTerm: 'sodium hydroxide lye for soap making', note: 'The formula assumes 100% NaOH purity; follow supplier handling guidance.' },
      { id: 'distilled-water', name: 'Distilled water · 160.95 g', searchTerm: 'distilled water soap making' },
      { id: 'colloidal-oatmeal', name: 'Colloidal oatmeal · 5 g', searchTerm: 'colloidal oatmeal fine powder soap making', note: 'Use finely milled colloidal oatmeal; weigh it separately from the oils.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale · 0.01 g readability', searchTerm: 'digital soap making scale 0.01 g' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stick-blender', name: 'Stick blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'silicone-spatula', name: 'Silicone spatula', searchTerm: 'silicone spatula soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated heat-resistant pitcher', searchTerm: 'heat resistant lye safe plastic pitcher soap making' },
      { id: 'loaf-mold', name: 'Silicone loaf mold · about 800 mL', searchTerm: '800 ml silicone loaf mold cold process soap' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'long-sleeves', name: 'Long sleeves', searchTerm: 'protective long sleeve work shirt' },
    ],
  },
  {
    slug: 'soapmaking-oils-explained',
    title: 'Soapmaking Oils Explained',
    seoTitle: 'Soapmaking Oils for Cold-Process Soap | SoapSpice',
    seoDescription: 'Learn how olive, coconut, palm, castor, and shea affect cold-process soap. Compare their roles and explore a balanced oil blend in SoapSpice.',
    kind: 'article',
    excerpt: 'What olive, coconut, palm, castor, and shea butter bring to your bar—and how to build a balanced cold-process blend.',
    publishedAt: '2026-11-22',
    author: 'SoapSpice',
    image: {
      src: '/images/soapmaking-oils-explained-cover.jpg',
      alt: 'Olive oil, coconut oil, palm oil, castor oil, and shea butter arranged with finished soap bars',
      width: 1660,
      height: 929,
      caption: 'The five oils and butters discussed in this SoapSpice guide.',
    },
    citationContext: 'This SoapSpice guide cites the sources used for its ingredient notes. Visit each publisher for its complete article and current recommendations.',
    body: [
      {
        heading: 'Start with the bar you want',
        paragraphs: [
          'A beautiful soap starts with the oils underneath the color. A recipe that cuts neatly, lathers generously, and lasts between washes comes from choosing ingredients with complementary jobs. You can build that understanding with five familiar oils and butters.',
          'Before opening the calculator, write a short brief: “a firm everyday bar,” “more time for swirls,” or “a small unscented batch.” Then choose a base blend and test it. Keep the oil percentages, water setting, process, and cure in your notes so you can understand the result.',
          'Soapmaking uses sodium hydroxide to transform oils into soap. The raw oil’s feel is only part of the story. Judge the finished, cured bar by its lather, wash feel, release from the mold, and durability. [1]',
        ],
      },
      {
        heading: 'Five ingredients, different jobs',
        paragraphs: ['Use this comparison to start a blend, then consider how each ingredient works with the others.'],
        table: {
          caption: 'Common contributions and questions to ask when choosing soapmaking oils',
          headers: ['Ingredient', 'Main contribution', 'A useful question'],
          rows: [
            ['Olive oil', 'A slower-setting base with small, creamy lather', 'Am I allowing enough time to mature?'],
            ['Coconut oil', 'Large bubbles, cleansing, and hardness', 'How does the cured blend feel in use?'],
            ['Palm oil', 'Firmness and structure', 'Have I selected palm oil correctly?'],
            ['Castor oil', 'Lather support at a small proportion', 'Is this a supporting ingredient?'],
            ['Shea butter', 'Firmness and a richer lather character', 'What changes when I add a little butter?'],
          ],
        },
      },
      {
        heading: 'Hard oils and soft oils',
        paragraphs: [
          'Soapmakers often call fats that are solid at typical room temperature “hard oils,” and liquid ones “soft oils.” Coconut, palm, and shea fall in the first group; olive and castor in the second. The terms help organize a blend, but the finished bar depends on the whole formula and its cure.',
          'If you make soap in a warm climate, coconut oil may arrive liquid. That physical change does not turn ordinary coconut oil into fractionated coconut oil. Use the calculator entry that matches the actual product.',
        ],
      },
      {
        heading: 'Read the table as a design guide',
        paragraphs: [
          'The contributions overlap. Coconut and palm both help firmness but produce different soap profiles. Castor can support lather in a small amount, yet increasing it does not automatically make a better bar. Your goal is a blend whose ingredients work together. [2,3]',
          'Percentages refer to the total oil weight. For 500 g of oils, 5% is 25 g. The lye, water, color, and fragrance are recorded separately.',
        ],
      },
      {
        heading: 'Choose your base and bubbles',
        paragraphs: [
          'Olive oil is a familiar foundation for cold-process soap. At very high proportions, expect patience: all-olive Castile soap is known for its long cure and small, sometimes slippery lather. [3] Choose it when you want olive oil as a substantial part of the base and can allow the soap time to develop. Select the matching olive oil entry and check supplier data; an oil change belongs in the calculator before it belongs in the pot.',
          'Coconut oil helps create large bubbles and a hard, cleansing bar. High proportions can feel drying for some users. [3] It can be a bubbly part of a balanced blend, but more bubbles alone do not tell you how the full recipe will feel. Ordinary 76° coconut and fractionated coconut are different ingredients.',
          'Palm oil supplies structure and helps bars release from the mold. It is often paired with coconut and liquid oils. [2] Choose it as a firming component in a multi-oil recipe. Palm oil and palm kernel oil require separate choices; for bulk palm oil, follow supplier directions for melting and mixing before portioning.',
        ],
        images: [
          {
            src: '/images/soapmaking-oils-olive-oil.jpg',
            alt: 'Olive oil in a bowl beside green olives and an olive branch',
            width: 500,
            height: 500,
            caption: 'Olive oil: a familiar liquid base that benefits from a patient cure at high proportions.',
          },
          {
            src: '/images/soapmaking-oils-coconut-oil.jpg',
            alt: 'Coconut oil in a bowl beside a split coconut',
            width: 500,
            height: 500,
            caption: 'Coconut oil: contributes bubbles and cleansing in a balanced blend.',
          },
          {
            src: '/images/soapmaking-oils-palm-oil.jpg',
            alt: 'Palm oil in a bowl beside palm fruit and palm leaves',
            width: 500,
            height: 500,
            caption: 'Palm oil: adds structure and helps a bar release from its mold.',
          },
        ],
      },
      {
        heading: 'Support the lather and texture',
        paragraphs: [
          'Castor oil is commonly used as a supporting oil for lather. The cited oil-substitution guide suggests 2–5% as a lather option. [2] Larger amounts can soften the bar, so weigh it carefully and keep the entire blend in view. [3]',
          'Shea butter adds a firming butter component to cold-process soap. Soap Queen’s beginner guide recommends using it up to 15%; the best amount depends on the complete recipe. [4] It can be a useful small-batch variation. Fully melt and combine it as the recipe requires, and recalculate when replacing another oil with shea.',
        ],
        images: [
          {
            src: '/images/soapmaking-oils-castor-oil.jpg',
            alt: 'Castor oil being poured from a small bottle into a bowl',
            width: 500,
            height: 500,
            caption: 'Castor oil: commonly used in a small proportion to support lather.',
          },
          {
            src: '/images/soapmaking-oils-shea-butter.jpg',
            alt: 'Shea butter in a bowl beside whole and split shea nuts',
            width: 500,
            height: 500,
            caption: 'Shea butter: a solid fat to explore in a carefully recalculated blend.',
          },
        ],
      },
      {
        heading: 'Keep a useful comparison notebook',
        paragraphs: [
          'Use the same mold and bar thickness. Label each batch with the formula and date. After curing, compare the bars with the same water and wash method. Record bubble size, creaminess, hardness, and how the bar dries between uses. A clear test question helps: “What changes when 5% of the olive oil becomes shea?”',
          'Make that variation only after recalculating it. The comparison is about learning the blend, not adding a new oil to an already weighed batch.',
        ],
      },
      {
        heading: 'Build an example in SoapSpice',
        paragraphs: [
          'This 500 g example uses olive as the base, palm for structure, coconut for bubbles, and castor for lather support. It is a teaching formula, with a design goal of a firm everyday bar. Its finished performance still needs a physical test batch.',
        ],
        table: {
          caption: 'A 500 g teaching blend using the SoapSpice calculator entries',
          headers: ['Calculator entry', 'Share of oils', 'Weight'],
          rows: [
            ['Olive oil', '45%', '225 g'],
            ['Palm oil', '30%', '150 g'],
            ['Coconut oil (76°)', '20%', '100 g'],
            ['Castor oil', '5%', '25 g'],
            ['Total oils', '100%', '500 g'],
          ],
        },
      },
      {
        heading: 'Enter, validate, and record',
        paragraphs: [
          'The earlier SoapSpice check for this blend recorded 69.52 g sodium hydroxide (NaOH) at 5% superfat and 160.63 g distilled water. Recheck the current calculator result and supplier specifications before weighing.',
          'SoapSpice assumes 100% NaOH purity and estimates water at about 22% of the complete batch. A different purity or oil SAP value needs attention before making. These values explain the example; use a complete cold-process method and lye-handling instructions for the actual batch.',
        ],
        steps: [
          'Open the SoapSpice cold-process calculator and select grams.',
          'Add the four oil entries exactly as listed and enter 225, 150, 100, and 25 g.',
          'Set superfat to 5%, select distilled water, and choose unscented for the example.',
          'Select Validate formula. Confirm the result and verify supplier specifications before weighing.',
        ],
      },
      {
        heading: 'Try a shea variation on paper first',
        paragraphs: [
          'Replace 25 g of olive oil with 25 g of shea butter: use 200 g olive oil, 150 g palm, 100 g coconut, 25 g castor, and 25 g shea. The total stays 500 g, with shea at 5%. Run this new formula through SoapSpice for fresh lye and water amounts. Test it separately and compare after curing. [2]',
        ],
      },
      {
        heading: 'Can I swap oils gram for gram?',
        paragraphs: [
          'An equal weight keeps the batch size the same, but the lye requirement and bar properties may change. Enter the new oil and weight in the calculator and validate the whole formula again. Even similar oils deserve a fresh calculation. [2]',
        ],
      },
      {
        heading: 'Do I need expensive specialty oils?',
        paragraphs: [
          'Start with ingredients you can identify, source consistently, and measure accurately. A simple formula makes it easier to understand what changed. Add a specialty ingredient when you have a specific test in mind.',
        ],
      },
      {
        heading: 'How much superfat should I choose?',
        paragraphs: [
          'Use the setting in a suitable recipe and keep it consistent when comparing oil blends. Changing superfat at the same time changes another variable, making the comparison harder to interpret.',
        ],
      },
      {
        heading: 'What about fragrance and color?',
        paragraphs: [
          'Treat them as recorded additions. Reserve oil for mica from the measured oil total and return it with the color. Choose the exact fragrance supplier product, verify its soap usage guidance, and revalidate the formula. Fragrance behavior can affect the time available for a swirl.',
        ],
      },
      {
        heading: 'Store ingredients for the next batch',
        paragraphs: [
          'Keep labels, lot details, and supplier specifications with your recipe records. Follow the supplier’s storage advice, close containers promptly, and inspect ingredients before using. Choose a cool, dark place appropriate to the product.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g in example', searchTerm: 'olive oil for cold process soap making', note: 'The example uses regular olive oil; choose the calculator entry that matches your product.' },
      { id: 'palm-oil', name: 'Palm oil · 150 g in example', searchTerm: 'regular palm oil for soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g in example', searchTerm: '76 degree coconut oil for soap making', note: 'Ordinary 76° coconut oil differs from fractionated coconut oil.' },
      { id: 'castor-oil', name: 'Castor oil · 25 g in example', searchTerm: 'castor oil for cold process soap making' },
      { id: 'shea-butter', name: 'Shea butter · optional variation', searchTerm: 'shea butter for cold process soap making', note: 'Recalculate the formula before substituting shea for another oil.' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · recalculate before weighing', searchTerm: 'sodium hydroxide beads soap making', note: 'The example assumes 100% purity. Follow the supplier’s handling instructions.' },
      { id: 'distilled-water', name: 'Distilled water · recalculate before weighing', searchTerm: 'distilled water soap making' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale', searchTerm: 'digital scale for soap making' },
      { id: 'soap-mold', name: 'Soap mold', searchTerm: 'soap mold for cold process soap making', note: 'Use the same mold and bar thickness when comparing batches.' },
      { id: 'batch-notebook', name: 'Batch notebook', searchTerm: 'soap making batch notebook', note: 'Record the formula, date, cure, and observations.' },
    ],
    citations: [
      { title: 'Formulating Cold Process Soap Recipes', url: 'https://www.brambleberry.com/cold-process/formulating-cold-process-soap-recipes.html' },
      { title: 'How to Substitute Oil in Cold Process Recipes', url: 'https://www.brambleberry.com/cold-process/how-to-substitute-oil-in-cold-process-recipes.html' },
      { title: 'Base Oils — Handcrafted Soap & Cosmetic Guild', url: 'https://www.soapguild.org/tools-and-resources/resource-center/140/base-oils/' },
      { title: 'Common Soapmaking Oils — Soap Queen', url: 'https://soapqueen.com/bath-and-body-tutorials/tips-and-tricks/free-beginners-guide-to-soapmaking-common-soapmaking-oils/' },
    ],
  },
  {
    slug: 'why-is-my-soap-still-soft',
    title: 'Why Is My Soap Still Soft?',
    seoTitle: 'Why Is My Soap Still Soft? 7 Causes | SoapSpice',
    seoDescription: 'Troubleshoot soft cold-process soap with seven causes, checks for water, oils, mixing, and curing, plus practical steps before changing a formula.',
    kind: 'article',
    excerpt: 'A soft loaf may simply need more time, but extra liquid, formula changes, separation, or damp curing conditions need a closer check. Learn how to assess it safely.',
    publishedAt: '2026-11-22',
    author: 'SoapSpice',
    image: {
      src: '/images/why-is-my-soap-still-soft-cover.jpg',
      alt: 'Gloved hands gently checking a pale cold-process soap loaf in its silicone mold',
      width: 617,
      height: 617,
      caption: 'A freshly molded loaf may still need time to release cleanly.',
    },
    citationContext: 'This SoapSpice troubleshooting guide cites its source materials. A soft or separated batch needs assessment based on its ingredients, process, and appearance; softness alone cannot establish that it is suitable to use.',
    body: [
      {
        heading: 'Start with three checks',
        paragraphs: [
          'If the corners still dent or the loaf clings to a silicone mold, pause before changing the formula. Softness can come from normal setting time, the recipe, or how the soap is stored.',
          'Wear gloves when inspecting fresh soap. Keep a seeping or separated batch away from skin, children, and pets. Review the recipe and seek experienced troubleshooting help before using or trying to salvage a questionable batch. Softness or firmness alone cannot establish that a batch is suitable for use.',
        ],
        bullets: [
          'Age: How long has the batch been in the mold or curing?',
          'Appearance: Is it uniform, or are there liquid pockets, oily pools, or separate layers?',
          'Records: Do the weighed ingredients match the formula?',
        ],
      },
      {
        heading: '1. You may be checking too soon',
        paragraphs: [
          'What to look for: The fresh loaf is uniform but dents when the mold is peeled away.',
          'For this batch: Leave it supported in the mold and check again the next day. Cut it only when it releases cleanly.',
          'Next time: Record the unmolding time. A 24–48 hour check is a starting point, not a deadline. After cutting, allow a normal 4–6 week cure; some formulas need longer. [1]',
        ],
        images: [{
          src: '/images/why-is-my-soap-still-soft-cover.jpg',
          alt: 'Gloved hands easing the silicone mold away from a newly made soap loaf',
          width: 617,
          height: 617,
          caption: 'Illustration: wait until the loaf releases cleanly before cutting.',
        }],
      },
      {
        heading: '2. The batch may contain more water',
        paragraphs: [
          'What to look for: The recorded liquid exceeds the formula, including water added with other ingredients.',
          'For this batch: If the recipe is otherwise correct and the loaf is uniform, allow more time and assess its progress.',
          'Next time: Weigh all liquids. Change the water only through a considered formula adjustment; adding extra sodium hydroxide is not a water-removal shortcut. [1]',
        ],
        images: [{
          src: '/images/soft-soap-extra-water.jpg',
          alt: 'A digital scale, water pitcher, and notebook ready for checking soap batch measurements',
          width: 617,
          height: 617,
          caption: 'Illustration: compare every weighed liquid with the batch formula.',
        }],
      },
      {
        heading: '3. The oil blend may set slowly',
        paragraphs: [
          'What to look for: The recipe contains a large share of liquid oils.',
          'For this batch: Allow for a slower release from the mold and longer maturation.',
          'Next time: Compare the oil proportions before choosing a new formula. A higher hard-oil share generally helps early firmness, but every substitution needs a fresh lye calculation. [2]',
        ],
        images: [{
          src: '/images/soft-soap-oil-blend.jpg',
          alt: 'Bowls of liquid and solid soapmaking oils arranged for a balanced blend',
          width: 617,
          height: 617,
          caption: 'Illustration: the oil blend can affect how quickly a loaf firms.',
        }],
      },
      {
        heading: '4. More oil may have stayed in the recipe',
        paragraphs: [
          'What to look for: High superfat, unrecorded oil, or generous oil-based mica dispersions.',
          'For this batch: Audit every addition before deciding whether the formula needs attention.',
          'Next time: Take color-dispersing oil from the weighed recipe total and return it with the color. Keep fragrance within its product-specific usage guidance. [1]',
        ],
        images: [{
          src: '/images/soft-soap-extra-oil.jpg',
          alt: 'A measured oil portion being poured into a small cup for a color dispersion',
          width: 617,
          height: 617,
          caption: 'Illustration: count dispersion oil as part of the recipe’s total oil.',
        }],
      },
      {
        heading: '5. The batter may have reached false trace',
        paragraphs: [
          'What to look for: Batter thickened unusually quickly as solid fats cooled, or later developed oil streaks and separation.',
          'For this batch: A separated loaf needs investigation. Set it aside and review the recorded temperatures and mixing notes.',
          'Next time: Fully melt solid oils and keep them liquid while combining. Blend and stir until the batter is evenly emulsified. Thickness caused by cooling fats can mimic trace. [3]',
        ],
        images: [{
          src: '/images/soft-soap-false-trace.jpg',
          alt: 'A maker checking the temperature of melted oils beside a pitcher of water',
          width: 617,
          height: 617,
          caption: 'Illustration: check oil temperatures so cooled fats do not mimic trace.',
        }],
      },
      {
        heading: 'What should light trace look like?',
        paragraphs: [
          'Look for uniform batter without free oil streaks. A faint drizzle may briefly show on the surface. Trace develops differently with different oils, temperatures, fragrances, and water amounts, so appearance and stability matter more than a fixed blending time. [3]',
        ],
      },
      {
        heading: '6. The weighed batch may differ from the formula',
        paragraphs: [
          'What to look for: An oil was substituted, the wrong units were used, an ingredient was missed, or the scale was not tared.',
          'For this batch: Reconstruct the actual gram weights. Keep a questionable batch aside until the discrepancy is understood.',
          'Next time: Check units, tare between ingredients, and verify the scale with an appropriate check weight. Recalculate for the exact oil identities and supplier sodium hydroxide purity. [4]',
        ],
        images: [{
          src: '/images/soft-soap-weighing-record.jpg',
          alt: 'A digital scale, soapmaking notes, and containers used to review measured ingredients',
          width: 617,
          height: 617,
          caption: 'Illustration: compare scale readings and batch notes with the formula.',
        }],
      },
      {
        heading: '7. Moisture may not escape easily',
        paragraphs: [
          'What to look for: Bars are tightly packed, boxed early, or curing in a damp room.',
          'For this batch: Space bars on a suitable rack in a dry area with airflow. In humid weather, a dehumidifier may help.',
          'Next time: Choose the curing space before making the batch. Avoid sealing fresh bars in airtight packaging. After curing, use a draining dish between washes. [5,6]',
        ],
        images: [{
          src: '/images/soft-soap-curing-rack.jpg',
          alt: 'Freshly cut soap bars spaced apart on a wire curing rack',
          width: 617,
          height: 617,
          caption: 'Illustration: leave room for airflow around bars during curing.',
        }],
      },
      {
        heading: 'Already cured, then turned mushy?',
        paragraphs: [
          'Check where the bar rests between uses. Standing water can soften a well-cured bar. Move it to a draining dish and let it dry. [6]',
        ],
      },
      {
        heading: 'Check the recipe in SoapSpice',
        paragraphs: [
          'Use the SoapSpice cold-process calculator to audit a formula. Enter the oil amounts actually weighed and compare them with your batch sheet before changing anything.',
          'This 500 g example uses four oils. Its calculator check assumes 100% sodium hydroxide purity, a 5% superfat, distilled water, and an estimated liquid amount near 22% of the complete batch. Recheck the live result and supplier specifications before making.',
          'The example helps audit calculator inputs; a calculator result does not diagnose an existing loaf.',
        ],
        table: {
          caption: 'A 500 g oil example for checking formula inputs',
          headers: ['Oil', 'Weight', 'Share'],
          rows: [
            ['Olive oil', '225 g', '45%'],
            ['Palm oil', '150 g', '30%'],
            ['Coconut oil (76°)', '100 g', '20%'],
            ['Castor oil', '25 g', '5%'],
            ['Total oils', '500 g', '100%'],
          ],
        },
        bullets: [
          'Select grams, enter these exact oil weights, set 5% superfat, choose distilled water, and leave fragrance off.',
          'Validate the formula. The earlier SoapSpice check returned 69.52 g sodium hydroxide (NaOH) and 160.63 g distilled water.',
          'Recheck the current result and verify supplier specifications before weighing. These example amounts are not a diagnosis or a substitute for safe handling instructions.',
        ],
      },
      {
        heading: 'Keep a useful next-batch record',
        paragraphs: [
          'Write down each oil and gram weight, sodium hydroxide purity, water weight, superfat setting, color and fragrance additions, mixing temperatures, time to trace, mold type, unmolding date, and curing location. Change one deliberate variable at a time so the next result is easier to interpret.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g example blend', searchTerm: 'olive oil for cold process soap making', note: 'This amount is only for the article’s 500 g example, not a recommended change to an existing batch.' },
      { id: 'palm-oil', name: 'Palm oil · 150 g example blend', searchTerm: 'regular palm oil for soap making', note: 'Use the exact oil identity selected in the formula.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g example blend', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g example blend', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH)', searchTerm: 'sodium hydroxide beads for soap making', note: 'Recalculate the exact batch; the 69.52 g example assumes 100% purity and the listed oils.' },
      { id: 'distilled-water', name: 'Distilled water', searchTerm: 'distilled water for soap making', note: 'The 160.63 g amount is only for the article’s example formula.' },
      { id: 'fragrance-oil', name: 'Fragrance oil · optional', searchTerm: 'soap making fragrance oil cold process', note: 'Not used in the unscented example. Follow the exact supplier’s usage guidance.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale', searchTerm: 'digital scale for soap making ingredients', note: 'Use a suitable scale and tare between ingredients.' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'stick-blender', name: 'Stick blender', searchTerm: 'stick blender for cold process soap making' },
      { id: 'curing-rack', name: 'Curing rack', searchTerm: 'wire curing rack for handmade soap' },
      { id: 'draining-soap-dish', name: 'Draining soap dish', searchTerm: 'draining soap dish handmade bar soap' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
    ],
    citations: [
      { title: 'Soft Soap: Setting Time, Water, Superfat and Additives — Soap Queen', url: 'https://soapqueen.com/bath-and-body-tutorials/tips-and-tricks/cold-process-soap-soft/' },
      { title: 'Formulating Cold Process Soap Recipes', url: 'https://www.brambleberry.com/soap/formulating-cold-process-soap-recipes.html' },
      { title: 'All About Trace', url: 'https://www.brambleberry.com/cold-process/trace.html' },
      { title: 'Troubleshooting Lye-Heavy Soap', url: 'https://www.brambleberry.com/soap/troubleshooting-lye-heavy-soap.html' },
      { title: 'Storing Handmade Soap and Curing Conditions — Soap Queen', url: 'https://soapqueen.com/bath-and-body-tutorials/tips-and-tricks/how-to-store-handmade-bath-products/' },
      { title: 'Making Soap Last Longer in the Shower — Soap Queen', url: 'https://soapqueen.com/bath-and-body-tutorials/tips-and-tricks/make-soap-last-longer-shower/' },
    ],
  },
  {
    slug: 'mango-coral-swirl-cold-process-soap',
    title: 'Mango & Coral Swirl Cold-Process Soap Recipe',
    seoTitle: 'Mango & Coral Swirl Soap Recipe | SoapSpice',
    seoDescription: 'Make a mango and coral in-the-pot swirl cold-process soap recipe with 500 g oils, exact NaOH and water weights, mica color, illustrated steps, and lye safety.',
    kind: 'recipe',
    excerpt: 'Create a vivid, unscented cold-process loaf with olive, palm, coconut, and castor oils, then swirl warm coral and mango-yellow mica through an ivory base.',
    publishedAt: '2026-11-22',
    author: 'SoapSpice',
    image: {
      src: '/images/mango-coral-swirl-cover.jpeg',
      alt: 'Cream soap bars with coral-pink and mango-yellow in-the-pot swirls',
      width: 887,
      height: 887,
      caption: 'Illustrated recipe cover; finished soap colors and swirl patterns vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on mold and cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'SoapSpice’s current SAP references calculate 69.52 g NaOH for this oil blend at 5% superfat, assuming 100% NaOH purity. Confirm the exact oil types, supplier specifications, and current calculator results before weighing.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.63 g', note: 'About 30.2% lye concentration for the listed NaOH weight.' },
        { name: 'Coral-pink cold-process-stable mica', amount: 'Start with ⅛ tsp', note: 'Optional colorant; use only within the supplier’s rate for the colored portion.' },
        { name: 'Mango-yellow cold-process-stable mica', amount: 'Start with ⅛ tsp', note: 'Optional colorant; use only within the supplier’s rate for the colored portion.' },
      ],
      notes: [
        'Reserve 5 g of the measured olive oil for each mica dispersion. These 10 g are part of the 225 g total; do not add extra oil.',
        'No fragrance is included. If you change the oil blend, batch size, superfat, or liquid setting, recalculate the complete formula.',
        'Plan about 60–90 minutes for preparation and making, then allow 24–48 hours or longer before cutting if the loaf needs more time to firm.',
      ],
    },
    body: [
      {
        heading: 'A sunny, unscented in-the-pot swirl',
        paragraphs: [
          'This 500 g cold-process soap recipe combines olive, palm, coconut, and castor oils in an ivory base with coral-pink and mango-yellow ribbons. The colors are mixed into small portions of batter and returned to the main pot for one gentle sweep.',
          'The recipe is unscented. Its illustrations show one possible appearance; the final color and pattern depend on the mica, batter thickness, pouring, and cutting.',
        ],
      },
      {
        heading: 'Check the formula before weighing',
        paragraphs: [
          'The listed 69.52 g sodium hydroxide (NaOH) is calculated from SoapSpice’s current SAP references for the exact oils shown, at 5% superfat and assuming 100% NaOH purity. The 160.63 g distilled water amount corresponds to about 30.2% lye concentration.',
          'Re-enter the formula in the SoapSpice calculator and confirm the current result, oil identities, and supplier NaOH purity before making. Recalculate after any substitution or change to batch size, superfat, or liquid setting.',
        ],
        bullets: [
          'Choose grams, sodium hydroxide (NaOH), and distilled water.',
          'Enter 225 g olive oil, 150 g regular palm oil, 100 g 76° coconut oil, and 25 g castor oil.',
          'Set superfat to 5%, leave fragrance off, then validate and review the displayed quantities.',
          'Keep the two mica colorants separate from the oil total; reserve their dispersing oil from the measured olive oil.',
        ],
      },
      {
        heading: 'Equipment and lye safety',
        paragraphs: [
          'Gather a scale, thermometer, stainless-steel pot, lye-rated polypropylene pitcher, silicone spatulas, two spouted batter cups, immersion blender, and a silicone loaf mold with at least 800 g batter capacity. Set out a soap cutter or straight blade and a ventilated curing rack for later.',
          'Wear splash goggles, chemical-resistant gloves, and long sleeves. Work with ventilation on a clear, stable counter, and keep children and pets away. Use dedicated soapmaking tools; do not use aluminum or fragile glass for the lye setup.',
        ],
        bullets: [
          'Read the NaOH supplier’s safety sheet before starting and keep its emergency instructions nearby.',
          'Slowly add NaOH to distilled water while stirring—always lye into water, never water onto dry lye. The solution gets hot and releases irritating vapor; keep your face away and let it cool in a secure, ventilated place.',
          'For skin or eye exposure, flush with running water and follow the supplier’s emergency instructions. Do not apply vinegar to skin.',
          'Weigh all oils, NaOH, water, fragrance-free additives, and colorants as directed; do not replace measured weights with volume estimates.',
        ],
      },
      {
        heading: 'Make the mango and coral swirl, step by step',
        paragraphs: ['Prepare the mold and color cups before blending so the soap batter is ready to pour while it is fluid. Keep protective gear on through all work with NaOH and raw batter.'],
        steps: [
          {
            text: 'Line or prepare the loaf mold if needed. Label two small cups and disperse each mica in 5 g of olive oil taken from the measured 225 g. Set out two pouring cups and a spatula.',
            images: [{
              src: '/images/mango-coral-step-prepare-colors.jpeg',
              alt: 'Coral-pink and mango-yellow mica dispersed in oil beside a prepared loaf mold',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: prepare both color dispersions before blending.',
            }],
          },
          {
            text: 'Weigh the distilled water and NaOH separately while wearing full protective gear. Slowly add the NaOH to the water while stirring. Keep your face away from vapors, then leave the hot solution to cool in a secure, ventilated area.',
            images: [{
              src: '/images/mango-coral-step-mix-lye.jpeg',
              alt: 'Gloved hands slowly adding sodium hydroxide to water in a lye-safe pitcher',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: add sodium hydroxide to water and let the solution cool safely.',
            }],
          },
          {
            text: 'If using bulk palm oil, melt and mix it thoroughly before measuring so its components are evenly distributed. Melt the coconut oil, then combine the palm, coconut, castor, and remaining olive oil. Aim for about 38–43°C (100–110°F) for both oils and lye solution, with all hard fats fully liquid.',
            images: [{
              src: '/images/mango-coral-step-combine-oils.jpeg',
              alt: 'Measured soapmaking oils being combined in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: melt and combine the measured oils.',
            }],
          },
          {
            text: 'Slowly add the cooled lye solution to the oils. Keep the immersion-blender head submerged. Alternate short pulses with hand stirring until the batter is uniform and leaves a faint trail. Stop at fluid light trace; thick batter is harder to swirl.',
            images: [{
              src: '/images/mango-coral-step-light-trace.jpeg',
              alt: 'Immersion blender mixing pale soap batter in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: blend only until the mixture reaches a fluid light trace.',
            }],
          },
          {
            text: 'Divide the batter approximately 25% coral, 25% mango-yellow, and 50% ivory. Stir each prepared mica dispersion into its matching portion by hand.',
            images: [{
              src: '/images/mango-coral-step-divide-colors.jpeg',
              alt: 'Coral and mango-yellow soap batter portions ready to combine with the ivory base',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: prepare two colored portions and keep the remaining batter ivory.',
            }],
          },
          {
            text: 'Pour the two colored portions into opposite sides of the ivory batter, close to the surface to limit splashing. Draw a spatula through the pot once, slowly from one side to the other. Avoid repeated stirring so the colors stay distinct.',
            images: [{
              src: '/images/mango-coral-step-sweep-swirl.jpeg',
              alt: 'Coral-pink and mango-yellow batter being gently swept through ivory soap batter',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: make one gentle sweep to connect the colors.',
            }],
          },
          {
            text: 'Pour the batter in a continuous stream along the loaf mold. Tap the mold gently on a protected counter to release larger air pockets. Cover against dust and set it on a secure, heat-safe surface. Avoid forced heating or heavy insulation for this batch.',
            images: [{
              src: '/images/mango-coral-step-pour-mold.jpeg',
              alt: 'Mango, coral, and ivory soap batter poured into a loaf mold',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: pour the marbled batter into the prepared mold.',
            }],
          },
          {
            text: 'Check the loaf after 24–48 hours. If it dents or sticks, wait another day and check again. Wear gloves while handling young soap. Unmold when it releases cleanly and holds its shape, then cut into bars about 2.5 cm (1 inch) wide, keeping fingers clear of the blade.',
            images: [{
              src: '/images/mango-coral-step-cut-loaf.jpeg',
              alt: 'A firm marbled soap loaf being sliced into bars with a soap cutter',
              width: 627,
              height: 627,
              caption: 'Recipe illustration: wait until the loaf holds its shape before cutting.',
            }],
          },
          'Space the bars apart on a ventilated, nonreactive rack in a cool, dry place for 4–6 weeks. Turn them periodically and record the batch and cure dates. Curing does not correct an incorrectly weighed, lye-heavy, or separated batch; keep finished bars dry between uses.',
        ],
      },
      {
        heading: 'Quick answers about the swirl',
        paragraphs: [
          'If the colors fade, check that the mica is rated for cold-process soap and stay within the supplier’s rate. No fragrance is used in this recipe; adding one is a recipe change, so check the exact product’s supplier and IFRA guidance for rinse-off soap.',
          'Do not replace palm oil by equal weight without recalculating. An oil substitution changes the NaOH requirement and can also affect the batter and finished bar.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 5 g each for the two mica dispersions; included in the 225 g total.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Calculated at 5% superfat; assumes 100% NaOH purity. Verify the supplier specification.' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g', searchTerm: 'distilled water for soap making' },
      { id: 'coral-mica', name: 'Coral-pink cold-process mica', searchTerm: 'coral pink mica cold process soap colorant', note: 'Optional; check the supplier’s recommended rate.' },
      { id: 'mango-mica', name: 'Mango-yellow cold-process mica', searchTerm: 'mango yellow mica cold process soap colorant', note: 'Optional; check the supplier’s recommended rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Accurate digital scale', searchTerm: 'digital scale for cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatulas soap making' },
      { id: 'spouted-cups', name: 'Two spouted batter cups', searchTerm: 'spouted pouring cups soap making swirl' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'loaf-mold', name: 'Silicone loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight blade', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Ventilated curing rack', searchTerm: 'wire curing rack handmade soap bars' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and protective clothing', searchTerm: 'protective long sleeve work clothing soap making' },
    ],
  },
  {
    slug: 'soap-batter-thickening-too-fast',
    title: 'Soap Batter Thickening Too Fast? How to Respond Safely',
    seoTitle: 'Soap Batter Thickening Too Fast? | SoapSpice',
    seoDescription: 'Learn why cold-process soap batter thickens too fast, tell acceleration from false trace or separation, and safely simplify the pour without guessing.',
    kind: 'article',
    excerpt: 'Recognize acceleration, false trace, ricing, separation, and seizing—then decide whether smooth, fully emulsified batter can be spooned into a simpler mold.',
    publishedAt: '2026-11-22',
    author: 'SoapSpice',
    image: {
      src: '/images/soap-batter-thickening-cover.jpeg',
      alt: 'Smooth, thick soap batter falling from a spatula into a stainless-steel pot',
      width: 627,
      height: 627,
      caption: 'Illustration for this guide; texture alone cannot confirm that a batch is safe.',
    },
    body: [
      {
        heading: 'First, identify what you see',
        paragraphs: [
          'A batter that suddenly gets thick can have several causes. The next step depends on whether the mixture is smooth and uniformly emulsified, or whether it shows signs of a different mixing problem.',
          'This guide’s simple-molding approach is only for a correctly weighed, known formula that was already emulsified and is now smooth and thick. It is not a way to repair uncertain measurements, separation, or a batch that has not formed a stable emulsion.',
        ],
        table: {
          caption: 'Common observations and a cautious next step',
          headers: ['What you see', 'Possible explanation', 'What to do next'],
          rows: [
            ['Smooth, uniform batter thickens after blending or scent', 'Acceleration or advanced trace', 'If the emulsion is stable and there is no separation, use the simpler spoon-and-mold approach below.'],
            ['Waxy or grainy thickness before a stable emulsion; hard fats are cool', 'Possible false trace', 'Do not assume it is ready to mold. Check temperatures and get experienced, recipe-specific guidance.'],
            ['Rice-like lumps, especially after fragrance', 'Possible ricing', 'Do not use the smooth-batter rescue blindly; seek guidance for the formula and fragrance.'],
            ['Oil layer, watery pockets, or liquid leaking from the mixture', 'Separation or incomplete emulsion', 'Stop this rescue sequence. Keep the batch protected and contained; do not use or gift it while the cause is uncertain.'],
            ['Sudden solid mass that cannot be stirred', 'Seizing', 'Do not force the blender. A separate, controlled rebatch assessment may be needed.'],
          ],
        },
      },
      {
        heading: 'Keep protective gear on',
        paragraphs: [
          'Raw soap remains caustic even when it is thick. Keep splash goggles, chemical-resistant gloves, and sleeves on. Protect the work surface, keep children and pets away, and do not touch, taste, or “zap test” a questionable batch.',
          'If the mixture becomes unusually hot, expands, or leaks, do not move or handle it unnecessarily. Keep people clear of the area and follow the suppliers’ safety instructions.',
        ],
      },
      {
        heading: 'What counts as a rescue candidate?',
        paragraphs: [
          'A possible candidate has known ingredients and correctly measured weights, reached a stable emulsion, and is now smooth and uniform with no oil or watery pockets. If any ingredient, weight, or step is uncertain, set the batch aside for assessment instead of adding anything to it.',
          'Texture alone cannot show whether a recipe is safe. A simpler appearance may be acceptable for a sound batch; uncertain formula or visible separation is a different concern.',
        ],
      },
      {
        heading: 'False trace is not acceleration',
        paragraphs: [
          'Cooling hard fats can make batter look thick before the oils and lye solution are properly emulsified. That is not the same situation as a fully mixed batter thickening after fragrance or blending.',
          'Spoon-molding an incompletely mixed batch can trap separate phases. If you are unsure whether the batter is uniformly emulsified, stop and get experienced guidance rather than treating thickness as proof that it is ready.',
        ],
      },
      {
        heading: 'Rescue only smooth, thick batter',
        paragraphs: ['If the formula and emulsion are known and the batter is smooth with no separation, simplify the design and move carefully.'],
        steps: [
          {
            text: 'Turn off and unplug the immersion blender. Set it securely on a protected tray. More powered mixing may thicken an already-smooth batter further. Keep the mold close and leave intricate swirls for another batch.',
            images: [{
              src: '/images/soap-batter-hand-stir.jpeg',
              alt: 'A maker switching to gentle hand stirring in thick soap batter',
              width: 627,
              height: 627,
              caption: 'Guide illustration: stop powered blending and avoid extra mixing.',
            }],
          },
          {
            text: 'Stir gently by hand with a spatula, scraping the sides and base without whipping in air. If the batter remains smooth but holds soft peaks, move promptly to molding. If oil or watery liquid separates, stop this sequence and set the batch aside for assessment.',
            images: [{
              src: '/images/soap-batter-thickening-cover.jpeg',
              alt: 'A spatula lifting smooth, thick soap batter to check its texture',
              width: 627,
              height: 627,
              caption: 'Guide illustration: assess whether the batter is smooth and uniform.',
            }],
          },
          {
            text: 'Spoon the batter into the mold. If colors are already divided, alternate large spoonfuls; press gently into the corners to reduce gaps. If it is still one color, keep the design simple. Do not add color now if doing so would delay molding.',
            images: [{
              src: '/images/soap-batter-spoon-plop-mold.jpeg',
              alt: 'Alternating spoonfuls of thick coral and cream soap batter being placed into a mold',
              width: 627,
              height: 627,
              caption: 'Guide illustration: spoon thick, already-emulsified batter into the mold.',
            }],
          },
        ],
      },
      {
        heading: 'Finish simply and assess later',
        paragraphs: ['Once the batter is in the mold, keep the area protected and wait for the loaf to firm before cutting.'],
        steps: [
          {
            text: 'Tap the mold gently on a protected surface and smooth the top with the back of a spoon. Avoid forceful banging that could splash raw soap. Do not add unmeasured water, oil, alcohol, or extra lye to force the original design back.',
            images: [{
              src: '/images/soap-batter-smooth-top.jpeg',
              alt: 'The top of thick soap batter being smoothed gently with the back of a spoon',
              width: 627,
              height: 627,
              caption: 'Guide illustration: settle the batter gently and smooth the top.',
            }],
          },
          'Check the loaf after 24–48 hours and wait longer if it dents or sticks. Wear gloves to unmold and cut. A rustic pattern or small cosmetic air gaps may occur. Visible liquid pockets, oily weeping, or unusual crumbly areas need assessment before the soap is used; appearance alone does not identify the cause.',
          {
            text: 'If the formula was correctly measured and the batter properly emulsified, cure the bars with airflow for 4–6 weeks. Record the ingredients, exact weights, temperatures, when thickening began, and any fragrance addition. Curing does not neutralize excess lye from a weighing error; do not use, sell, or gift a questionable batch while its cause remains unresolved.',
            images: [{
              src: '/images/soap-bars-curing-rack.jpeg',
              alt: 'Handmade coral and cream soap bars spaced on a wire curing rack',
              width: 887,
              height: 887,
              caption: 'Guide illustration: leave air space around bars during a 4–6 week cure.',
            }],
          },
        ],
      },
      {
        heading: 'When is rebatching appropriate?',
        paragraphs: [
          'Rebatching is a separate procedure that may suit some known, correctly formulated batches. It is not a universal correction for uncertain measurements, separated ingredients, or an unknown cause. Get a recipe-specific assessment before attempting heat-based recovery.',
          'Do not put a misbehaving or unusually hot batch into an oven as a general rescue. Added heat can make handling problems worse.',
        ],
      },
      {
        heading: 'Prevent the next rushed pour',
        paragraphs: ['A prepared workspace and a simple design leave more attention for observing how the batter behaves.'],
        bullets: [
          'Prepare the mold, color dispersions, cups, and spatulas before combining the lye solution and oils. Choose a single-color or spoon-plop design for a diagnostic batch.',
          'Enter the actual oil identities and weights in the SoapSpice calculator. Confirm NaOH versus KOH, superfat, lye purity, and the liquid setting; record the water concentration or lye-to-water ratio.',
          'Keep hard fats fully liquid and check both temperatures. For the companion palm-and-coconut blend, 38–43°C (100–110°F) is a practical starting range; other formulas need their own temperature plan.',
          'Blend in short pulses, alternating with hand stirring. Inspect the mixture instead of blending for a fixed time, and switch to a spatula once it reaches the emulsion and trace needed for the design.',
          'Read the fragrance supplier’s cold-process notes and permitted use rate. Test fragrance behavior separately before using an elaborate design, and change one variable at a time.',
          'Keep a batch log with oil brands and lots, lye purity, formula, water concentration, temperatures, additives, blending pattern, and when thickening began.',
        ],
      },
      {
        heading: 'Questions makers ask',
        paragraphs: [
          'Can thick batter be made thin again? There is no dependable universal reversal. Smooth accelerated batter may simply need a simpler molding method; false trace, ricing, and separation need different responses.',
          'Does rapid thickening mean the soap is ruined? Not necessarily. A correctly formulated, fully emulsified batch may still become usable bars even if the design changes. Uncertain ingredients, wrong weights, and separation are different concerns and need assessment.',
          'Should the mold go straight into the oven? Not as a general rescue. This guide uses room-temperature molding only for the smooth, already-emulsified batter scenario.',
        ],
      },
    ],
    ingredients: [],
    equipment: [
      { id: 'silicone-spatula', name: 'Silicone spatula', searchTerm: 'silicone spatula for cold process soap making' },
      { id: 'soap-mold', name: 'Soap mold', searchTerm: 'silicone loaf mold cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soapmaking oils' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'curing-rack', name: 'Ventilated curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'christmas-ribbon-swirl-soap-recipe',
    title: 'Christmas Ribbon Swirl Soap Recipe',
    seoTitle: 'Christmas Ribbon Swirl Soap Recipe | SoapSpice',
    seoDescription: 'Make red, green, and ivory Christmas soap with a 500 g cold-process recipe, exact NaOH and water amounts, mica tips, ten illustrated steps, and safety notes.',
    kind: 'recipe',
    excerpt: 'Create a festive unscented cold-process loaf with cranberry-red and evergreen ribbons through an ivory base, using a measured four-oil blend and one gentle in-the-pot swirl.',
    publishedAt: '2026-11-22',
    author: 'SoapSpice',
    image: {
      src: '/images/christmas-ribbon-swirl-cover.jpeg',
      alt: 'Illustrated cold-process soap bars with cranberry-red, evergreen, and ivory ribbon swirls beside a holiday ribbon',
      width: 1536,
      height: 1024,
      caption: 'Illustrative holiday design; the finished colors and swirl pattern will vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on mold and cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'The listed amounts match SoapSpice’s current calculator for this exact oil blend at 5% superfat. The NaOH amount assumes 100% purity. Confirm the current calculator result and supplier specifications before making; the illustrations show an intended design, not a physically tested batch.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'At 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.63 g', note: 'Calculator estimate for this exact batch.' },
        { name: 'Fragrance', amount: '0 g', note: 'Unscented base.' },
        { name: 'Cranberry-red cold-process mica', amount: 'Supplier-directed rate', note: 'Use a soap-safe colorant and follow the supplier’s rate for the colored portion.' },
        { name: 'Evergreen-green cold-process mica', amount: 'Supplier-directed rate', note: 'Use a soap-safe colorant and follow the supplier’s rate for the colored portion.' },
      ],
      notes: [
        'Reserve 5 g of the measured olive oil for each mica dispersion. The 10 g total is part of the 225 g olive oil amount, not extra oil.',
        'SoapSpice estimates distilled water at about 22% of the complete pre-saponification batch for this calculator setting. This corresponds to about 30.2% lye concentration for the listed NaOH and water weights.',
        'The recipe is unscented. If you add fragrance, check the exact product’s cold-process behavior and rinse-off usage limit, then recalculate and make a small test batch.',
        'Plan a full 4–6 week cure. For a December 25 gift, start around early November so the bars have time to cure; assess the actual batch rather than promising a date based only on the calendar.',
      ],
    },
    body: [
      {
        heading: 'A festive red, green, and ivory swirl',
        paragraphs: [
          'This 500 g cold-process soap recipe brings cranberry-red and evergreen-green ribbons through a creamy ivory base. The colors come from soap-safe mica—not berries, pine needles, or kitchen ingredients—and each cut reveals a different pattern.',
          'The in-the-pot method keeps the design simple: color two small portions, pour them into the plain batter, make one broad sweep, and fill the mold. The base is unscented so you can focus on fluid batter and clean color separation.',
        ],
        bullets: [
          'Batch size: 500 g total oils',
          'Superfat: 5%; fragrance: none',
          'Active making time: about 60–90 minutes',
          'Cure: 4–6 weeks with airflow',
        ],
      },
      {
        heading: 'Check the formula before weighing',
        paragraphs: [
          'For the four oils listed, SoapSpice currently calculates 69.52 g sodium hydroxide (NaOH) at 5% superfat and 160.63 g distilled water. The NaOH figure assumes 100% purity; compare that assumption with your supplier’s product specification and confirm the current result in the calculator.',
          'The water amount is SoapSpice’s disclosed cold-process baseline, not a guarantee that every recipe or process needs the same liquid. Do not substitute an oil, change the batch size, or adjust superfat without calculating a new formula.',
        ],
        table: {
          caption: 'SoapSpice calculator amounts for this exact unscented batch',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil', '225 g (45%)'],
            ['Palm oil (regular palm)', '150 g (30%)'],
            ['Coconut oil (76°)', '100 g (20%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.52 g'],
            ['Distilled water', '160.63 g'],
            ['Fragrance', '0 g — unscented'],
          ],
        },
        bullets: [
          'In the cold-process calculator, select grams, sodium hydroxide (NaOH), and distilled water.',
          'Enter the exact four oil weights above, set superfat to 5%, and leave fragrance off.',
          'Validate the formula and compare the displayed results before you weigh anything.',
          'Use regular palm oil and 76° coconut oil; similarly named fats can have different SAP values.',
        ],
      },
      {
        heading: 'Choose colorants and gather equipment',
        paragraphs: [
          'Choose cranberry-red and evergreen-green cosmetic micas specifically rated for cold-process soap. Follow each colorant supplier’s use rate for the amount of batter being colored; there is no single dose that applies to every mica. Reserve 5 g olive oil for each color and disperse the mica smoothly in that measured oil.',
          'Keep about half the batter naturally ivory. No white pigment is needed. The red is only a color description—the recipe contains no cranberry.',
        ],
        bullets: [
          'Accurate gram scale, splash goggles, chemical-resistant gloves, and long sleeves',
          'Thermometer, stainless-steel pot, and a stable, lye-rated heat-resistant polypropylene pitcher',
          'Immersion blender, silicone spatulas, two batter pitchers, and small cups for the mica',
          'Silicone mold with at least 800 g batter capacity, soap cutter, ventilated curing rack, and a batch label',
          'Avoid aluminum and fragile glass for lye or raw batter contact.',
        ],
      },
      {
        heading: 'Work carefully with sodium hydroxide',
        paragraphs: [
          'Put on splash goggles, chemical-resistant gloves, and long sleeves before handling NaOH or raw soap batter. Work with ventilation on a stable, clear surface, keep children and pets away, and follow your lye supplier’s safety sheet and emergency guidance.',
          'Weigh the distilled water and NaOH separately. Slowly add NaOH to the water while stirring—never pour water onto dry NaOH. Keep your face away from the vapor and leave the hot solution to cool in a secure, ventilated place.',
        ],
      },
      {
        heading: 'Make the Christmas ribbon swirl, step by step',
        paragraphs: ['Set up every color cup and the mold before combining the cooled lye solution and oils. Keep protective equipment on while working with NaOH and raw batter.'],
        steps: [
          {
            text: 'Prepare the mold and colors. Clear distractions, put on your protective gear, and weigh the four oils. Reserve 5 g of the measured olive oil for each mica dispersion. Mix the red and green mica separately until smooth, then place both colors beside the mold.',
            images: [{
              src: '/images/christmas-ribbon-step-prepare-colors.jpeg',
              alt: 'Red and green soap-safe mica dispersions being prepared beside a soap mold',
              width: 627,
              height: 627,
              caption: 'Illustration: prepare both mica dispersions before blending the soap batter.',
            }],
          },
          {
            text: 'Prepare the lye solution. With ventilation, weigh 160.63 g distilled water into a stable, lye-rated pitcher and weigh 69.52 g NaOH separately. Slowly add the NaOH to the water while stirring. Avoid breathing the vapor or leaning over the pitcher, then leave the solution to cool securely.',
            images: [{
              src: '/images/christmas-ribbon-step-mix-lye-solution.jpeg',
              alt: 'Protective-gloved hands pouring sodium hydroxide into water in a lye-safe pitcher',
              width: 627,
              height: 627,
              caption: 'Illustration: always add sodium hydroxide to water, never water to dry NaOH.',
            }],
          },
          {
            text: 'Melt and combine the oils. Thoroughly stir the palm oil supply before weighing the 150 g portion so it is evenly distributed. Melt the coconut oil, then combine all four base oils except the 10 g olive oil reserved for color. Aim for about 38–43°C (100–110°F), keeping hard fats fully liquid; use a thermometer rather than touch.',
            images: [{
              src: '/images/christmas-ribbon-step-combine-oils.jpeg',
              alt: 'Soapmaking oils being melted and combined in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Illustration: melt and combine the measured oils while keeping hard fats liquid.',
            }],
          },
          {
            text: 'Blend to a stable light trace. Slowly pour the cooled lye solution into the oils. Submerge the blender head before switching it on. Alternate brief pulses with hand stirring until the batter is uniformly emulsified, has no oily streaks, and leaves a faint trail. Stop while it is still fluid. Thickness from cooling fats does not prove emulsification.',
            images: [{
              src: '/images/christmas-ribbon-step-light-trace.jpeg',
              alt: 'Immersion blender mixing pale soap batter in a lye-safe container',
              width: 627,
              height: 627,
              caption: 'Illustration: blend only until the batter is evenly emulsified and still fluid.',
            }],
          },
          {
            text: 'Divide and color. Keep about half of the batter plain in the main pot. Transfer about one quarter to each of two pitchers. Stir the red dispersion into one portion and the green into the other by hand, scraping the sides. Work promptly so the batter remains fluid.',
            images: [{
              src: '/images/christmas-ribbon-step-divide-color.jpeg',
              alt: 'Red, green, and ivory soap batter portions separated in pouring pitchers',
              width: 627,
              height: 627,
              caption: 'Illustration: divide the batter into two colored portions and an ivory base.',
            }],
          },
          {
            text: 'Return the colors to the pot. Pour the red batter into one side of the ivory base and the green into the opposite side, one after the other. Hold each pitcher close to the surface to limit splashing and keep the colors distinct.',
            images: [{
              src: '/images/christmas-ribbon-step-return-colors.jpeg',
              alt: 'Red and green soap batter being poured into opposite sides of an ivory base',
              width: 627,
              height: 627,
              caption: 'Illustration: pour the two colors into opposite sides of the ivory batter.',
            }],
          },
          {
            text: 'Make one slow sweep. Draw a spatula down through the batter and across the bottom in one broad, gentle sweep. Stop while red, green, and ivory ribbons remain visible. Repeated stirring can blend the complementary colors into a muted shade.',
            images: [{
              src: '/images/christmas-ribbon-step-slow-sweep.jpeg',
              alt: 'A spatula making one gentle sweep through red, green, and ivory soap batter',
              width: 627,
              height: 627,
              caption: 'Illustration: one broad sweep connects the colors without overmixing.',
            }],
          },
          {
            text: 'Fill the mold. Pour the batter along the mold in a steady stream. Tap the mold gently on a protected counter to release larger air pockets. Leave the top simple, cover against dust without trapping excessive heat, and set the mold on a secure, heat-safe surface. Avoid oven processing or heavy insulation for this batch.',
            images: [{
              src: '/images/christmas-ribbon-step-pour-mold.jpeg',
              alt: 'Red, green, and ivory soap batter being poured into a loaf mold',
              width: 627,
              height: 627,
              caption: 'Illustration: fill the prepared mold with the gently swirled batter.',
            }],
          },
          {
            text: 'Unmold and cut. Check after 24–48 hours and wait longer if the loaf dents or sticks. Wear gloves to handle young soap. Once it releases cleanly and holds its shape, cut on a stable surface into bars about 2.5 cm (1 inch) wide, keeping fingers clear of the blade.',
            images: [{
              src: '/images/christmas-ribbon-step-unmold-cut.jpeg',
              alt: 'A firm Christmas ribbon swirl soap loaf being cut into bars',
              width: 887,
              height: 887,
              caption: 'Illustration: wait until the loaf holds its shape before cutting.',
            }],
          },
          {
            text: 'Cure the bars with airflow. Space them on a nonreactive rack in a cool, dry, ventilated area for 4–6 weeks. Turn them periodically and record the batch date. A full cure helps firmness and longevity, but cannot correct incorrect lye weights or an incompletely mixed batch.',
            images: [{
              src: '/images/christmas-ribbon-step-cure-rack.jpeg',
              alt: 'Red, green, and ivory soap bars spaced apart on a ventilated curing rack',
              width: 887,
              height: 887,
              caption: 'Illustration: leave space around bars for airflow during the cure.',
            }],
          },
        ],
      },
      {
        heading: 'Plan gifting, scent, and simple presentation',
        paragraphs: [
          'If you are making holiday gifts, plan the batch at least six weeks before giving it, with extra time for a small test batch. A batch made on November 22 reaches four weeks on December 20 and six weeks on January 3. Do not promise a Christmas-ready date simply because four weeks have passed; assess the actual bars.',
          'After curing, wrap dry bars with a breathable paper band and ribbon. Label the ingredients, batch date, and any fragrance used. Keep damp soap out of airtight wrapping and ask recipients to let each bar drain between uses.',
          'This formula is unscented. For a scented variation, choose a specific fragrance documented for cold-process soap, check the current rinse-off limit and acceleration or discoloration information, and follow the lower applicable supplier or IFRA limit. Revalidate the formula because adding fragrance may change the calculator’s liquid estimate. Do not improvise an unmeasured holiday blend.',
        ],
      },
      {
        heading: 'Troubleshooting the colors and batter',
        table: {
          caption: 'Common observations and a careful next step',
          headers: ['What you notice', 'A practical next step'],
          rows: [
            ['Red looks pink or green looks pale', 'Mica color varies by product and dose. Choose cold-process-tested colorants and follow supplier guidance.'],
            ['The colors blend into a muddy shade', 'Use more ivory contrast and make only one gentle sweep next time.'],
            ['Batter becomes thick but stays smooth', 'If it is already evenly emulsified with no separation, stop powered blending and spoon it into the mold for a simpler finish.'],
            ['Batter looks waxy, grainy, or separated', 'Do not assume it is ready to mold. Check temperatures, weights, and emulsion; get recipe-specific guidance.'],
            ['Bars are soft at unmolding', 'Wait another day and check again. Softness alone does not prove a formula error.'],
            ['Oil weeps or liquid pockets appear', 'Isolate and assess the batch. Do not use or gift questionable soap; curing cannot fix every defect.'],
          ],
        },
        paragraphs: [
          'The illustrations are AI-generated instructional images, not documentation of a physically made batch. Wear splash goggles as well as gloves and sleeves, and rely on your exact ingredients, measurements, and supplier instructions.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 5 g each for the two mica dispersions; included in the total.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Calculated at 5% superfat and assumes 100% NaOH purity. Check supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g', searchTerm: 'distilled water for soap making' },
      { id: 'cranberry-red-mica', name: 'Cranberry-red cold-process mica', searchTerm: 'cranberry red mica cold process soap colorant', note: 'Optional; use only within the supplier’s recommended rate.' },
      { id: 'evergreen-green-mica', name: 'Evergreen-green cold-process mica', searchTerm: 'evergreen green mica cold process soap colorant', note: 'Optional; use only within the supplier’s recommended rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Accurate digital scale', searchTerm: 'digital scale for cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and protective clothing', searchTerm: 'protective long sleeve work clothing soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-pitchers', name: 'Two batter pitchers', searchTerm: 'spouted pouring pitchers soap making swirl' },
      { id: 'mica-cups', name: 'Small mica mixing cups', searchTerm: 'small cups for soap mica colorants' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatulas soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'loaf-mold', name: 'Silicone loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight blade', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Ventilated curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'christmas-confetti-soap-recipe',
    title: 'Christmas Confetti Soap Recipe',
    seoTitle: 'Christmas Confetti Soap Recipe | SoapSpice',
    seoDescription: 'Turn fully cured red and green soap offcuts into a fresh 500 g cold-process confetti loaf, with exact NaOH and water, safety steps, and illustrated directions.',
    kind: 'recipe',
    excerpt: 'Fold clean, fully cured red and green soap chips into a fresh unscented ivory base for a festive confetti loaf—with a clear distinction between cured add-ins and oils that need lye.',
    publishedAt: '2026-11-23',
    author: 'SoapSpice',
    image: {
      src: '/images/christmas-confetti-soap-cover.jpeg',
      alt: 'Ivory soap bars with small red and green cured-soap confetti pieces beside a holiday ribbon',
      width: 1536,
      height: 1024,
      caption: 'Illustrative confetti design; the chip pattern and finished bars will vary.',
    },
    recipeDetails: {
      yield: 'About 8–10 bars, depending on mold and cut size',
      oilWeight: '500 g fresh base oils',
      superfat: '5%',
      cure: '4–6 weeks for the new loaf',
      scent: 'Unscented fresh base; check the known fragrance history of the cured chips',
      validationNote: 'The fresh 500 g oil base matches SoapSpice’s current calculator at 5% superfat. Its 69.52 g NaOH amount assumes 100% purity. Cured soap chips are a separate 50 g design addition: do not enter them as oils or calculate extra lye for them. Check the current calculator and supplier specifications before making.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'For the fresh base at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.63 g', note: 'Calculator estimate for the fresh base.' },
        { name: 'Fragrance for fresh base', amount: '0 g', note: 'Unscented base.' },
        { name: 'Fully cured red soap offcuts', amount: '25 g', note: 'Separate design addition; use clean, sound offcuts with known ingredients.' },
        { name: 'Fully cured green soap offcuts', amount: '25 g', note: 'Separate design addition; do not calculate new lye for cured chips.' },
      ],
      notes: [
        'The fresh base is 500 g oils + 69.52 g NaOH + 160.63 g water = 730.15 g before cure. The 50 g cured chips bring the planned loaf to about 780.15 g before cure.',
        'Choose a mold that holds at least 900 g. The cured chips are not raw oils and are not included in the SoapSpice lye calculation.',
        'Use only clean, unused, fully cured soap with known ingredients and fragrance history. Offcuts from this same base are preferred; reject moldy, rancid, weeping, lye-heavy, or otherwise questionable bars.',
        'Keep the original ingredient records for the chips so the finished gift can be labeled accurately.',
      ],
    },
    body: [
      {
        heading: 'Turn sound soap offcuts into confetti',
        paragraphs: [
          'Small pieces of previously made soap create the color in this Christmas confetti design. Red and evergreen chips are folded into a new ivory cold-process base, so each slice shows a different scatter of color.',
          'This recipe makes a fresh 500 g oil base and adds 50 g of fully cured soap offcuts. The cured pieces are a design additive—not raw oil. Do not enter them in the calculator, and do not calculate new NaOH for them.',
        ],
        bullets: [
          'Fresh base: 500 g oils, 5% superfat, unscented',
          'Design addition: 25 g red and 25 g green fully cured soap chips',
          'Expected loaf weight before cure: about 780.15 g',
          'Use a mold with at least 900 g capacity',
          'Allow about 60–90 minutes to make, 24–48 hours or longer before cutting, and 4–6 weeks to cure the new loaf',
        ],
      },
      {
        heading: 'Fresh base formula and calculator check',
        paragraphs: [
          'For the exact four-oil base below, SoapSpice currently calculates 69.52 g sodium hydroxide (NaOH) at 5% superfat and 160.63 g distilled water. This NaOH amount assumes 100% purity. Confirm your current calculator result, oil types, supplier SAP information, and lye purity before weighing.',
          'The water is SoapSpice’s disclosed cold-process baseline. It applies to the fresh oils and alkali—not the cured soap pieces. Recalculate for oil substitutions, a different batch size, or a fragrance change; never guess at a new lye amount.',
        ],
        table: {
          caption: 'Fresh base amounts from the SoapSpice calculator',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil', '225 g (45%)'],
            ['Palm oil (regular palm)', '150 g (30%)'],
            ['Coconut oil (76°)', '100 g (20%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total fresh oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.52 g'],
            ['Distilled water', '160.63 g'],
            ['Fresh-base fragrance', '0 g — unscented'],
            ['Cured soap chips', '50 g total — separate design addition'],
          ],
        },
        bullets: [
          'Select grams, sodium hydroxide (NaOH), and distilled water in the cold-process calculator.',
          'Enter the four fresh oils and weights above, set superfat to 5%, keep fragrance unscented, and validate.',
          'Do not count the cured red and green soap chips as oils or add lye for them.',
          'The chips can contain fragrance from their original recipe. Use only bars with known ingredient records and include those details when labeling the new batch.',
        ],
      },
      {
        heading: 'Choose safe cured soap pieces',
        paragraphs: [
          'Use 25 g red and 25 g green of clean, unused, sound cold-process soap that has completed its cure. Offcuts from the same base are preferred because different recipes can shrink or behave differently. The original ingredients and any fragrance must be known.',
          'Reject rancid, moldy, weeping, lye-heavy, or otherwise questionable bars. Confetti is a decorative technique, not a way to make defective or unidentified soap safe. Cut the usable pieces into small, even chips about 3–5 mm across and leave out dusty crumbs and unusually large chunks.',
        ],
      },
      {
        heading: 'Gather equipment and protect your workspace',
        paragraphs: [
          'Set out a reliable gram scale, thermometer, immersion blender, silicone spatulas, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, and batter cups. Prepare a stable cutting board and sharp knife for the cured offcuts, plus a loaf mold with at least 900 g capacity for this design.',
          'Wear splash goggles, chemical-resistant gloves, and long sleeves. Work with ventilation, keep children and pets away, and avoid aluminum or fragile glass for raw soap or the lye setup.',
        ],
      },
      {
        heading: 'Prepare the chips and make the fresh base',
        paragraphs: ['Prepare the offcuts first so they are ready to fold in when the base reaches a stable medium trace. Keep protective gear on during all work with NaOH and raw batter.'],
        steps: [
          {
            text: 'Chop the offcuts. On a stable cutting board, keep your fingers clear of the blade and cut known, cured red and green bars into even pieces about 3–5 mm across. Do not use moldy, rancid, weeping, lye-heavy, or unidentified soap.',
            images: [{
              src: '/images/christmas-confetti-step-chop-offcuts.jpeg',
              alt: 'Red and green fully cured soap offcuts being cut into small confetti chips',
              width: 512,
              height: 512,
              caption: 'Illustration: cut only sound, known cured soap into small even chips.',
            }],
          },
          {
            text: 'Weigh a modest chip load. Measure 25 g of red and 25 g of green chips. Keep them dry and at room temperature; leave out tiny dusty crumbs and unusually large chunks. Carry forward the original ingredient and fragrance records.',
            images: [{
              src: '/images/christmas-confetti-step-weigh-chips.jpeg',
              alt: 'Red and green soap chips weighed together on a digital scale',
              width: 512,
              height: 512,
              caption: 'Illustration: weigh 25 g of each color for a total 50 g addition.',
            }],
          },
          {
            text: 'Prepare the lye solution. Weigh 160.63 g distilled water and 69.52 g NaOH separately. Wearing goggles, gloves, and sleeves, slowly add the NaOH to the water while stirring—never water onto NaOH. Avoid the hot vapor, let the solution cool securely with ventilation, and follow the supplier safety sheet. For exposure, rinse with running water and follow the supplier’s emergency guidance; do not use vinegar.',
            images: [{
              src: '/images/christmas-confetti-step-prepare-lye.jpeg',
              alt: 'Protective-gloved hands adding sodium hydroxide to water in a lye-safe pitcher',
              width: 627,
              height: 627,
              caption: 'Illustration: add sodium hydroxide to water and leave the hot solution to cool safely.',
            }],
          },
          {
            text: 'Melt and combine the oils. Thoroughly melt and mix the palm oil before weighing its 150 g portion. Melt the coconut oil, then combine the palm, coconut, olive, and castor oils. Aim for oils and lye solution around 38–43°C (100–110°F), with every hard fat fully liquid.',
            images: [{
              src: '/images/christmas-confetti-step-combine-oils.jpeg',
              alt: 'Soapmaking oils being melted and stirred in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Illustration: melt and combine the fresh base oils before mixing.',
            }],
          },
          {
            text: 'Make the fresh base. Slowly pour the cooled lye solution into the oils. Keep the immersion-blender head submerged and alternate brief pulses with hand stirring until the batter reaches stable emulsification and medium trace that can suspend small chips. A thick mass from cooled fats is not a reliable emulsion check.',
            images: [{
              src: '/images/christmas-confetti-step-blend-base.jpeg',
              alt: 'Immersion blender mixing fresh ivory soap batter to medium trace',
              width: 512,
              height: 512,
              caption: 'Illustration: blend the fresh base until evenly emulsified and able to suspend the chips.',
            }],
          },
        ],
      },
      {
        heading: 'Fold in the chips, fill, and cure',
        paragraphs: ['Once the base is at a stable medium trace, work gently so the chips stay intact and distribute through the loaf.'],
        steps: [
          {
            text: 'Fold the chips through by hand with a silicone spatula, scraping the bottom so the colors distribute evenly. Do not stick-blend after adding the chips; blending can chop them up and smear their colors.',
            images: [{
              src: '/images/christmas-confetti-step-fold-chips.jpeg',
              alt: 'Red and green cured soap chips being folded into fresh ivory soap batter by hand',
              width: 512,
              height: 512,
              caption: 'Illustration: fold in the measured chips by hand rather than stick-blending.',
            }],
          },
          {
            text: 'Fill and settle the mold. Spoon the mixture into a mold holding at least 900 g, working into the corners. Smooth the top without pulling chips out. Tap gently on a protected counter to settle larger gaps, cover against dust, and leave the loaf securely at room temperature without forced heating.',
            images: [{
              src: '/images/christmas-confetti-step-fill-mold.jpeg',
              alt: 'Ivory soap batter with red and green confetti chips being spooned into a loaf mold',
              width: 512,
              height: 512,
              caption: 'Illustration: spoon the confetti batter into the mold and work it into the corners.',
            }],
          },
          {
            text: 'Check firmness after 24–48 hours and wait longer if the loaf dents or sticks. Unmold with gloves and cut crosswise on a stable surface. Although the chips were cured, the surrounding fresh soap is new: cure the whole batch for 4–6 weeks with airflow. Keep the original chip records linked to the new batch for accurate gift labeling.',
            images: [{
              src: '/images/christmas-confetti-step-cut-cure.jpeg',
              alt: 'A firm Christmas confetti soap loaf being cut into bars',
              width: 512,
              height: 512,
              caption: 'Illustration: cut once the loaf is firm, then cure the entire new batch.',
            }],
          },
        ],
      },
      {
        heading: 'Cure, troubleshoot, and plan gifting',
        paragraphs: [
          'Space the bars on a nonreactive rack in a dry, ventilated area for 4–6 weeks, turning them periodically. Record the new batch date and exact ingredients. Curing can improve firmness, but it cannot correct a lye-weighing error or a separated batch. Wrap only dry, cured bars in breathable paper and keep them dry between uses.',
          'Allow at least six weeks before gifting, plus time for a small test batch. A batch made November 22 reaches four weeks on December 20 and six weeks on January 3; do not promise Christmas readiness from the calendar alone. If there is not enough cure time, choose an already-cured batch rather than rushing the new loaf.',
        ],
        table: {
          caption: 'Common confetti results and adjustments for another batch',
          headers: ['What you see', 'What to adjust'],
          rows: [
            ['Chips settle at the bottom', 'The fresh batter may have been too fluid or the chips too large. Use smaller, even chips and a stable medium trace.'],
            ['Gaps surround the chips', 'Pieces may be too large or the batter too thick. Use smaller chips and press batter gently around them while filling.'],
            ['Only unknown scraps are available', 'Do not use them. Confetti is a design technique, not a way to make unidentified or defective soap safe.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Assumes 100% purity. Check supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g', searchTerm: 'distilled water for soap making' },
      { id: 'cured-soap-offcuts', name: 'Cured soap offcuts · 25 g red + 25 g green', searchTerm: 'red green cured soap embeds confetti soap', note: 'Reuse sound, fully cured soap with known ingredients and fragrance history; do not use questionable scraps.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Reliable gram scale', searchTerm: 'digital scale for cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatulas soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-cups', name: 'Batter cups', searchTerm: 'soap making batter pouring cups' },
      { id: 'cutting-board-knife', name: 'Stable cutting board and sharp knife', searchTerm: 'cutting board kitchen knife soap making embeds' },
      { id: 'loaf-mold', name: 'Loaf mold · at least 900 g capacity', searchTerm: '900 g silicone loaf mold cold process soap making' },
      { id: 'soap-cutter', name: 'Soap cutter', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Ventilated curing rack', searchTerm: 'wire curing rack handmade soap bars' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and protective clothing', searchTerm: 'protective long sleeve work clothing soap making' },
    ],
  },
  {
    slug: 'gingerbread-inspired-oatmeal-soap-recipe',
    title: 'Gingerbread-Inspired Oatmeal Soap Recipe',
    seoTitle: 'Gingerbread Oatmeal Soap Recipe | SoapSpice',
    seoDescription: 'Make gingerbread-inspired oatmeal cold-process soap with a 500 g oil recipe, 2 g colloidal oatmeal, brown mica, safe NaOH steps, spoon-plop design, and cure tips.',
    kind: 'recipe',
    excerpt: 'Create a warm brown-and-cream holiday bar with fine colloidal oatmeal and a relaxed spoon-plop pattern. The recipe is unscented and uses no kitchen spices.',
    publishedAt: '2026-11-24',
    author: 'SoapSpice',
    image: {
      src: '/images/gingerbread-oatmeal-cover.jpeg',
      alt: 'Brown and cream oatmeal soap bars arranged beside a red holiday ribbon',
      width: 1536,
      height: 1024,
      caption: 'Illustrative recipe artwork; real bar colors, texture, and pattern will vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'The 500 g oil base matches the current SoapSpice calculator at 5% superfat: 69.52 g NaOH and 160.63 g distilled water, assuming 100% NaOH purity. Confirm supplier SAP values, oil types, NaOH purity, and measurements before making.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.63 g', note: 'SoapSpice’s disclosed cold-process baseline for this formula.' },
        { name: 'Cosmetic colloidal oatmeal', amount: '2 g', note: 'Use only if it falls within the supplier’s recommended soap-use range.' },
        { name: 'Cosmetic brown mica', amount: 'As directed by supplier', note: 'Choose a colorant rated for cold-process soap; disperse in 5 g of the measured olive oil.' },
      ],
      notes: [
        'Reserve 15 g of the measured 225 g olive oil for the colloidal-oatmeal slurry and another 5 g for the mica. Do not add extra oil.',
        '“Gingerbread-inspired” describes the warm brown-and-cream design. This recipe is unscented and does not use ginger, cinnamon, or cookie pieces.',
        'The 2 g oatmeal addition and mica are design additives, not base oils; keep them out of the lye calculation.',
      ],
    },
    body: [
      {
        heading: 'Warm holiday colors without kitchen spices',
        paragraphs: [
          'This cold-process recipe uses a familiar 500 g blend of olive, regular palm, coconut, and castor oils. Two grams of finely milled colloidal oatmeal are stirred into the emulsified batter, which is then divided into cream and brown portions for a relaxed spoon-plop pattern.',
          'The gingerbread inspiration is visual only: the batch is unscented and contains no kitchen ginger, cinnamon, or cookie pieces. The cover is illustrative artwork, so real bars will vary in color and pattern.',
        ],
        bullets: [
          '500 g base oils at 5% superfat',
          '2 g cosmetic colloidal oatmeal, subject to the supplier’s usage guidance',
          'Brown cosmetic mica dispersed in 5 g of the measured olive oil',
          'About 60–90 minutes to make, 24–48 hours or longer before cutting, and 4–6 weeks to cure',
          'Beginner-friendly design after practicing a plain batch and learning safe NaOH handling',
        ],
      },
      {
        heading: 'Formula and calculator check',
        paragraphs: [
          'For the four listed oils, SoapSpice calculates 69.52 g sodium hydroxide (NaOH) at 5% superfat and 160.63 g distilled water. The NaOH amount assumes 100% purity. The water is the calculator’s disclosed cold-process baseline, not an ideal amount for every formula or process.',
          'Before weighing, confirm that your palm oil is regular palm oil—not palm kernel oil—and that your coconut oil is 76°. Check supplier SAP information and the NaOH label, then validate the exact oil weights in the calculator. Recalculate if you change an oil, its weight, superfat, or liquid setting.',
        ],
        bullets: [
          'Enter olive oil 225 g, regular palm oil 150 g, 76° coconut oil 100 g, and castor oil 25 g.',
          'Set superfat to 5%, select distilled water, and keep fragrance at zero for an unscented batch.',
          'Do not enter colloidal oatmeal or mica as oils, and do not include the reserved 20 g olive oil a second time.',
        ],
      },
      {
        heading: 'Prepare equipment and handle NaOH carefully',
        paragraphs: [
          'Set out a reliable gram scale, thermometer, immersion blender, silicone spatulas, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, batter cups, and a silicone loaf mold with at least 800 g capacity. Wear splash goggles, chemical-resistant gloves, and long sleeves. Work with ventilation and keep children and pets away.',
          'Use dedicated soapmaking equipment. Keep aluminum and fragile glass away from raw soap and the lye solution. Follow the NaOH supplier’s safety instructions; slowly add NaOH to measured distilled water while stirring—never pour water onto dry NaOH. Avoid the rising vapor and leave the hot solution to cool in a secure, ventilated place.',
        ],
        images: [{
          src: '/images/gingerbread-oatmeal-step-prepare-lye.jpeg',
          alt: 'Gloved hands adding sodium hydroxide to water in a heat-resistant pitcher',
          width: 627,
          height: 627,
          caption: 'Illustration: always add sodium hydroxide to water, never water to dry NaOH.',
        }],
      },
      {
        heading: 'Make the oatmeal soap, step by step',
        paragraphs: [
          'Measure and set out each ingredient before you begin. Keep protective gear on while handling NaOH and raw batter. The colored pattern is designed to stay broad and rustic rather than form a fine swirl.',
        ],
        steps: [
          {
            text: 'Prepare the additives. Weigh 2 g cosmetic colloidal oatmeal and mix it with 15 g olive oil reserved from the measured 225 g until smooth. Separately disperse the brown mica in another 5 g of that same measured olive oil. Keep both cups labeled and ready; the total reserved oil is 20 g, not extra oil.',
            images: [{
              src: '/images/gingerbread-oatmeal-step-measure-powders.jpeg',
              alt: 'A scale, measured colloidal oatmeal, brown mica, and soapmaking tools arranged before mixing',
              width: 599,
              height: 437,
              caption: 'Illustration: weigh the powders and reserve measured olive oil for each dispersion.',
            }],
          },
          {
            text: 'Prepare the lye solution. Weigh 160.63 g distilled water and 69.52 g NaOH separately. Wearing splash goggles, gloves, and sleeves, slowly add the NaOH to the water while stirring. Never pour water onto NaOH. Keep your face back, avoid the vapor, and let the solution cool securely with ventilation.',
            images: [{
              src: '/images/gingerbread-oatmeal-step-mix-lye.jpeg',
              alt: 'Protective-gloved hands pouring liquid into a lye-safe pitcher during soap preparation',
              width: 600,
              height: 437,
              caption: 'Illustrative lye setup; follow the written direction to add NaOH to water, then let the solution cool safely.',
            }],
          },
          {
            text: 'Melt and combine the oils. Thoroughly melt and stir the palm oil before weighing its 150 g portion. Melt the coconut oil, then combine it with the remaining olive oil and castor oil; keep the 20 g reserved olive oil in its two additive cups. Aim for the oils and lye solution to be about 38–43°C (100–110°F), with hard fats fully liquid. Slowly pour the lye solution into the oils and alternate brief submerged blender pulses with hand stirring until the batter is evenly emulsified and reaches a light trace.',
            images: [{
              src: '/images/gingerbread-oatmeal-step-combine-oils.jpeg',
              alt: 'A soapmaker stirring melted oils in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Illustration: melt and combine the measured oils while keeping hard fats liquid.',
            }],
          },
          {
            text: 'Add the oatmeal slurry. Scrape the entire smooth oatmeal-and-oil slurry into the emulsified batter and stir it through by hand. Check the sides and bottom for clumps. Add the prepared slurry, not a heap of dry oatmeal powder.',
            images: [{
              src: '/images/gingerbread-oatmeal-step-stir-oatmeal.jpeg',
              alt: 'A spatula stirring a smooth oatmeal slurry through emulsified soap batter',
              width: 599,
              height: 437,
              caption: 'Illustration: stir in the smooth oatmeal slurry; do not add dry powder as a pile.',
            }],
          },
          {
            text: 'Divide and color. Split the batter approximately in half. Stir the brown mica dispersion into one half and leave the other half cream. Work promptly and aim for a soft, spoonable consistency; if the batter is already evenly emulsified and thickening, stop powered blending.',
            images: [{
              src: '/images/gingerbread-oatmeal-step-divide-colors.jpeg',
              alt: 'Cream and warm brown soap batter separated into two pouring containers',
              width: 600,
              height: 437,
              caption: 'Illustration: color one half brown and keep the other half cream.',
            }],
          },
          {
            text: 'Spoon-plop the pattern. Alternate generous spoonfuls of brown and cream batter along the mold, gently pressing batter into the corners. When the mold is filled, make one shallow pass across the top with a spoon. Do not churn the whole loaf; tap the mold lightly on a protected counter to settle larger air pockets.',
            images: [{
              src: '/images/gingerbread-oatmeal-step-spoon-plop.jpeg',
              alt: 'Brown and cream soap batter spooned in alternating dollops into a loaf mold',
              width: 599,
              height: 438,
              caption: 'Illustration: alternate large spoonfuls for a relaxed two-tone pattern.',
            }],
          },
          {
            text: 'Unmold, slice, and cure. Check the loaf after 24–48 hours and wait longer if it dents or sticks. Wearing gloves, unmold only when it releases cleanly and holds its shape, then cut bars about 2.5 cm (1 inch) thick on a stable surface. Space them on a nonreactive rack in a dry, ventilated place for 4–6 weeks, turning periodically.',
            images: [{
              src: '/images/gingerbread-oatmeal-step-cut-loaf.jpeg',
              alt: 'A brown-and-cream soap loaf being sliced into bars with a wire cutter',
              width: 600,
              height: 438,
              caption: 'Illustration: wait until the loaf holds its shape, then cut and cure the new bars.',
            }],
          },
        ],
      },
      {
        heading: 'Cure, troubleshoot, and plan gifts',
        paragraphs: [
          'Record the batch date and exact ingredients, including the colloidal oatmeal and colorant. Curing improves firmness but cannot correct a lye-weighing error or an incompletely mixed batch. Wrap only dry, cured bars in breathable paper and include an accurate ingredient list.',
          'Allow at least six weeks before gifting, plus time to assess the bars. Do not promise readiness from the calendar alone. Because this recipe contains oats, do not give it to someone with an oat allergy; avoid sensitive-skin or treatment claims.',
        ],
        table: {
          caption: 'Common results and a practical adjustment',
          headers: ['What you notice', 'What to check next time'],
          rows: [
            ['Visible oatmeal lumps', 'Disperse the colloidal oatmeal into a smooth oil slurry and scrape it into the whole batch.'],
            ['Batter thickens quickly', 'Powders and mixing can shorten working time. Stop once evenly emulsified and use the spoon-plop pattern while it remains workable.'],
            ['Brown looks lighter or darker', 'Mica color varies by supplier and dose. Use a cold-process-rated colorant at its stated rate and test small changes.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 15 g for the oatmeal slurry and 5 g for the mica; both amounts are included in the 225 g total.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Assumes 100% purity. Check the product label and supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g', searchTerm: 'distilled water for soap making' },
      { id: 'colloidal-oatmeal', name: 'Cosmetic colloidal oatmeal · 2 g', searchTerm: 'cosmetic colloidal oatmeal powder soap making', note: 'Check the supplier’s usage range for soap.' },
      { id: 'brown-mica', name: 'Brown cosmetic mica · supplier rate', searchTerm: 'brown mica cold process soap colorant', note: 'Use a colorant rated for cold-process soap and follow its supplier’s rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Reliable gram scale', searchTerm: 'digital scale for cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'silicone-spatula', name: 'Silicone spatulas', searchTerm: 'silicone spatulas soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-cups', name: 'Small batter cups', searchTerm: 'soap making batter pouring cups' },
      { id: 'loaf-mold', name: 'Loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and protective clothing', searchTerm: 'protective long sleeve work clothing soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight blade', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Ventilated curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'candy-cane-stripe-soap-recipe',
    title: 'Candy-Cane Stripe Cold-Process Soap Recipe',
    seoTitle: 'Candy Cane Stripe Soap Recipe | SoapSpice',
    seoDescription: 'Make five crisp red-and-ivory layers with a 500 g cold-process soap recipe, exact NaOH and water weights, red mica guidance, illustrated steps, and cure tips.',
    kind: 'recipe',
    excerpt: 'Build five clean ivory and red layers in one unscented cold-process loaf with a measured 500 g oil formula and careful pouring directions.',
    publishedAt: '2026-11-26',
    author: 'SoapSpice',
    image: {
      src: '/images/candy-cane-stripe-cover.jpeg',
      alt: 'Illustration of handmade soap bars with five alternating ivory and red horizontal stripes',
      width: 1536,
      height: 1024,
      caption: 'Illustrative candy-cane stripe design; real colors, layers, and finished bars will vary.',
    },
    recipeDetails: {
      yield: 'About 8–10 bars, depending on mold and cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'The listed 500 g oil blend was checked against the SoapSpice calculator at 5% superfat: 69.52 g NaOH and 160.63 g distilled water. The NaOH amount assumes 100% purity. Confirm supplier SAP values, oil types, NaOH purity, and measurements before making.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.63 g', note: 'SoapSpice’s disclosed cold-process baseline for this formula.' },
        { name: 'Red cosmetic mica', amount: 'At the supplier’s rate', note: 'Use a colorant rated for cold-process soap; disperse in 5 g of the measured olive oil.' },
        { name: 'Fragrance', amount: '0 g', note: 'This recipe is an unscented fresh base.' },
      ],
      notes: [
        'Reserve 5 g of the measured 225 g olive oil to disperse the red mica. Do not add it as extra oil.',
        'Divide the batter approximately 60% ivory and 40% red. Make five roughly equal layers in this order: ivory, red, ivory, red, ivory.',
        'The lye amount assumes 100% NaOH purity. Recalculate if you change the oil blend, weights, superfat, or liquid setting.',
        'The water amount is SoapSpice’s disclosed cold-process starting baseline, not an optimum inferred for every formula or process.',
      ],
    },
    body: [
      {
        heading: 'Five clean layers, one simple design',
        paragraphs: [
          'This candy-cane-inspired loaf uses three ivory bands separated by two red bands. Rather than making a complicated swirl, the design depends on a stable emulsion, medium batter consistency, gentle pouring, and completing all five layers in one session.',
          'The holiday name describes the look only. The fresh soap base is unscented; it contains no peppermint or other fragrance.',
        ],
        bullets: [
          '500 g of base oils with a 5% superfat',
          'About 60% ivory batter and 40% red batter',
          'Five roughly equal layers: ivory, red, ivory, red, ivory',
          'Allow about 60–90 minutes to make, 24–48 hours or longer before cutting, and 4–6 weeks to cure',
        ],
      },
      {
        heading: 'Formula and calculator check',
        paragraphs: [
          'For this exact oil blend, SoapSpice calculates 69.52 g sodium hydroxide (NaOH) at 5% superfat and 160.63 g distilled water. The NaOH amount assumes 100% purity. Confirm your oil types, supplier SAP information, NaOH purity, and weights before making.',
          'In the cold-process calculator, choose grams, enter the four oils and weights below, set superfat to 5%, select distilled water, and leave fragrance at zero. Validate the formula again if you change any ingredient or setting.',
        ],
        table: {
          caption: 'Candy-cane stripe soap formula',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil', '225 g (45%)'],
            ['Regular palm oil', '150 g (30%)'],
            ['Coconut oil (76°)', '100 g (20%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.52 g'],
            ['Distilled water', '160.63 g'],
            ['Red cosmetic mica', 'Supplier rate; disperse in 5 g of measured olive oil'],
            ['Fragrance', '0 g — unscented'],
          ],
        },
        bullets: [
          'Use regular palm oil, not palm kernel oil, and coconut oil listed as 76°.',
          'Melt and mix palm oil thoroughly before weighing so the portion is representative.',
          'The red mica is a design addition, not a base oil; keep it out of the lye calculation.',
        ],
      },
      {
        heading: 'Equipment and NaOH safety',
        paragraphs: [
          'Set out a reliable gram scale, thermometer, immersion blender, silicone spatulas, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, batter cups, and a silicone loaf mold that holds at least 800 g of batter. Five small cups can make it easier to weigh the layers.',
          'Wear splash goggles, chemical-resistant gloves, and long sleeves. Work with ventilation, keep children and pets away, and use dedicated soapmaking equipment. Avoid aluminum and fragile glass for raw soap or the lye setup.',
          'Read the NaOH supplier’s safety sheet first. Slowly add sodium hydroxide to measured distilled water while stirring—never pour water onto dry NaOH. Avoid breathing the hot vapor and leave the solution to cool securely. For exposure, rinse with running water and follow the supplier’s emergency guidance.',
        ],
        images: [{
          src: '/images/candy-cane-stripe-prepare-lye.jpeg',
          alt: 'Gloved soapmaker carefully pouring sodium hydroxide beads into water in a lye-safe pitcher',
          width: 627,
          height: 627,
          caption: 'Illustration: add NaOH to water slowly while wearing protective equipment.',
        }],
      },
      {
        heading: 'Make the candy-cane layers step by step',
        paragraphs: [
          'Keep your protective gear on while handling NaOH and raw soap batter. Work through the steps in order and have the mold and layer cups ready before you begin pouring.',
        ],
        steps: [
          {
            text: 'Weigh and organize. Check each oil against the formula and mark five layer cups ivory, red, ivory, red, ivory. Reserve 5 g from the measured 225 g olive oil for the mica. Weigh by mass rather than using measuring cups.',
            images: [{
              src: '/images/candy-cane-stripe-weigh-organize.jpeg',
              alt: 'A soapmaker weighing olive oil into a stainless-steel bowl before making the batch',
              width: 599,
              height: 437,
              caption: 'Illustration: weigh the oils and organize the layer sequence before mixing.',
            }],
          },
          {
            text: 'Prepare the lye solution. Weigh 160.63 g distilled water and 69.52 g NaOH separately. Slowly sprinkle the NaOH into the water while stirring—never the reverse. Keep your face away from the rising vapor and let the hot solution cool in a secure, ventilated place.',
            images: [{
              src: '/images/candy-cane-stripe-prepare-lye-detail.jpeg',
              alt: 'Protective-gloved hands adding sodium hydroxide beads to water in a plastic pitcher',
              width: 600,
              height: 437,
              caption: 'Illustration: add the measured NaOH to water, then leave the solution to cool safely.',
            }],
          },
          {
            text: 'Melt and combine the oils. Thoroughly mix the palm oil before weighing its 150 g portion. Melt the coconut oil and combine it with the palm, olive, and castor oils, keeping the reserved 5 g olive oil aside. Aim for fully liquid oils and a lye solution around 38–43°C (100–110°F). Slowly pour the lye solution into the oils, then use brief submerged blender pulses alternating with hand stirring until evenly emulsified.',
            images: [{
              src: '/images/candy-cane-stripe-combine-oils.jpeg',
              alt: 'A soapmaker stirring melted oils in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Illustration: melt and thoroughly combine the measured oils.',
            }],
          },
          {
            text: 'Split and color. Disperse the red mica in the reserved 5 g olive oil, then stir it into about 40% of the batter. Leave about 60% naturally ivory. Aim for a medium trace: the batter should flow slowly and briefly hold a trail. Keep both portions at similar thickness.',
            images: [{
              src: '/images/candy-cane-stripe-split-color.jpeg',
              alt: 'Red and ivory soap batter divided into two pouring pitchers for striped layers',
              width: 599,
              height: 437,
              caption: 'Illustration: color about 40% of the batter red and leave the remaining 60% ivory.',
            }],
          },
          {
            text: 'Lay the ivory foundation. Spoon one third of the ivory portion into the mold—about 20% of the total batch. Gently spread it into the corners and level it without scraping the bottom. The surface should hold when the next layer is placed.',
            images: [{
              src: '/images/candy-cane-stripe-ivory-foundation.jpeg',
              alt: 'Ivory soap batter being spooned into a loaf mold to form the first layer',
              width: 600,
              height: 437,
              caption: 'Illustration: add the first ivory layer gently and level it in the mold.',
            }],
          },
          {
            text: 'Alternate the red and ivory layers. Pour half the red portion over the back of a spatula held just above the first layer, then level gently. Add half the remaining ivory, the remaining red, and finally the remaining ivory. Complete the sequence in one session before a dry skin forms; if the batter thickens, spoon it in gently instead of pouring.',
            images: [{
              src: '/images/candy-cane-stripe-alternate-layers.jpeg',
              alt: 'Red soap batter being poured gently over a spatula onto an ivory layer in a loaf mold',
              width: 599,
              height: 438,
              caption: 'Illustration: pour gently over a spatula to keep the red and ivory bands distinct.',
            }],
          },
          {
            text: 'Set, unmold, slice, and cure. Leave the mold securely at room temperature and protected from dust. Check firmness after 24–48 hours or later; wait if the loaf is sticky or dents easily. Wearing gloves, unmold when it holds its shape and cut crosswise into bars about 2.5 cm (1 inch) thick, keeping fingers clear of the blade.',
            images: [{
              src: '/images/candy-cane-stripe-unmold-cut.jpeg',
              alt: 'A firm red-and-ivory striped soap loaf being sliced with a wire soap cutter',
              width: 600,
              height: 438,
              caption: 'Illustration: cut the loaf only when it is firm enough to hold its shape.',
            }],
          },
        ],
      },
      {
        heading: 'Cure, troubleshoot, and plan gifts',
        paragraphs: [
          'Space the cut bars on a nonreactive rack in a dry, ventilated area for 4–6 weeks, turning periodically. Record the batch date, exact ingredients, and observations. Curing can improve firmness, but it cannot correct a lye-weighing error or separated batch. Wrap only dry, cured bars in breathable paper and include an accurate ingredient list.',
          'Plan backward from the intended gift date and allow at least six weeks plus time to assess the bars. Cure time is a guideline, not a promise that a batch is ready on a specific date; do not rush the cure.',
        ],
        table: {
          caption: 'Common stripe-design issues and what to adjust',
          headers: ['What you notice', 'What to check next time'],
          rows: [
            ['A layer sinks or breaks through', 'The batter may be too fluid or the pour too forceful. Use medium trace and spoon close to the surface.'],
            ['Layers separate when cut', 'A long pause or dried interface can weaken the bond. Build all five layers in one session and avoid oil lines between them.'],
            ['Red looks pink', 'Colorant and dose affect the shade. Use supplier-rated red mica within its stated usage rate and test the color on a small batch.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 5 g for mica dispersion; this amount is included in the 225 g total.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Assumes 100% purity. Confirm supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g', searchTerm: 'distilled water for soap making' },
      { id: 'red-mica', name: 'Red cosmetic mica · supplier rate', searchTerm: 'red mica cold process soap colorant', note: 'Use a colorant rated for cold-process soap and follow its supplier’s usage rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Reliable gram scale', searchTerm: 'digital scale for cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatulas soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated heat-resistant polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-cups', name: 'Batter cups and five layer cups', searchTerm: 'soap making batter pouring cups' },
      { id: 'loaf-mold', name: 'Silicone loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and protective clothing', searchTerm: 'protective long sleeve work clothing soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight knife', searchTerm: 'soap loaf cutter straight knife soap making' },
      { id: 'curing-rack', name: 'Ventilated curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'midnight-snowbank-soap-recipe',
    title: 'Midnight Snowbank Cold-Process Soap Recipe',
    seoTitle: 'Midnight Snowbank Soap Recipe | SoapSpice',
    seoDescription: 'Create winter landscape cold-process soap in ivory, icy blue, and navy with a 500 g formula, exact NaOH and water, illustrated layers, and cure tips.',
    kind: 'recipe',
    excerpt: 'Sculpt a soft ivory snowbank, a pale-blue horizon, and a deep navy sky in an unscented cold-process loaf with a checked 500 g oil formula.',
    publishedAt: '2026-11-26',
    author: 'SoapSpice',
    image: {
      src: '/images/midnight-snowbank-cover.jpeg',
      alt: 'Illustrative bars of handmade soap with ivory snowbanks, icy-blue horizons, and deep navy tops',
      width: 1536,
      height: 1024,
      caption: 'Illustrative winter landscape design; actual colors, layers, and finished bars will vary.',
    },
    recipeDetails: {
      yield: 'One 500 g oil batch; bar count depends on mold and cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'The listed 500 g oil blend matches the SoapSpice calculator at 5% superfat: 69.52 g NaOH and 160.63 g distilled water. The NaOH amount assumes 100% purity. Confirm supplier SAP values, oil types, NaOH purity, and measurements before making.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.63 g', note: 'SoapSpice’s disclosed cold-process baseline for this formula.' },
        { name: 'Icy-blue cosmetic mica', amount: 'At the supplier’s rate', note: 'Use a colorant rated for cold-process soap; disperse in 5 g of the measured olive oil.' },
        { name: 'Navy cosmetic mica', amount: 'At the supplier’s rate', note: 'Use a colorant rated for cold-process soap; disperse in 5 g of the measured olive oil.' },
        { name: 'Fragrance', amount: '0 g', note: 'This recipe is an unscented fresh base.' },
      ],
      notes: [
        'Reserve 5 g of the measured 225 g olive oil for each mica dispersion, 10 g total. Do not add the reserved oil as extra oil.',
        'Divide the batter approximately 25% ivory, 25% pale blue, and 50% navy. Keep the ivory uncolored for contrast.',
        'The lye amount assumes 100% NaOH purity. Recalculate if you change the oils, weights, superfat, or liquid setting.',
        'The water amount is SoapSpice’s disclosed cold-process starting baseline, not an optimum inferred for every formula or process.',
      ],
    },
    body: [
      {
        heading: 'A winter landscape in three soap colors',
        paragraphs: [
          'This unscented cold-process design turns a loaf into a quiet winter scene: a softly sculpted ivory snowbank, a pale-blue horizon, and a deep navy sky. The broad, shallow curves create the landscape without embeds, carving, glitter, or star decorations.',
          'The key is to keep the lower layers shallow and smooth, then leave most of the loaf height for the navy. Gentle spooning helps the colors sit together without collapsing the snowbank.',
        ],
        bullets: [
          '500 g of base oils with a 5% superfat',
          'About 25% ivory, 25% icy blue, and 50% navy batter',
          'Two cold-process-stable cosmetic micas, each used at its supplier’s rate',
          'Allow about 60–90 minutes to make, 24–48 hours or longer before cutting, and 4–6 weeks to cure',
          'The named winter theme is visual only; the fresh soap is unscented',
        ],
      },
      {
        heading: 'Formula and calculator check',
        paragraphs: [
          'For this exact oil blend, SoapSpice calculates 69.52 g sodium hydroxide (NaOH) at 5% superfat and 160.63 g distilled water. The NaOH amount assumes 100% purity. Confirm the oil types, supplier SAP information, NaOH purity, and all measurements before making.',
          'In the cold-process calculator, select grams, enter the four oils and weights below, set superfat to 5%, choose distilled water, and leave fragrance at zero. Validate the formula again if you change any oil or setting.',
        ],
        table: {
          caption: 'Midnight snowbank soap formula',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil', '225 g (45%)'],
            ['Regular palm oil', '150 g (30%)'],
            ['Coconut oil (76°)', '100 g (20%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.52 g'],
            ['Distilled water', '160.63 g'],
            ['Icy-blue cosmetic mica', 'Supplier rate; disperse in 5 g of measured olive oil'],
            ['Navy cosmetic mica', 'Supplier rate; disperse in 5 g of measured olive oil'],
            ['Fragrance', '0 g — unscented'],
          ],
        },
        bullets: [
          'Use regular palm oil, not palm kernel oil, and coconut oil listed as 76°.',
          'Melt and thoroughly mix palm oil before weighing so your portion has the intended fat blend.',
          'Micas are design additives, not base oils; keep them out of the lye calculation.',
        ],
      },
      {
        heading: 'Equipment and NaOH safety',
        paragraphs: [
          'Prepare a reliable gram scale, thermometer, immersion blender, silicone spatulas, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, batter cups, and a silicone loaf mold that holds at least 800 g of batter. Set out separate labeled cups for the ivory, blue, and navy portions.',
          'Wear splash goggles, chemical-resistant gloves, and long sleeves. Work with ventilation, keep children and pets away, and use dedicated soapmaking equipment. Avoid aluminum and fragile glass for raw soap or the lye setup.',
          'Read the NaOH supplier’s safety sheet first. Slowly add sodium hydroxide to measured distilled water while stirring—never pour water onto dry NaOH. Avoid breathing the hot vapor and leave the solution to cool securely. For exposure, rinse with running water and follow the supplier’s emergency guidance; do not use vinegar.',
        ],
        images: [{
          src: '/images/midnight-snowbank-prepare-lye.jpeg',
          alt: 'Gloved hands adding sodium hydroxide beads to water in a lye-safe pitcher',
          width: 627,
          height: 627,
          caption: 'Illustration: add NaOH to water slowly while wearing protective equipment.',
        }],
      },
      {
        heading: 'Build the snowbank soap step by step',
        paragraphs: [
          'Prepare the two mica dispersions and label the pitchers before handling the lye. Keep all colors fluid enough to pour, and let only the smaller ivory portion reach a soft medium trace so it can hold a shallow ridge.',
        ],
        steps: [
          {
            text: 'Prepare the winter palette. Disperse the navy and icy-blue micas separately in 5 g portions of olive oil reserved from the measured 225 g. Label both cups. Keep the ivory portion uncolored for a clear contrast with the winter sky.',
            images: [{
              src: '/images/midnight-snowbank-prepare-palette.jpeg',
              alt: 'Separate navy and icy-blue mica dispersions being stirred in small cups',
              width: 617,
              height: 425,
              caption: 'Illustration: disperse each mica separately and label its cup before mixing the batch.',
            }],
          },
          {
            text: 'Melt all hard fats fully. Thoroughly melt and mix the palm oil before weighing its 150 g portion. Melt the coconut oil and combine it with the palm, olive, and castor oils, keeping the reserved 10 g olive oil aside. Cloudy or partly solid fats can make batter thickness misleading.',
            images: [
              {
                src: '/images/midnight-snowbank-combine-oils.jpeg',
                alt: 'A gloved soapmaker stirring combined liquid oils in a stainless-steel pot',
                width: 627,
                height: 627,
                caption: 'Illustration: thoroughly combine the measured oils before making the soap batter.',
              },
              {
                src: '/images/midnight-snowbank-melt-fats.jpeg',
                alt: 'A gloved soapmaker stirring melted palm and coconut oils in a stainless-steel pot',
                width: 617,
                height: 425,
                caption: 'Illustration: keep the hard fats fully liquid and well mixed.',
              },
            ],
          },
          {
            text: 'Prepare and cool the lye solution. Weigh 160.63 g distilled water and 69.52 g NaOH separately. Slowly add NaOH to the water while stirring, never the reverse. Let the solution cool securely with ventilation. Aim for the oils and lye solution to be around 38–43°C (100–110°F), with all hard fats fully liquid.',
          },
          {
            text: 'Blend, divide, and color. Slowly add the lye solution to the oils. Use brief submerged blender pulses until emulsified. Divide the batter approximately 25% ivory, 25% pale blue, and 50% navy; stir the mica dispersions into the blue and navy portions. Keep blue and navy fluid, while letting the smaller ivory portion reach soft medium trace. Blend only the portion that needs more structure.',
            images: [{
              src: '/images/midnight-snowbank-divide-color.jpeg',
              alt: 'Immersion blender mixing the soap batter in a heat-resistant pitcher',
              width: 617,
              height: 425,
              caption: 'Illustration: blend to emulsion, then divide and color the batter portions.',
            }],
          },
          {
            text: 'Sculpt the snowbank. Spoon the ivory batter into the mold. Use the back of a spoon to make one broad, shallow ridge along the loaf. Avoid sharp peaks and deep troughs that can trap air. The surface should support a gentle spoonful of pale-blue batter without collapsing.',
            images: [{
              src: '/images/midnight-snowbank-sculpt-snowbank.jpeg',
              alt: 'A spoon shaping a broad, shallow snowbank ridge in ivory soap batter',
              width: 617,
              height: 425,
              caption: 'Illustration: shape a soft ivory ridge without sharp peaks or deep troughs.',
            }],
          },
          {
            text: 'Add the pale-blue horizon, then the navy sky. Spoon the pale-blue batter close to the ivory surface and form a second shallow curve. Add the navy over a spatula to soften the pour and fill the remaining mold space. Keep the top flat; do not add navy before the pale-blue horizon is complete.',
            images: [{
              src: '/images/midnight-snowbank-add-horizon-sky.jpeg',
              alt: 'Finished navy, icy-blue, and ivory landscape soap bars beside an uncut loaf',
              width: 617,
              height: 425,
              caption: 'Illustration: the finished three-color landscape; place pale blue between ivory and navy.',
            }],
          },
          {
            text: 'Unmold and cut crosswise. Leave the loaf protected from dust and check it after 24–48 hours or longer. When it is firm and releases cleanly, wear gloves to unmold and cut crosswise into bars about 2.5 cm (1 inch) thick. Cutting along the length can miss the intended landscape face. Small differences in each snowbank are expected.',
            images: [{
              src: '/images/midnight-snowbank-cut-landscape.jpeg',
              alt: 'A gloved soapmaker using a wire cutter to slice a firm three-color winter landscape soap loaf',
              width: 617,
              height: 425,
              caption: 'Illustration: cut across the loaf to reveal the landscape on each bar.',
            }],
          },
        ],
      },
      {
        heading: 'Cure, troubleshoot, and plan gifts',
        paragraphs: [
          'Space the bars on a nonreactive rack in a dry, ventilated area for 4–6 weeks, turning periodically. Record the batch date, exact ingredients, and observations. Curing can improve firmness, but it cannot correct a lye-weighing error or separated batch. Wrap only dry, cured bars in breathable paper and include an accurate ingredient list.',
          'Plan backward from the intended gift date and allow at least six weeks plus time to assess the bars. Cure time is a guideline, not a promise that a batch is ready on a particular date; do not rush the cure.',
        ],
        table: {
          caption: 'Common landscape-design issues and what to adjust',
          headers: ['What you notice', 'What to check next time'],
          rows: [
            ['Snowbanks disappear', 'The ivory layer may be too thin or overworked. Build a shallow ridge only after it can hold a soft shape.'],
            ['Holes appear under the blue', 'The ridges may be too sharp or the batter too thick. Spoon into low spots and gently settle the mold.'],
            ['Navy lather is strongly tinted', 'The colorant dose may be too high. Reduce it within the supplier’s guidance; dark color alone is not a reason to add more.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 5 g each for the two mica dispersions; both are included in the 225 g total.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for soap making', note: 'Use regular palm oil, not palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Assumes 100% purity. Confirm supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g', searchTerm: 'distilled water for soap making' },
      { id: 'icy-blue-mica', name: 'Icy-blue cosmetic mica · supplier rate', searchTerm: 'icy blue mica cold process soap colorant', note: 'Use a colorant rated for cold-process soap and follow its supplier’s usage rate.' },
      { id: 'navy-mica', name: 'Navy cosmetic mica · supplier rate', searchTerm: 'navy blue mica cold process soap colorant', note: 'Use a colorant rated for cold-process soap and follow its supplier’s usage rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Reliable gram scale', searchTerm: 'digital scale for cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas and spoon', searchTerm: 'silicone spatulas and spoons soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated heat-resistant polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-cups', name: 'Labeled batter cups', searchTerm: 'soap making batter pouring cups' },
      { id: 'loaf-mold', name: 'Silicone loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and protective clothing', searchTerm: 'protective long sleeve work clothing soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight knife', searchTerm: 'soap loaf cutter straight knife soap making' },
      { id: 'curing-rack', name: 'Ventilated curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'three-kings-gold-myrrh-soap-recipe',
    title: 'Three Kings Gold & Myrrh Cold-Process Soap Recipe',
    seoTitle: 'Three Kings Gold & Myrrh Soap Recipe | SoapSpice',
    seoDescription: 'Make a 500 g palm-free cold-process soap loaf with antique-gold and charcoal swirls, a measured Frankincense and Myrrh scent, exact NaOH and water weights, and illustrated steps.',
    kind: 'recipe',
    excerpt: 'Create antique-gold and charcoal ribbons in a palm-free cold-process loaf using a measured 500 g shea blend, a light fragrance dose, and one gentle in-the-pot swirl.',
    publishedAt: '2026-11-27',
    author: 'SoapSpice',
    image: {
      src: '/images/three-kings-gold-myrrh-cover.jpeg',
      alt: 'Illustrated handmade soap bars with antique-gold and charcoal marbling displayed with Three Kings figures',
      width: 1536,
      height: 1024,
      caption: 'Illustration of the intended antique-gold and charcoal design; real colors and swirls will vary.',
    },
    recipeDetails: {
      yield: 'One loaf from 500 g of oils; bar count depends on mold and cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Light fragrance, 15.92 g total',
      validationNote: 'The listed development formula is for the exact four oils and fragrance named here. The NaOH amount assumes 100% purity. Verify oil types and supplier SAP data, NaOH purity, and the fragrance product’s current bar-soap documentation before making; recalculate every substitution.',
      formula: [
        { name: 'Olive oil', amount: '250 g', oilShare: '50%' },
        { name: 'Shea butter', amount: '125 g', oilShare: '25%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '67.69 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '164.61 g', note: 'Scented calculator output stated in the supplied recipe.' },
        { name: 'Frankincense And Myrrh fragrance oil (V000177)', amount: '15.92 g', note: 'Use the exact named product. Divide 11.14 g for the gold portion and 4.78 g for the black portion.' },
        { name: 'Antique-gold cosmetic mica', amount: 'Planned 0.80 g', note: 'Use only within the colorant supplier’s rate for the gold portion.' },
        { name: 'Black cosmetic mica', amount: 'Planned 0.25 g', note: 'Use only within the colorant supplier’s rate for the black portion.' },
      ],
      notes: [
        'Reserve two 5 g portions of the measured 250 g olive oil for mica dispersions; do not add them as extra oil.',
        'The source recipe reports a 26.20% Category 9 fragrance maximum for V000177. Fragrance certificates and limits can change; check the current supplier certificate and enter the current bar-soap maximum in the calculator before making.',
        'The 15.92 g fragrance amount is a light-scent recipe setting, not a guarantee of scent strength, skin tolerance, or finished-product certification.',
        'The water figure is the recipe’s calculator output, not a universal water ratio. Recalculate if any oil, fragrance, superfat, purity, or liquid setting changes.',
      ],
    },
    body: [
      {
        heading: 'A Three Kings-inspired gold and charcoal swirl',
        paragraphs: [
          'This palm-free cold-process loaf pairs a warm antique-gold portion with a smaller charcoal-black portion. One slow sweep combines the two colors into ribbons while leaving each bar with its own marbled pattern. The gold is intended to look softly bronze and matte, not like shiny gold leaf.',
          'The fragrance is the exact Frankincense And Myrrh Fragrance Oil, product V000177. Keep the recipe unswapped unless you recalculate it for the new fragrance and its current supplier documentation.',
        ],
        bullets: [
          '500 g total oils with a 5% superfat',
          'About 70% gold batter and 30% black batter',
          '15.92 g fragrance total: 11.14 g for gold and 4.78 g for black',
          'Allow about 60–90 minutes to make, 24–48 hours or longer before unmolding, and 4–6 weeks to cure',
          'This is a calculated development recipe, not a physically batch-tested formula',
        ],
      },
      {
        heading: 'Formula and calculator settings',
        paragraphs: [
          'For the listed four-oil blend, the supplied recipe gives 67.69 g sodium hydroxide (NaOH), 164.61 g distilled water, and 15.92 g fragrance at a 5% superfat. The NaOH amount assumes 100% purity. Before weighing, verify the oil type, supplier SAP references, NaOH purity, and all weights.',
          'In the SoapSpice cold-process calculator, select grams and enter the exact oil weights below. Set superfat to 5% and distilled water. Choose manual fragrance entry, identify the exact V000177 product, and enter the current supplier bar-soap maximum and certificate information. Validate again if anything changes.',
        ],
        table: {
          caption: 'Three Kings gold and myrrh soap formula',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil', '250 g (50%)'],
            ['Shea butter', '125 g (25%)'],
            ['Coconut oil (76°)', '100 g (20%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '67.69 g'],
            ['Distilled water', '164.61 g'],
            ['Frankincense And Myrrh fragrance oil · V000177', '15.92 g total'],
            ['Gold / black fragrance allocation', '11.14 g / 4.78 g'],
            ['Antique-gold / black mica', 'Planned 0.80 g / 0.25 g; follow supplier rates'],
          ],
        },
        bullets: [
          'Use regular 76° coconut oil and the exact four oils listed; do not substitute a similar oil without recalculating.',
          'The source recipe reports a 26.20% Category 9 maximum for this fragrance. Confirm the current certificate and product identity with the supplier; do not rely on a saved value if the supplier has updated it.',
          'A fragrance maximum is a limit, not a recommended dose. Calculator screening does not certify a finished product.',
          'Do not add raw resin, glitter, gold leaf, perfume, baking extract, or extra essential oils to this formula.',
        ],
      },
      {
        heading: 'Equipment and NaOH safety',
        paragraphs: [
          'Set out calibrated gram scales, including one that can weigh small mica amounts, a thermometer, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, batter pitchers, silicone spatulas, immersion blender, and a nonreactive curing rack. Use a loaf mold with at least 800 g capacity and a soap cutter or straight blade.',
          'Wear splash goggles, chemical-resistant gloves, long sleeves, and closed shoes. Ventilate the workspace, keep children and pets away, and use dedicated soapmaking equipment. Keep aluminum and fragile glass away from lye and raw soap.',
          'Read the sodium hydroxide and fragrance suppliers’ safety information before starting. Slowly add NaOH to the measured water while stirring—never pour water onto dry NaOH. Avoid breathing the rising vapor and let the solution cool in a secure, ventilated place. If exposure occurs, rinse with running water and follow the supplier’s emergency guidance; do not apply vinegar to skin.',
        ],
        images: [
          {
            src: '/images/three-kings-gold-myrrh-prepare-lye.jpeg',
            alt: 'Protective-gloved hands slowly pouring sodium hydroxide into water in a lye-safe pitcher',
            width: 627,
            height: 627,
            caption: 'Illustration: add NaOH to water slowly while wearing protective equipment.',
          },
        ],
      },
      {
        heading: 'Prepare the colors, oils, and scent',
        paragraphs: [
          'Prepare the mold, measured colors, and fragrance portions before bringing the batter to trace. Keep both color portions fluid enough to pour and make the design in one session.',
        ],
        steps: [
          {
            text: 'Measure and disperse the micas. Reserve two 5 g portions from the measured 250 g olive oil. Disperse the antique-gold mica in one and the black mica in the other, following each colorant supplier’s permitted rate. Do not add the reserved olive oil above the recipe total.',
            images: [{
              src: '/images/three-kings-gold-myrrh-mica-dispersions.jpeg',
              alt: 'Gold and black cosmetic mica being mixed separately into small portions of oil',
              width: 599,
              height: 437,
              caption: 'Illustration: prepare separate gold and black mica dispersions.',
            }],
          },
          {
            text: 'Weigh and prepare the lye solution. Weigh 164.61 g distilled water and 67.69 g NaOH separately. Slowly add the NaOH to the water while stirring, never the reverse. Set the pitcher aside securely to cool with ventilation.',
          },
          {
            text: 'Melt and combine the oils. Gently melt the shea butter and coconut oil until fully liquid. Combine them with the olive and castor oils, keeping the 10 g reserved for mica dispersions aside. Aim for the oils and cooled lye solution to be around 38–43°C (100–110°F), with all hard fats fully liquid.',
            images: [{
              src: '/images/three-kings-gold-myrrh-melted-oils.jpeg',
              alt: 'Fully melted golden soapmaking oils in a stainless-steel pot',
              width: 600,
              height: 437,
              caption: 'Illustration: fully melt the hard fats and combine the measured oils.',
            }],
          },
          {
            text: 'Combine to a stable light trace. Slowly add the cooled lye solution to the oils. Keep the blender head submerged; use short pulses alternating with hand stirring. Stop when the mixture is evenly emulsified with no separate oil streaks and is still fluid.',
            images: [{
              src: '/images/three-kings-gold-myrrh-combine-oils.jpeg',
              alt: 'Gloved soapmaker stirring combined oils with a silicone spatula in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Illustration: stir the combined oils before emulsifying with the lye solution.',
            }],
          },
          {
            text: 'Divide, color, and scent. Divide the batter approximately 70% for gold and 30% for black. Stir each mica dispersion into its matching portion. Weigh 11.14 g fragrance into the gold portion and 4.78 g into the black portion, then hand-stir each thoroughly. Keep both portions at fluid light trace.',
            images: [{
              src: '/images/three-kings-gold-myrrh-divide-color-scent.jpeg',
              alt: 'Gold and charcoal soap batter portions being stirred separately with measured fragrance nearby',
              width: 599,
              height: 437,
              caption: 'Illustration: divide the batter, add each color, and measure the fragrance portions.',
            }],
          },
        ],
      },
      {
        heading: 'Make the marbled loaf',
        paragraphs: [
          'Pour the black portion into one side of the gold portion close to the surface. Draw a spatula down and through the pot in one slow sweep. Stop while the gold and charcoal ribbons remain distinct; repeated stirring blends the contrast into a single shade.',
        ],
        steps: [
          {
            text: 'Make one gentle in-the-pot sweep. Keep the spatula motion deliberate and limited. Do not keep stirring to make the colors uniform.',
            images: [{
              src: '/images/three-kings-gold-myrrh-in-pot-swirl.jpeg',
              alt: 'Gold and charcoal soap batter marbled together in a pot with one broad swirl',
              width: 600,
              height: 437,
              caption: 'Illustration: stop after one gentle sweep so the gold and black ribbons stay visible.',
            }],
          },
          {
            text: 'Pour into the loaf mold. Pour the marbled batter steadily along the length of the mold. Gently tap the mold on a protected counter to settle large bubbles. Leave the top simple and cover the mold against dust; do not add a free-oil mica line or decorative resin.',
            images: [{
              src: '/images/three-kings-gold-myrrh-pour-mold.jpeg',
              alt: 'Gold and charcoal marbled soap batter being poured into a rectangular loaf mold',
              width: 599,
              height: 438,
              caption: 'Illustration: pour the marbled batter steadily into the prepared loaf mold.',
            }],
          },
          {
            text: 'Unmold and cut when firm. Check after 24–48 hours or longer and wait if the loaf is sticky or dents easily. Wearing gloves, unmold when it releases cleanly and cut into bars about 2.5 cm (1 inch) thick, keeping fingers clear of the blade.',
            images: [{
              src: '/images/three-kings-gold-myrrh-cut-bars.jpeg',
              alt: 'A soapmaker cutting a gold-and-charcoal marbled loaf into individual bars',
              width: 600,
              height: 438,
              caption: 'Illustration: cut the loaf only when it is firm enough to release and hold its shape.',
            }],
          },
        ],
      },
      {
        heading: 'Cure, assess, and troubleshoot',
        paragraphs: [
          'Stand the bars apart on a nonreactive rack in a cool, dry place with airflow for 4–6 weeks, turning periodically. Record the batch date, oil and NaOH lots, supplier purity, temperatures, fragrance code, and observations. Do not wrap damp bars tightly or judge scent from raw batter.',
          'Make and assess a small batch before gifting or scaling the design. The illustrations show an intended appearance, not a batch-test result. If you notice oily weeping, unusual liquid pockets, or uncertain measurements, isolate the batch and seek recipe-specific assessment rather than gifting it.',
        ],
        table: {
          caption: 'Common gold-and-charcoal swirl observations',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['The whole bar looks gray-brown', 'The colors may have been over-stirred. Use one sweep and keep the black portion limited.'],
            ['The gold is not shiny', 'Mica in opaque soap often looks matte. Aim for antique bronze rather than a metallic finish.'],
            ['Oily weeping or liquid pockets appear', 'Isolate the batch and review weighing, mixing, and ingredients. Do not assume curing will correct it or gift it without assessment.'],
            ['The batter thickens quickly after scent', 'If it is a smooth, already-emulsified batter, stop powered blending, simplify the design, and work by hand. False trace, ricing, and separation are different problems; do not add unmeasured water, oil, alcohol, or lye.'],
          ],
        },
        bullets: [
          'For the exact scent, recheck the current documentation for Frankincense And Myrrh Fragrance Oil V000177; a similarly named product from another supplier is a different formula variation.',
          'A light calculator setting does not guarantee mild scent or no irritation. Assess and label the finished soap accurately.',
          'If omitting fragrance, recalculate the batch rather than mixing values from scented and unscented sheets.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 250 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 10 g from this measured amount for the two mica dispersions.' },
      { id: 'shea-butter', name: 'Shea butter · 125 g', searchTerm: 'shea butter for cold process soap making' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 67.69 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Assumes 100% purity. Confirm supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 164.61 g', searchTerm: 'distilled water for soap making' },
      { id: 'frankincense-myrrh-fragrance', name: 'Frankincense And Myrrh fragrance oil · 15.92 g', searchTerm: 'Frankincense And Myrrh fragrance oil V000177', note: 'The recipe specifies product V000177. Confirm current supplier documentation and do not substitute without recalculating.' },
      { id: 'antique-gold-mica', name: 'Antique-gold cosmetic mica · planned 0.80 g', searchTerm: 'antique gold mica cold process soap colorant', note: 'Use only within the colorant supplier’s permitted rate.' },
      { id: 'black-mica', name: 'Black cosmetic mica · planned 0.25 g', searchTerm: 'black mica cold process soap colorant', note: 'Use only within the colorant supplier’s permitted rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Calibrated gram scale', searchTerm: 'digital gram scale for cold process soap making' },
      { id: 'precision-scale', name: 'Scale for small mica weights', searchTerm: 'precision scale 0.01 g soap colorant' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-pitchers', name: 'Batter pitchers', searchTerm: 'soap making batter pouring pitchers' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatula soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'loaf-mold', name: 'Loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and closed shoes', searchTerm: 'protective clothing chemical resistant soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight blade', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Nonreactive curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'cranberry-velvet-christmas-soap-recipe',
    title: 'Cranberry Velvet Christmas Cold-Process Soap Recipe',
    seoTitle: 'Cranberry Velvet Christmas Soap Recipe | SoapSpice',
    seoDescription: 'Make a cranberry fig cold-process soap loaf with a red-and-ivory spoon marble, a 500 g oil formula, exact NaOH and water weights, and illustrated steps.',
    kind: 'recipe',
    excerpt: 'Create bold cranberry-red and creamy ivory patches in a palm-and-olive cold-process loaf with a measured Cranberry Fig fragrance dose and relaxed spoon-marble technique.',
    publishedAt: '2026-11-27',
    author: 'SoapSpice',
    image: {
      src: '/images/cranberry-velvet-cover.jpeg',
      alt: 'Illustrated cranberry-red and ivory marbled soap bars arranged with a red ribbon and holiday lights',
      width: 1536,
      height: 1024,
      caption: 'Illustration of the intended cranberry-red and ivory spoon-marble design; real bars will vary.',
    },
    recipeDetails: {
      yield: 'One loaf from 500 g of oils; bar count depends on mold and cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Light fragrance, 15.97 g total',
      validationNote: 'This is a calculated development recipe for the exact oils and Cranberry Fig fragrance product specified. The NaOH amount assumes 100% purity. Confirm oil types and supplier SAP data, NaOH purity, and the current fragrance certificate before making; recalculate every substitution.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Palm oil (regular palm)', amount: '150 g', oilShare: '30%' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '165.14 g', note: 'Scented calculator output stated in the supplied recipe.' },
        { name: 'Cranberry Fig fragrance oil (V000373)', amount: '15.97 g', note: 'Use the exact named product. Divide 7.99 g for ivory and 7.98 g for burgundy.' },
        { name: 'Burgundy cosmetic mica', amount: 'Planned 0.60 g', note: 'Use only within the exact colorant supplier’s rate for the red portion.' },
      ],
      notes: [
        'Reserve 5 g from the measured 225 g olive oil to disperse the burgundy mica; do not add it as extra oil.',
        'The supplied recipe reports a 5.80% Category 9 maximum for Cranberry Fig Fragrance Oil V000373. Confirm the current certificate and product identity before making; this ceiling is not a dose target.',
        'The 15.97 g fragrance amount is a light-scent recipe setting, not a guarantee of scent strength, skin tolerance, or finished-product certification.',
        'The water figure is the recipe’s calculator output, not a universal water ratio. Recalculate if any oil, fragrance, superfat, purity, or liquid setting changes.',
      ],
    },
    body: [
      {
        heading: 'Cranberry-red and ivory velvet ribbons',
        paragraphs: [
          'This holiday loaf uses two approximately equal portions of cold-process batter: naturally creamy ivory and burgundy colored with a small amount of mica. Alternating generous spoonfuls creates bold, irregular patches rather than a fine, repeatable swirl. The broader spoon-marble technique leaves room to work if the fragrance makes the batter thicken sooner than expected.',
          'The scent comes from the exact Cranberry Fig Fragrance Oil, product V000373—not cranberry juice, fruit purée, kitchen extract, or an essential-oil blend.',
        ],
        bullets: [
          '500 g total oils with a 5% superfat',
          'About half ivory and half burgundy batter',
          '15.97 g fragrance total: 7.99 g for ivory and 7.98 g for burgundy',
          'Allow about 60–90 minutes to make, 24–48 hours or longer before unmolding, and 4–6 weeks to cure',
          'This is a calculated development recipe, not a physically batch-tested formula',
        ],
      },
      {
        heading: 'Formula and calculator settings',
        paragraphs: [
          'For the listed four-oil blend, the supplied recipe gives 69.52 g sodium hydroxide (NaOH), 165.14 g distilled water, and 15.97 g fragrance at a 5% superfat. The NaOH amount assumes 100% purity. Verify each oil type, supplier SAP references, NaOH purity, and all weights before starting.',
          'In the SoapSpice cold-process calculator, select grams and enter the exact oil weights below. Set superfat to 5% and distilled water. Choose manual fragrance entry, identify Cranberry Fig Fragrance Oil V000373, and enter the current supplier bar-soap maximum and certificate information. Validate again if anything changes.',
        ],
        table: {
          caption: 'Cranberry Velvet Christmas soap formula',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil', '225 g (45%)'],
            ['Regular palm oil', '150 g (30%)'],
            ['Coconut oil (76°)', '100 g (20%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.52 g'],
            ['Distilled water', '165.14 g'],
            ['Cranberry Fig fragrance oil · V000373', '15.97 g total'],
            ['Ivory / burgundy fragrance allocation', '7.99 g / 7.98 g'],
            ['Burgundy cosmetic mica', 'Planned 0.60 g; use within supplier rate'],
          ],
        },
        bullets: [
          'Use regular palm oil, not palm kernel oil, and coconut oil listed as 76°.',
          'The supplied PDF reports a 5.80% Category 9 ceiling for the exact V000373 fragrance. Check the current supplier certificate and use the exact product; a similar name from another supplier is a different formula.',
          'The fragrance maximum is a limit, not a recommended amount. Calculator screening does not certify a finished product.',
          'No cranberry juice, seeds, sugar, dried fruit, kitchen spice, or extra oils are included in the recipe.',
        ],
      },
      {
        heading: 'Equipment and NaOH safety',
        paragraphs: [
          'Prepare calibrated gram scales, including a scale that can measure small mica weights, a thermometer, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, batter pitchers, silicone spatulas, immersion blender, and a nonreactive curing rack. Use a loaf mold with at least 800 g capacity and a soap cutter or straight blade.',
          'Wear splash goggles, chemical-resistant gloves, long sleeves, and closed shoes. Ventilate the workspace, keep children and pets away, and use dedicated soapmaking tools. Keep aluminum and fragile glass away from lye and raw soap.',
          'Read the sodium hydroxide and fragrance suppliers’ safety information before starting. Slowly add NaOH to measured water while stirring—never pour water onto dry NaOH. Avoid breathing the rising vapor and let the solution cool securely with ventilation. If exposure occurs, rinse with running water and follow supplier emergency guidance; do not apply vinegar to skin.',
        ],
        images: [{
          src: '/images/cranberry-velvet-prepare-lye.jpeg',
          alt: 'Protective-gloved hands slowly adding sodium hydroxide to water in a lye-safe pitcher',
          width: 627,
          height: 627,
          caption: 'Illustration: slowly add NaOH to water while wearing full splash protection.',
        }],
      },
      {
        heading: 'Prepare the scent, color, oils, and batter',
        paragraphs: [
          'Set up the mold, two batter pitchers, mica dispersion, and weighed fragrance before bringing the batter to trace. Prepare one lye solution and one oil batch only.',
        ],
        steps: [
          {
            text: 'Prepare the color and scent cups. Weigh 15.97 g Cranberry Fig fragrance and divide it into 7.99 g for ivory and 7.98 g for burgundy. Disperse the planned 0.60 g burgundy mica in 5 g of olive oil reserved from the measured 225 g. Keep the product label and certificate available for the manual calculator entry.',
            images: [{
              src: '/images/cranberry-velvet-scent-color-cups.jpeg',
              alt: 'A fragrance bottle, gram scale, and two measured portions of cranberry-red soap batter ready for scenting',
              width: 512,
              height: 512,
              caption: 'Illustration: set out the measured fragrance portions and burgundy color before mixing.',
            }],
          },
          {
            text: 'Weigh and prepare the lye solution. Weigh 165.14 g distilled water and 69.52 g NaOH separately. Wearing splash protection, slowly add the NaOH to the water while stirring. Keep your face away from the hot pitcher and let it cool securely.',
            images: [{
              src: '/images/cranberry-velvet-lye-safety.jpeg',
              alt: 'Protective gloves adding sodium hydroxide beads into a lye-safe water pitcher',
              width: 512,
              height: 512,
              caption: 'Illustration: add measured NaOH into water carefully; never reverse the order.',
            }],
          },
          {
            text: 'Melt and combine the oils. Fully melt and thoroughly mix the palm oil before weighing its 150 g portion. Melt the coconut oil and combine it with palm, olive, and castor oils, keeping the reserved 5 g olive oil aside. Aim for oils and lye solution around 38–43°C (100–110°F), with all hard fats fully liquid.',
            images: [{
              src: '/images/cranberry-velvet-combine-oils.jpeg',
              alt: 'A gloved soapmaker stirring melted oils in a stainless-steel pot',
              width: 627,
              height: 627,
              caption: 'Illustration: combine the measured oils after fully melting the hard fats.',
            }],
          },
          {
            text: 'Combine and reach light trace. Slowly add the cooled lye solution to the oils. Keep the blender head submerged and alternate short pulses with hand stirring. Stop when the batter is evenly emulsified with no separate oil streaks and remains fluid.',
            images: [{
              src: '/images/cranberry-velvet-reach-trace.jpeg',
              alt: 'Soapmaker gently stirring pale ivory soap batter in a stainless-steel pot',
              width: 512,
              height: 512,
              caption: 'Illustration: stop powered blending once the batter reaches stable light trace.',
            }],
          },
          {
            text: 'Split, color, and scent. Divide the batter approximately in half. Stir the burgundy mica dispersion into one portion and leave the other naturally ivory. Stop powered blending before adding fragrance. Hand-stir 7.99 g into the ivory portion and 7.98 g into the burgundy portion, scraping each pitcher’s sides and base. Work promptly because the source recipe reports mild acceleration.',
            images: [{
              src: '/images/cranberry-velvet-add-scent.jpeg',
              alt: 'Measured fragrance being added to a burgundy soap batter pitcher beside a separate ivory portion',
              width: 512,
              height: 512,
              caption: 'Illustration: scent each half with its own measured portion and mix by hand.',
            }],
          },
        ],
      },
      {
        heading: 'Spoon the velvet pattern and cut the loaf',
        paragraphs: [
          'Alternate generous spoonfuls of burgundy and ivory down the length of the mold. Gently press batter into the corners and settle the mold without splashing. If desired, make one shallow pass over the top, then stop. Bold irregular patches are the design; identical patterns are neither necessary nor expected.',
          'If the batter is smooth, emulsified, and thick, a rustic spooned finish is appropriate. Do not add random water or unmeasured ingredients to thin it.',
        ],
        steps: [
          {
            text: 'Spoon alternating red and ivory portions into the mold. Keep the dollops generous and vary their placement to create broad patches. A single shallow top pass is optional; repeated stirring blends the colors.',
            images: [{
              src: '/images/cranberry-velvet-spoon-marble.jpeg',
              alt: 'Burgundy soap batter spooned in large patches over ivory batter in a loaf mold',
              width: 512,
              height: 512,
              caption: 'Illustration: alternate generous spoonfuls for broad red-and-ivory patches.',
            }],
          },
          {
            text: 'Wait until the loaf releases without dents, usually 24–48 hours or longer. Wear gloves to unmold and cut crosswise into bars about 2.5 cm (1 inch) thick, keeping fingers clear of the cutter.',
            images: [{
              src: '/images/cranberry-velvet-cut-loaf.jpeg',
              alt: 'A soapmaker cutting a firm cranberry-red and ivory marbled loaf with a wire cutter',
              width: 512,
              height: 512,
              caption: 'Illustration: cut only when the loaf is firm enough to release without dents.',
            }],
          },
        ],
      },
      {
        heading: 'Cure, assess, and troubleshoot',
        paragraphs: [
          'Stand the bars apart on a nonreactive rack in a cool, dry place with airflow for 4–6 weeks, turning periodically. Record the batch date, oil and NaOH lots, supplier purity, temperatures, fragrance code, and exact weights. Do not wrap damp bars tightly or judge the scent from raw batter.',
          'Evaluate a fully cured trial batch for color, scent strength, hardness, and lather before scaling or gifting. These illustrations show an intended design, not a batch-test result. If you see oily weeping, unusual liquid pockets, or uncertain measurements, isolate the batch and seek recipe-specific assessment instead of gifting it.',
        ],
        table: {
          caption: 'Common cranberry velvet soap observations',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['The pattern turns uniformly pink', 'Too much mixing may have blended the colors. Use larger spoonfuls and fewer spatula passes.'],
            ['Batter suddenly becomes pudding-like', 'After a stable emulsion, stop powered blending and hand-stir. Keep the spoon-plop plan ready; isolate any separated or suspect batch.'],
            ['Scent seems faint after cure', 'Assess a fully cured test bar. Do not automatically increase to the IFRA ceiling; recheck current supplier guidance and calculator settings.'],
          ],
        },
        bullets: [
          'A “Light” calculator setting does not guarantee a mild scent or no irritation. Assess and label the finished soap accurately.',
          'If omitting fragrance, recalculate rather than reusing the scented water estimate.',
          'Do not add unmeasured water, oil, alcohol, or lye to rescue thick or questionable batter.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 5 g from this measured amount for the burgundy mica.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for cold process soap making', note: 'Use regular palm oil, not palm kernel oil. Mix thoroughly before weighing.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Assumes 100% purity. Confirm supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 165.14 g', searchTerm: 'distilled water for soap making' },
      { id: 'cranberry-fig-fragrance', name: 'Cranberry Fig fragrance oil · 15.97 g', searchTerm: 'Cranberry Fig fragrance oil V000373', note: 'The recipe specifies product V000373. Confirm the current supplier certificate and do not substitute without recalculating.' },
      { id: 'burgundy-mica', name: 'Burgundy cosmetic mica · planned 0.60 g', searchTerm: 'burgundy mica cold process soap colorant', note: 'Use only within the exact colorant supplier’s permitted rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Calibrated gram scale', searchTerm: 'digital gram scale for cold process soap making' },
      { id: 'precision-scale', name: 'Scale for small mica weights', searchTerm: 'precision scale 0.01 g soap colorant' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-pitchers', name: 'Two batter pitchers', searchTerm: 'soap making batter pouring pitchers' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatula soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'loaf-mold', name: 'Loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and closed shoes', searchTerm: 'protective clothing chemical resistant soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight blade', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Nonreactive curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'pine-scented-evergreen-ombre-christmas-soap',
    title: 'Pine-Scented Evergreen Ombré Christmas Soap Recipe',
    seoTitle: 'Evergreen Ombré Christmas Soap Recipe | SoapSpice',
    seoDescription: 'Make pine-scented evergreen ombré soap with a 500 g cold-process formula, exact fragrance details, three green layers, safety notes, and illustrated steps.',
    kind: 'recipe',
    excerpt: 'Build three woodland-green layers in a pine-scented cold-process loaf with a measured 500 g oil formula, exact fragrance identification, and illustrated steps.',
    publishedAt: '2026-11-28',
    author: 'SoapSpice',
    image: {
      src: '/images/evergreen-ombre-cover.jpeg',
      alt: 'Three finished evergreen green ombré soap bars arranged with a pine branch',
      width: 1536,
      height: 1024,
      caption: 'Illustration of the intended three-tone evergreen ombré; actual colors and layers will vary.',
    },
    recipeDetails: {
      yield: 'One loaf from 500 g of oils; bar count depends on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Light fragrance, 15.97 g total',
      validationNote: 'This calculated recipe uses the exact oil blend and Forest Pine fragrance identity named in the supplied guide. Confirm supplier SAP references, NaOH purity, the fragrance product code, and current bar-soap documentation before making; recalculate substitutions.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%', amazonSearchTerm: 'olive oil for cold process soap making' },
        { name: 'Regular palm oil', amount: '150 g', oilShare: '30%', amazonSearchTerm: 'regular palm oil for cold process soap making' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%', amazonSearchTerm: '76 degree coconut oil for soap making' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%', amazonSearchTerm: 'castor oil for cold process soap making' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.', amazonSearchTerm: 'sodium hydroxide beads for soap making' },
        { name: 'Distilled water', amount: '165.14 g', note: 'Scented calculator output in the supplied recipe.', amazonSearchTerm: 'distilled water for soap making' },
        { name: 'Forest Pine fragrance oil · Christmas Forest / V000363', amount: '15.97 g', note: 'Use the exact product identified in the guide; verify the current supplier listing and certificate.', amazonSearchTerm: 'Forest Pine Christmas Forest fragrance oil V000363 soap making' },
        { name: 'Cold-process green cosmetic mica', amount: 'Planned: 0.10 g pale, 0.30 g medium, 0.50 g deep', note: 'Use each amount only within the exact colorant supplier’s permitted rate for its portion.', amazonSearchTerm: 'green mica cold process soap colorant' },
      ],
      notes: [
        'Reserve 5 g olive oil from the measured 225 g for each of the three mica dispersions (15 g total); do not add it as extra oil.',
        'The supplied guide reports a 28.80% Category 9 maximum for Forest Pine fragrance oil. Confirm the current certificate for the exact V000363 product; this maximum is a ceiling, not a dose target.',
        'The 15.97 g fragrance amount is the guide’s light-scent setting, not a guarantee of scent strength, personal tolerance, or finished-product certification.',
        'The water figure is the guide’s calculator output. Recalculate when changing any oil, fragrance, superfat, NaOH purity, or liquid setting.',
      ],
    },
    body: [
      {
        heading: 'A quiet evergreen ombré',
        paragraphs: [
          'This cold-process design stacks three equal portions of green soap batter from deep forest at the base to pale moss on top. It is a controlled layered pour rather than a fine swirl: the colors are mixed separately, then placed in the mold in sequence.',
          'The recipe names Forest Pine fragrance oil, identified in the supplied guide as Christmas Forest / V000363. Treat a similarly named scent from another supplier as a different product and verify its current soap-use documentation before substituting.',
        ],
        bullets: [
          '500 g total oils and a 5% superfat',
          'Three approximately equal batter portions; all three are scented',
          '15.97 g fragrance split into 5.32 g, 5.32 g, and 5.33 g',
          'Allow about 60–90 minutes to make, 24–48 hours or longer before unmolding, and 4–6 weeks to cure',
        ],
      },
      {
        heading: 'Formula and fragrance checks',
        paragraphs: [
          'For the exact four-oil blend below, the supplied guide lists 69.52 g sodium hydroxide (NaOH), 165.14 g distilled water, and 15.97 g fragrance at a 5% superfat. The NaOH figure assumes 100% purity. Check the oil type and supplier SAP references, NaOH purity, weights, and fragrance identity before weighing.',
          'The guide reports a 28.80% Category 9 ceiling for the named Forest Pine fragrance. A supplier’s maximum is not a recommended usage amount. Confirm the current certificate for the exact product and use the calculator’s fragrance screening only as a check—not as finished-product certification.',
        ],
        table: {
          caption: 'Evergreen Christmas ombré soap formula',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil', '225 g (45%)'],
            ['Regular palm oil', '150 g (30%)'],
            ['Coconut oil (76°)', '100 g (20%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.52 g'],
            ['Distilled water', '165.14 g'],
            ['Forest Pine fragrance oil · Christmas Forest / V000363', '15.97 g total'],
            ['Three fragrance portions', '5.32 g / 5.32 g / 5.33 g'],
            ['Green cosmetic mica', 'Planned 0.10 g pale, 0.30 g medium, 0.50 g deep'],
          ],
        },
        bullets: [
          'Use regular palm oil and coconut oil listed as 76°; palm kernel oil and fractionated coconut oil are different ingredients.',
          'The supplied recipe reports 28.80% as the Category 9 ceiling for the exact fragrance identity. Confirm current supplier documentation; do not treat this maximum as a target.',
          'Reserve 5 g of the measured olive oil for each mica dispersion. The three dispersions use 15 g total from the 225 g already in the formula.',
        ],
      },
      {
        heading: 'Equipment and safe preparation',
        paragraphs: [
          'Gather calibrated gram scales, a scale suitable for small mica amounts, a thermometer, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, three batter pitchers, silicone spatulas, an immersion blender, and a nonreactive curing rack. Use a loaf mold with at least 800 g capacity and a soap cutter or straight blade.',
          'Wear splash goggles, chemical-resistant gloves, long sleeves, and closed shoes. Ventilate the workspace and keep children and pets away. Use dedicated soapmaking tools; avoid aluminum and fragile glass for NaOH and raw soap.',
          'Weigh 165.14 g distilled water and 69.52 g NaOH separately. Wearing protective equipment, slowly add NaOH to the water while stirring—never water onto dry NaOH. Avoid breathing vapor and let the solution cool securely. If exposure occurs, rinse with running water and follow supplier emergency guidance; do not apply vinegar to skin.',
        ],
        images: [
          {
            src: '/images/evergreen-ombre-prepare-lye.jpeg',
            alt: 'A soapmaker in protective gloves slowly adding sodium hydroxide to a lye-safe pitcher',
            width: 627,
            height: 627,
            caption: 'Illustration: add NaOH slowly to water while wearing splash protection.',
          },
          {
            src: '/images/evergreen-ombre-combine-oils.jpeg',
            alt: 'A soapmaker stirring melted oils in a stainless-steel pot',
            width: 627,
            height: 627,
            caption: 'Illustration: combine the measured oils after fully melting the hard fats.',
          },
        ],
      },
      {
        heading: 'Measure the scent and prepare three greens',
        paragraphs: [
          'Prepare the mold, fragrance portions, and color dispersions before bringing the batter to trace. Weigh fragrance rather than measuring it in drops. Set the pitchers in darkest-to-lightest order so the pour sequence is clear.',
        ],
        steps: [
          {
            text: 'Weigh 15.97 g of the exact Forest Pine fragrance. Divide into 5.32 g, 5.32 g, and 5.33 g portions if scenting each layer separately. Cap and label the supplier bottle.',
            images: [{
              src: '/images/evergreen-ombre-weigh-scent.jpeg',
              alt: 'A small cup of fragrance oil being weighed beside the fragrance bottle',
              width: 627,
              height: 418,
              caption: 'Illustration: weigh fragrance precisely on a gram scale.',
            }],
          },
          {
            text: 'Disperse the planned pale, medium, and deep green mica amounts—0.10 g, 0.30 g, and 0.50 g—with separate 5 g portions of olive oil reserved from the measured 225 g. Keep each color within its supplier’s rate for the batter portion.',
            images: [{
              src: '/images/evergreen-ombre-disperse-greens.jpeg',
              alt: 'Three green color dispersions being stirred in separate cups',
              width: 627,
              height: 418,
              caption: 'Illustration: keep pale, medium, and deep green dispersions separate.',
            }],
          },
          {
            text: 'Melt and combine the measured oils, fully melting the palm and coconut oils. Aim for oils and lye solution around 38–43°C (100–110°F), with all hard fats fully liquid.',
          },
          {
            text: 'Slowly pour the cooled lye solution into the oils. Keep the blender head submerged and alternate short pulses with hand stirring. Stop at a stable, uniform light trace with no separate oil streaks.',
            images: [{
              src: '/images/evergreen-ombre-light-trace.jpeg',
              alt: 'An immersion blender mixing pale soap batter in a stainless-steel pot',
              width: 627,
              height: 418,
              caption: 'Illustration: stop blending when the batter is emulsified and lightly traced.',
            }],
          },
        ],
      },
      {
        heading: 'Divide, scent, and build the ombré',
        paragraphs: [
          'Weigh the batter into three approximately equal portions. Stir one green dispersion into each portion. Keep the lighter batter fluid enough to pour; avoid prolonged blending after the colors are added.',
          'Add one measured fragrance portion to each color and mix by hand. Place deep green at the base, medium sage in the middle, and pale moss on top. All three portions are scented; none is intended to remain white.',
        ],
        steps: [
          {
            text: 'Divide the batter into three equal portions. Add the deep, medium, and pale green dispersions, then hand-stir 5.32 g fragrance into each of the first two portions and 5.33 g into the last. Scrape each cup thoroughly.',
            images: [{
              src: '/images/evergreen-ombre-divide-color-scent.jpeg',
              alt: 'Three green soap batter portions in pitchers being stirred and prepared for layering',
              width: 627,
              height: 418,
              caption: 'Illustration: color and scent all three portions before layering.',
            }],
          },
          {
            text: 'Spread the deep green evenly in the mold. When it can support a gentle pour, add the medium sage over a spatula held close to the surface. Repeat with pale moss. Work in one session; do not wait for the lower layers to develop a dry skin.',
            images: [{
              src: '/images/evergreen-ombre-build-layers.jpeg',
              alt: 'Pale sage batter being poured gently over the deep green base in a loaf mold',
              width: 627,
              height: 418,
              caption: 'Illustration: pour each layer gently over a spatula to protect the bands.',
            }],
          },
          {
            text: 'Protect the mold from dust and leave it securely at room temperature. Check after 24–48 hours or longer. Wear gloves, unmold only when the loaf releases without denting, and cut bars about 2.5 cm (1 inch) thick with fingers clear of the blade.',
            images: [{
              src: '/images/evergreen-ombre-cut-bars.jpeg',
              alt: 'A soapmaker cutting a firm three-tone green ombré loaf into bars',
              width: 627,
              height: 418,
              caption: 'Illustration: cut the loaf only after it releases and holds its shape.',
            }],
          },
        ],
      },
      {
        heading: 'Cure and assess the finished bars',
        paragraphs: [
          'Stand the bars apart on a nonreactive rack in a cool, dry place with airflow for 4–6 weeks, turning periodically. Record the batch date, oil and NaOH lots, supplier purity, fragrance code, temperatures, and exact weights. Do not wrap damp bars tightly or judge the scent from raw batter.',
          'Assess a fully cured trial for color, scent, hardness, and lather before scaling or gifting. The illustrations show the planned design, not a guaranteed result. If you see oily weeping, unusual liquid pockets, or uncertain measurements, isolate the batch and seek recipe-specific assessment rather than gifting it.',
        ],
        table: {
          caption: 'Common evergreen ombré observations',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['Bands merge together', 'The lower layer may have been too fluid or the next pour too forceful. Work in one session and use a spatula close to the surface.'],
            ['Layers separate', 'Avoid long pauses and dry interfaces. Do not add unmeasured oil or mica-only lines between layers.'],
            ['Green shades warm during cure', 'The guide notes tan discoloration for the fragrance. Evaluate cured color rather than adding extra pigment without checking its supplier rate.'],
            ['Batter thickens after scent', 'If it is smooth and already emulsified, stop powered blending and simplify the design. False trace, ricing, and separation are different problems; do not add unmeasured water, oil, alcohol, or lye.'],
          ],
        },
        bullets: [
          'A “Light” scent setting does not guarantee mild fragrance or individual tolerance. Assess and label the finished soap accurately.',
          'If changing or omitting fragrance, recalculate the batch and verify the liquid setting rather than mixing figures from different recipe sheets.',
          'Allow extra time before holiday gifting so the soap can cure and you can assess a finished bar.',
        ],
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 15 g from this measured amount for three mica dispersions.' },
      { id: 'palm-oil', name: 'Regular palm oil · 150 g', searchTerm: 'regular palm oil for cold process soap making', note: 'Mix thoroughly before weighing; do not substitute palm kernel oil.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Assumes 100% purity. Confirm supplier specifications.' },
      { id: 'distilled-water', name: 'Distilled water · 165.14 g', searchTerm: 'distilled water for soap making' },
      { id: 'forest-pine-fragrance', name: 'Forest Pine fragrance oil · 15.97 g', searchTerm: 'Forest Pine Christmas Forest fragrance oil V000363 soap making', note: 'The supplied guide identifies Christmas Forest / V000363. Confirm exact product and current supplier documentation.' },
      { id: 'green-mica', name: 'Three green cosmetic mica shades', searchTerm: 'green mica cold process soap colorant', note: 'Planned doses: 0.10 g pale, 0.30 g medium, 0.50 g deep; follow each colorant supplier’s permitted rate.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Calibrated gram scale', searchTerm: 'digital gram scale for cold process soap making' },
      { id: 'precision-scale', name: 'Scale for small mica weights', searchTerm: 'precision scale 0.01 g soap colorant' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stainless-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'lye safe polypropylene pitcher soap making' },
      { id: 'batter-pitchers', name: 'Three batter pitchers', searchTerm: 'soap making batter pitchers' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatula soap making' },
      { id: 'stick-blender', name: 'Immersion blender', searchTerm: 'immersion stick blender soap making' },
      { id: 'loaf-mold', name: 'Loaf mold · at least 800 g capacity', searchTerm: '800 g silicone loaf mold cold process soap making' },
      { id: 'splash-goggles', name: 'Splash goggles', searchTerm: 'chemical splash safety goggles' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and closed shoes', searchTerm: 'protective clothing soap making safety' },
      { id: 'soap-cutter', name: 'Soap cutter or straight blade', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Nonreactive curing rack', searchTerm: 'wire curing rack handmade soap bars' },
    ],
  },
  {
    slug: 'spring-bloom-layered-soap-recipe',
    title: 'Spring Bloom Layers: Cold-Process Soap Recipe',
    seoTitle: 'Spring Bloom Layered Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make a spring bloom cold-process soap recipe with 500 g of oils, three bright layers, exact NaOH and water weights, and safe spoon-assisted pouring steps.',
    kind: 'recipe',
    excerpt: 'Create a cheerful unscented loaf with leaf-green, lemon-yellow, and blossom-pink bands, a calculator-checked 500 g oil formula, and a gentle spoon-assisted layering method.',
    publishedAt: '2026-11-29',
    author: 'SoapSpice',
    image: {
      src: '/images/spring-bloom-layered-cover.webp',
      alt: 'Three finished spring soaps with green, yellow, and pink layers arranged among tulips and daisies',
      width: 1024,
      height: 1536,
      caption: 'Illustration of the planned three-color design; real colors and finished bars can vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'The SoapSpice calculator values were checked on November 29, 2026. This is a development recipe, not a physically batch-tested formula. Verify supplier SAP values and NaOH purity, then assess a small trial after a full cure before scaling or gifting.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil (regular)', amount: '225 g', oilShare: '45%', note: 'Reserve 15 g from this amount for the three color dispersions.', amazonSearchTerm: 'regular olive oil for cold process soap making' },
        { name: 'Palm oil (regular)', amount: '125 g', oilShare: '25%', note: 'Mix the supply thoroughly before measuring; do not substitute palm kernel oil.', amazonSearchTerm: 'regular palm oil for cold process soap making' },
        { name: 'Coconut oil (76°F)', amount: '100 g', oilShare: '20%', amazonSearchTerm: '76 degree coconut oil for soap making' },
        { name: 'Shea butter', amount: '25 g', oilShare: '5%', amazonSearchTerm: 'shea butter for cold process soap making' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%', amazonSearchTerm: 'castor oil for cold process soap making' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.18 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.', amazonSearchTerm: 'sodium hydroxide beads for soap making' },
        { name: 'Distilled water', amount: '160.54 g', note: 'SoapSpice calculator liquid estimate for this formula.', amazonSearchTerm: 'distilled water for soap making' },
        { name: 'Cold-process-stable cosmetic mica', amount: 'Optional · 0.30 g each of green, yellow, and pink', note: 'Use only if the exact colorant supplier permits this rate for each portion.', amazonSearchTerm: 'green yellow pink cosmetic mica for cold process soap' },
      ],
      notes: [
        'Reserve 15 g of the measured 225 g olive oil: use 5 g for each mica dispersion. Only 210 g goes into the main oil pot; do not add the reserved oil on top.',
        'The planned mica weights are not a supplier approval. Confirm each colorant is suitable for cold-process soap and stay within its current permitted usage rate.',
        'The unscented formula uses 0 g fragrance. Do not add fragrance without recalculating the recipe and checking the exact product documentation.',
        'The 160.54 g water value follows SoapSpice’s disclosed baseline of about 22% of the complete pre-saponification batch. It is a starting estimate, not an optimized liquid amount for every process.',
        'The listed ingredients total about 729.72 g before mica and about 730.62 g with all three planned mica portions. Batter volume is not equal to its weight; leave headspace in the mold.',
      ],
    },
    body: [
      {
        heading: 'A bright, unscented spring loaf',
        paragraphs: [
          'Spring Bloom Layers uses 500 g of oils to create three distinct bands: leaf green at the base, lemon yellow in the middle, and blossom pink on top. The design uses one unscented batter divided into three portions, then layered in one session with a spoon-assisted pour.',
          'The supplied guide’s cover and process illustrations show the intended colors and technique. They are illustrations, not photographs of a batch made from this exact formula; actual colors, layer edges, and cut bars will vary.',
        ],
        bullets: [
          'About 6–8 bars, depending on how thickly the loaf is cut',
          'Unscented: no fragrance is included in the formula',
          'Plan about 60–90 minutes to make, 24–48 hours or longer before unmolding, and 4–6 weeks to cure',
        ],
      },
      {
        heading: 'The formula and calculation check',
        paragraphs: [
          'The five-oil blend is 45% olive, 25% regular palm, 20% coconut oil, 5% shea butter, and 5% castor oil. The smaller shea portion supports the design without making the recipe a high-butter blend. These choices do not guarantee a particular trace speed, lather, or skin response.',
          'For the displayed weights, the calculator’s NaOH SAP values are 0.135 for olive oil, 0.142 for palm oil, 0.183 for coconut oil, 0.128 for shea butter, and 0.128 for castor oil. Their weighted total is 72.825 g NaOH before superfat; multiplying by 0.95 gives 69.18375 g, displayed as 69.18 g at 5% superfat. The calculation assumes 100% NaOH purity.',
          'Use the listed SAP values as references, not a substitute for checking the exact oils and supplier information you have. Recalculate if any oil, amount, purity, or superfat changes.',
        ],
        table: {
          caption: 'Spring Bloom Layers cold-process soap formula',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil (regular)', '225 g (45%)'],
            ['Palm oil (regular)', '125 g (25%)'],
            ['Coconut oil (76°F)', '100 g (20%)'],
            ['Shea butter', '25 g (5%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.18 g'],
            ['Distilled water', '160.54 g'],
            ['Fragrance', '0 g · unscented'],
            ['Optional cosmetic mica', '0.30 g each of green, yellow, and pink, only if supplier permits'],
          ],
        },
        bullets: [
          'The water estimate is about 22% of the complete pre-saponification batch, not 22% of the oils.',
          'Coconut oil labeled 76°F and regular palm oil are ingredient-specific; fractionated coconut oil and palm kernel oil are different materials.',
          'The mica amounts are planned design amounts. Follow the colorant supplier’s current allowed rate for each colored portion.',
        ],
      },
      {
        heading: 'Choose a supported mold and prepare safely',
        paragraphs: [
          'Use a soapmaking-rated silicone loaf mold held by a snug wooden support box or a rigid outer shell. A mold with internal dimensions near 20 × 7 × 6 cm has a geometric capacity of about 840 mL; a roughly 0.9–1 L supported mold leaves useful headspace. Check the actual usable capacity rather than assuming a 731 g batter batch equals 731 mL.',
          'Gather a calibrated gram scale that resolves 0.01 g for NaOH and mica, thermometer, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, three batter pitchers, silicone spatulas, stainless spoon, immersion blender, wire cutter, and nonreactive curing rack.',
          'Wear splash goggles, chemical-resistant gloves, long sleeves, and closed shoes. Ventilate the workspace and keep children and pets away. Use dedicated tools; avoid glass and aluminum for NaOH or raw batter. Keep running water available for accidental exposure and follow the supplier’s emergency instructions. Never apply vinegar to skin to neutralize NaOH.',
        ],
        images: [
          {
            src: '/images/spring-bloom-mold-setup.webp',
            alt: 'Supported silicone loaf mold, batter pitchers, spoon, spatula, and cutter arranged for a spring soap batch',
            width: 1024,
            height: 1536,
            caption: 'Illustration of a supported mold and the basic tools for preparing a layered loaf.',
          },
        ],
      },
      {
        heading: 'Prepare the three colors and soap batter',
        paragraphs: [
          'Set the supported mold on a level counter before mixing. Measure every ingredient before beginning the lye solution so the colors can be poured in one session.',
        ],
        steps: [
          {
            text: 'If using mica, stir each planned 0.30 g portion into its own 5 g portion of the reserved olive oil until smooth. Use only cold-process-suitable cosmetic mica within the exact supplier’s permitted usage rate. Do not add flowers, loose glitter, or extra oil.',
          },
          {
            text: 'Weigh 160.54 g distilled water into a lye-rated polypropylene pitcher. Separately weigh 69.18 g sodium hydroxide. Wearing full protective equipment, slowly add the NaOH to the water while gently stirring—never pour water onto dry NaOH. Keep your face back, ventilate, and let the solution cool securely.',
            images: [{
              src: '/images/spring-bloom-prepare-lye.webp',
              alt: 'A gloved soapmaker slowly adding sodium hydroxide beads to water in a lye-safe pitcher',
              width: 941,
              height: 1672,
              caption: 'Illustration: add NaOH slowly to water while wearing splash protection.',
            }],
          },
          {
            text: 'Mix the palm oil supply thoroughly before measuring. Fully melt the palm oil, coconut oil, and shea butter; add castor oil and the remaining 210 g olive oil. Aim for oils and lye solution around 38–43°C (100–110°F), with all hard fats fully liquid.',
            images: [{
              src: '/images/spring-bloom-combine-oils.webp',
              alt: 'A gloved soapmaker stirring the measured oils in a stainless-steel pot',
              width: 941,
              height: 1672,
              caption: 'Illustration: melt and combine the measured oils before adding the lye solution.',
            }],
          },
          {
            text: 'Carefully add the cooled lye solution to the oils. Keep the immersion-blender head submerged and alternate brief pulses with hand stirring. Stop once the batter is uniformly emulsified, has no oily streaks, and leaves a faint drizzle mark. Divide into three approximately equal portions by weight and hand-stir one color dispersion into each.',
            images: [{
              src: '/images/spring-bloom-blend-trace.webp',
              alt: 'A gloved hand using an immersion blender to mix pale soap batter in a stainless-steel pot',
              width: 941,
              height: 1672,
              caption: 'Illustration: blend only to stable light trace, then divide the batter.',
            }],
          },
        ],
      },
      {
        heading: 'Build clean green, yellow, and pink layers',
        paragraphs: [
          'The green portion forms the base. Let it thicken only until it resembles soft pudding: it should leave a visible ribbon but still spread smoothly. Keep yellow and pink fluid and workable while the base sets up.',
          'Before pouring each new color, test a small spoonful. If it sinks into the layer below, pause briefly and test again. When it rests on top with only a slight indentation, pour gently over the rounded back of a spoon held close to the surface. A high or direct pour can break through the lower band.',
          'Add the pink in the same way after testing that the yellow can support it. Keep all three layers in one session; do not wait for dry skins or add loose powder or free-oil lines between them. Make a few shallow ridges on the pink top, tap the supported mold gently to settle large bubbles, and protect it from dust.',
        ],
        images: [{
          src: '/images/spring-bloom-layering-technique.webp',
          alt: 'Six illustrated stages of spring soap layering from colored batter to cut green, yellow, and pink bars',
          width: 1024,
          height: 1536,
          caption: 'Illustrated sequence: divide and color, thicken green, test the next layer, pour yellow and pink, then cut when firm.',
        }],
        bullets: [
          'Texture matters more than a fixed number of minutes; room temperature and batter conditions vary.',
          'If the batter becomes smooth but too stiff to layer, stop powered blending, spoon it into the mold, and accept a more textured boundary.',
          'Waxy lumps or oily streaks are not proof of stable trace. Pause the decorative design and assess the batch.',
        ],
      },
      {
        heading: 'Unmold, cure, and assess the spring bars',
        paragraphs: [
          'Check the loaf after 24–48 hours, allowing longer if it is sticky or easily dented. Wear gloves, peel away the mold only when the loaf releases cleanly and holds its shape, then cut crosswise into bars about 2.5 cm (1 inch) thick with fingers clear of the blade.',
          'Stand bars apart on a nonreactive rack in a dry, airy place out of direct sun for 4–6 weeks, turning periodically. In humid weather, allow airflow around each face. Wrap only dry, fully cured bars and let used bars drain between washes.',
          'Record the date, exact weights, supplier lots, NaOH purity, temperatures, and unmolding observations. Assess cured hardness, lather, and color from a small trial before scaling or gifting. A cure does not correct excess NaOH, separated oily pockets, or measurement errors; isolate a questionable batch for recipe-specific assessment.',
        ],
        table: {
          caption: 'Troubleshooting the spring layers',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['A new color sinks', 'The lower layer may be too fluid or the pour too forceful. Test again and pour closer to the surface.'],
            ['The batter turns stiff', 'Stop powered blending. If it is smoothly emulsified, spoon it in and accept a more textured boundary.'],
            ['Waxy lumps or oil streaks', 'Do not assume thickness means stable trace. Pause the decorative design and assess the batch.'],
            ['Uneven bands', 'Check that the mold is level and the portions are close in weight; avoid deep spoon strokes.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil (regular) · 225 g', searchTerm: 'regular olive oil for cold process soap making', note: 'Reserve 15 g from the measured amount for the mica dispersions.' },
      { id: 'palm-oil', name: 'Palm oil (regular) · 125 g', searchTerm: 'regular palm oil for cold process soap making', note: 'Mix the supply thoroughly; palm kernel oil is not a substitute.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°F) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'shea-butter', name: 'Shea butter · 25 g', searchTerm: 'shea butter for cold process soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.18 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Calculated assuming 100% NaOH purity.' },
      { id: 'distilled-water', name: 'Distilled water · 160.54 g', searchTerm: 'distilled water for soap making' },
      { id: 'spring-mica', name: 'Optional cosmetic mica · 0.30 g per color', searchTerm: 'green yellow pink cosmetic mica for cold process soap', note: 'Only if the exact colorant supplier permits this rate.' },
    ],
    equipment: [
      { id: 'precision-gram-scale', name: 'Calibrated gram scale · 0.01 g resolution', searchTerm: '0.01 g precision gram scale soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-safe-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making' },
      { id: 'batter-pitchers', name: 'Three batter pitchers', searchTerm: 'soap making batter pitchers' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatulas soap making' },
      { id: 'stainless-spoon', name: 'Stainless-steel spoon', searchTerm: 'stainless steel spoon soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · about 0.9–1 L', searchTerm: '0.9 liter silicone soap loaf mold wooden support box' },
      { id: 'splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'soap-cutter', name: 'Wire cutter or straight blade', searchTerm: 'soap wire cutter loaf soap making' },
      { id: 'curing-rack', name: 'Nonreactive curing rack', searchTerm: 'nonreactive wire curing rack handmade soap' },
    ],
  },
  {
    slug: 'icicle-cascade-dark-blue-soap-recipe',
    title: 'Icicle Cascade Dark-Blue Cold-Process Soap Recipe',
    seoTitle: 'Icicle Cascade Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make unscented Icicle Cascade cold-process soap with a 500 g five-oil formula, sapphire mica, exact NaOH and water weights, safety notes, and illustrated pours.',
    kind: 'recipe',
    excerpt: 'Create deep sapphire-blue bars with tapered ivory icicle ribbons using a 500 g unscented cold-process formula, measured mica, and a gentle pouring technique.',
    publishedAt: '2026-12-02',
    author: 'SoapSpice',
    image: {
      src: '/images/icicle-cascade-soap-cover.jpeg',
      alt: 'Deep sapphire-blue soap bars with flowing ivory icicle ribbons arranged beside a winter window',
      width: 1024,
      height: 1536,
      caption: 'Illustration of the intended blue-and-ivory design; real colors and ribbon patterns will vary.',
    },
    recipeDetails: {
      yield: 'About 6–8 bars, depending on cut size',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks',
      scent: 'Unscented',
      validationNote: 'A calculated development recipe based on the SoapSpice calculator record checked November 29, 2026. Verify supplier SAP values and NaOH purity, revalidate before weighing, and assess a fully cured trial before scaling.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil (regular)', amount: '225 g', oilShare: '45%', note: 'Reserve 5 g from this amount for the blue mica dispersion; use 220 g in the main oil pot.', amazonSearchTerm: 'regular olive oil for cold process soap making' },
        { name: 'Palm oil (regular)', amount: '125 g', oilShare: '25%', note: 'Fully melt and mix the supply before measuring; palm kernel oil is not a substitute.', amazonSearchTerm: 'regular palm oil for cold process soap making' },
        { name: 'Coconut oil (76°F)', amount: '100 g', oilShare: '20%', amazonSearchTerm: '76 degree coconut oil for soap making' },
        { name: 'Shea butter', amount: '25 g', oilShare: '5%', amazonSearchTerm: 'shea butter for cold process soap making' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%', amazonSearchTerm: 'castor oil for cold process soap making' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.18 g', note: 'Calculated at 5% superfat; assumes 100% NaOH purity.', amazonSearchTerm: 'sodium hydroxide beads for soap making' },
        { name: 'Distilled water', amount: '160.54 g', note: 'Starting liquid estimate for this calculator setup; revalidate if the formula changes.', amazonSearchTerm: 'distilled water for soap making' },
        { name: 'Sapphire-blue cosmetic mica', amount: 'Planned: 0.25 g', note: 'Use only if the exact colorant is suitable for cold-process soap and the supplier permits this rate.', amazonSearchTerm: 'sapphire blue mica cold process soap colorant' },
      ],
      notes: [
        'Reserve 5 g of the measured 225 g olive oil for the mica dispersion. Only 220 g goes into the main oil pot; the reserved oil returns with the blue batter and is not extra oil.',
        'The planned 0.25 g mica is a color starting point, not a supplier approval. Check current colorant guidance and do not increase the amount by eye.',
        'This formula is unscented and uses 0 g fragrance. Recalculate and check exact product documentation before adding any fragrance.',
        'The 160.54 g water estimate is about 22% of the complete pre-saponification batch, not 22% of the oil weight; it is a disclosed baseline, not an optimized amount for every process.',
        'The oil, NaOH, and water total about 729.72 g before mica. Batter volume differs from weight; use a supported mold with headspace.',
      ],
    },
    body: [
      {
        heading: 'An unscented winter soap with icicle ribbons',
        paragraphs: [
          'Icicle Cascade pairs a deep sapphire-blue base with narrow, warm-ivory streams that taper down through the loaf. The design uses a five-oil, 500 g cold-process base and a small, measured amount of blue mica. The ivory portion stays uncolored.',
          'The supplied cover and process illustrations show the intended appearance and pour sequence. They are a visual guide rather than photographs of a batch made from this exact formula; actual colors, ribbons, and cut faces will vary.',
        ],
        bullets: [
          '500 g of oils with a 5% superfat',
          'Unscented: the formula contains 0 g fragrance',
          'Plan about 60–90 minutes to make, 24–48 hours or longer before unmolding, and 4–6 weeks to cure',
        ],
      },
      {
        heading: 'Formula and calculator record',
        paragraphs: [
          'The oil blend is 45% olive oil, 25% regular palm oil, 20% coconut oil, 5% shea butter, and 5% castor oil. For this exact blend, the supplied calculator record gives 69.18 g sodium hydroxide (NaOH) at 5% superfat and 160.54 g distilled water. The NaOH amount assumes 100% purity.',
          'The displayed NaOH value corresponds to a weighted SAP total of 72.825 g before superfat: 225 g olive at 0.135, 125 g palm at 0.142, 100 g coconut at 0.183, 25 g shea at 0.128, and 25 g castor at 0.128. Apply the 5% superfat and round to 69.18 g. Check the exact oil types, supplier SAP references, NaOH purity, and weights you have, then revalidate in the SoapSpice calculator.',
        ],
        table: {
          caption: 'Icicle Cascade cold-process soap formula',
          headers: ['Ingredient or setting', 'Amount'],
          rows: [
            ['Olive oil (regular)', '225 g (45%)'],
            ['Palm oil (regular)', '125 g (25%)'],
            ['Coconut oil (76°F)', '100 g (20%)'],
            ['Shea butter', '25 g (5%)'],
            ['Castor oil', '25 g (5%)'],
            ['Total oils', '500 g'],
            ['Superfat', '5%'],
            ['Sodium hydroxide (NaOH)', '69.18 g'],
            ['Distilled water', '160.54 g'],
            ['Fragrance', '0 g · unscented'],
            ['Sapphire-blue cosmetic mica', 'Planned: 0.25 g, within supplier guidance'],
            ['Ivory portion', 'Uncolored'],
          ],
        },
        bullets: [
          'The liquid estimate uses about 22% of the complete pre-saponification batch mass; it is not 22% of the oil weight.',
          'Use regular palm oil and coconut oil labeled 76°F. Palm kernel oil and fractionated coconut oil are different ingredients.',
          'The 0.25 g mica amount is a planned color starting point. Follow the exact colorant supplier’s current permitted usage rate.',
        ],
      },
      {
        heading: 'Choose the mold and prepare safely',
        paragraphs: [
          'Use a level, supported silicone loaf mold around 0.9–1 L. Internal dimensions near 20 × 7 × 6 cm have a geometric capacity of about 840 mL; check the usable mold capacity and leave headspace because batter weight is not the same as volume.',
          'Gather a gram scale resolving 0.01 g for NaOH and mica, thermometer, stainless-steel pot, lye-rated heat-resistant polypropylene pitcher, three batter containers, silicone spatulas, stainless-steel spoon, immersion blender, soap cutter, and a nonreactive curing rack.',
          'Wear splash goggles, chemical-resistant gloves, long sleeves, and closed shoes. Ventilate the area and keep children and pets away. Use dedicated soapmaking tools; avoid glass and aluminum for lye or raw batter. Keep running water available for exposure and follow the supplier’s emergency instructions.',
        ],
        bullets: [
          'Measure all ingredients before mixing so the two colors can be poured while the batter is fluid.',
          'Set the mold on a stable, level surface and keep the blue and ivory containers within easy reach.',
          'Do not substitute fragrance, oils, or liquid without recalculating the formula and checking material-specific guidance.',
        ],
      },
      {
        heading: 'Prepare the five-oil soap base',
        paragraphs: [
          'Use grams for every formula amount. The process images below follow the supplied guide; keep your face back when making the lye solution and allow it to cool securely.',
        ],
        steps: [
          {
            text: 'Weigh 160.54 g distilled water into a lye-rated polypropylene pitcher and 69.18 g NaOH into a separate dry container. Wearing full protective equipment, slowly add the NaOH to the water while stirring. Never pour water onto dry NaOH. Let the solution cool in a secure, ventilated place.',
            images: [{
              src: '/images/icicle-cascade-prepare-lye.jpeg',
              alt: 'Gloved soapmaker slowly pouring sodium hydroxide beads into water in a heat-resistant pitcher',
              width: 941,
              height: 1672,
              caption: 'Illustration: slowly add NaOH to water while wearing splash protection.',
            }],
          },
          {
            text: 'Fully melt and mix the palm oil supply before weighing. Melt 125 g palm oil, 100 g coconut oil, and 25 g shea butter; combine with 25 g castor oil and 220 g olive oil. Keep the remaining 5 g olive oil for dispersing the mica. Aim for oils and cooled lye solution around 100–110°F (38–43°C), with hard fats fully liquid.',
            images: [{
              src: '/images/icicle-cascade-combine-oils.jpeg',
              alt: 'Soapmaker stirring fully melted golden oils in a stainless-steel pot',
              width: 941,
              height: 1672,
              caption: 'Illustration: melt and combine the measured oils before adding the lye solution.',
            }],
          },
          {
            text: 'Add the cooled lye solution to the oils. Keep the immersion-blender head submerged and alternate brief pulses with hand stirring. Stop at an even, stable light trace with no oily streaks. Disperse the planned 0.25 g mica in the reserved 5 g olive oil until smooth.',
            images: [{
              src: '/images/icicle-cascade-light-trace.jpeg',
              alt: 'Immersion blender held below the surface of pale soap batter in a stainless-steel pot',
              width: 941,
              height: 1672,
              caption: 'Illustration: blend only to a uniform, stable light trace.',
            }],
          },
        ],
      },
      {
        heading: 'Pour the blue base and ivory icicles',
        paragraphs: [
          'The visual sequence below shows the four key design moves: divide the batter, pour a fluid blue base, stream ivory into the blue, and reveal the tapered ribbons after cutting. Work promptly, but keep the streams controlled.',
        ],
        images: [{
          src: '/images/icicle-cascade-technique-overview.jpeg',
          alt: 'Four illustrated stages of Icicle Cascade soapmaking: divide blue and ivory batter, pour a blue base, stream ivory ribbons, and reveal the finished bars',
          width: 1024,
          height: 1536,
          caption: 'Illustrated sequence from color division through the finished icicle-ribbon bars.',
        }],
        steps: [
          {
            text: 'At stable light trace, transfer about 60% of the batter to the blue pitcher and leave about 40% natural ivory. Hand-stir the smooth mica dispersion into the larger blue portion.',
          },
          {
            text: 'Set the supported mold level and pour in the blue portion while it is still fluid enough to accept the ivory streams. Do not wait for the blue surface to support a spoonful; this is a flowing-pour design, not a separate layered technique.',
          },
          {
            text: 'Pour a thin ivory stream along the length of the loaf from a modest height. Repeat along a few paths, sometimes closer to the surface for shallower ribbons. Avoid splashing or lifting the stream unnecessarily high.',
          },
          {
            text: 'Let the stream create the pattern; do not drag a spatula through the full loaf. Use the remaining ivory for a few restrained top trails, then keep the top flat or softly textured.',
          },
        ],
        bullets: [
          'If the ivory stays on top, the blue base may have thickened too much or the stream may be too gentle; next time, work at fluid stable light trace.',
          'If the colors turn uniform, the batter may have been overmixed or poured too forcefully; use thin streams and stop manipulating.',
          'Mica strength varies. Test the exact colorant within supplier limits instead of increasing the amount by eye.',
        ],
      },
      {
        heading: 'Unmold, cure, and assess the bars',
        paragraphs: [
          'Protect the mold from dust and check it after 24–48 hours. Allow more time if the loaf dents, sticks, or releases poorly. When it is firm, wear gloves, unmold, and cut crosswise into bars about 2.5 cm (1 inch) thick with fingers clear of the blade.',
          'Stand bars apart on a nonreactive rack in a dry, airy place away from direct sun for 4–6 weeks, turning periodically. Evaluate a fully cured trial bar for hardness, lather, color, and appearance before scaling or gifting. A cure cannot correct incorrect lye weights or a separated batch.',
          'Record exact weights, oil and NaOH lots, supplier purity, temperatures, trace, pour height, and unmolding date. If oily weeping, unusual liquid pockets, or uncertain measurements appear, isolate the batch and seek recipe-specific assessment.',
        ],
        table: {
          caption: 'Icicle Cascade design observations',
          headers: ['What you notice', 'What to adjust next time'],
          rows: [
            ['Ivory stays on top', 'The blue base may have thickened too much or the stream may be too gentle; work at fluid stable light trace.'],
            ['Both colors look uniform', 'Use thinner streams with less force and avoid deep stirring.'],
            ['Blue is stronger than planned', 'Mica strength varies; test the exact colorant within its supplier limits rather than adding more by eye.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil (regular) · 225 g', searchTerm: 'regular olive oil for cold process soap making', note: 'Reserve 5 g from this measured amount for the mica dispersion.' },
      { id: 'palm-oil', name: 'Palm oil (regular) · 125 g', searchTerm: 'regular palm oil for cold process soap making', note: 'Fully melt and mix the supply; palm kernel oil is not a substitute.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°F) · 100 g', searchTerm: '76 degree coconut oil for soap making' },
      { id: 'shea-butter', name: 'Shea butter · 25 g', searchTerm: 'shea butter for cold process soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.18 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Calculated assuming 100% NaOH purity.' },
      { id: 'distilled-water', name: 'Distilled water · 160.54 g', searchTerm: 'distilled water for soap making' },
      { id: 'sapphire-blue-mica', name: 'Sapphire-blue cosmetic mica · planned 0.25 g', searchTerm: 'sapphire blue mica cold process soap colorant', note: 'Use only if the exact colorant is suitable and within the supplier’s permitted rate.' },
    ],
    equipment: [
      { id: 'precision-gram-scale', name: 'Gram scale · 0.01 g resolution', searchTerm: '0.01 g precision gram scale soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel pot', searchTerm: 'stainless steel pot soap making' },
      { id: 'lye-pitcher', name: 'Lye-rated polypropylene pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making' },
      { id: 'batter-containers', name: 'Three batter containers', searchTerm: 'soap making batter pouring pitchers' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas and spoon', searchTerm: 'silicone spatula spoon soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · about 0.9–1 L', searchTerm: '0.9 liter silicone soap loaf mold wooden support box' },
      { id: 'splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves and closed shoes', searchTerm: 'protective clothing chemical resistant soap making' },
      { id: 'soap-cutter', name: 'Soap cutter or straight blade', searchTerm: 'soap wire cutter loaf soap making' },
      { id: 'curing-rack', name: 'Nonreactive curing rack', searchTerm: 'nonreactive wire curing rack handmade soap' },
    ],
  },
  {
    slug: 'creative-uses-for-handmade-soap-beyond-bathing',
    title: '8 Creative Uses for Handmade Soap Beyond Bathing',
    seoTitle: '8 Creative Uses for Handmade Soap | SoapSpice',
    seoDescription: 'Discover eight ways to display and gift cured handmade soap—from seasonal décor and drawer sachets to party favors—with practical setup and care tips.',
    kind: 'article',
    excerpt: 'Give fully cured handmade soap a place in home décor, drawer displays, gifts, and party favors with eight simple ideas and practical care tips.',
    publishedAt: '2026-12-03',
    author: 'SoapSpice',
    image: {
      src: '/images/creative-uses-seasonal-soap-display.jpeg',
      alt: 'Orange, coral, and cream handmade soap bars arranged as a decorative display',
      width: 1536,
      height: 1024,
      caption: 'Eight ideas for styling finished handmade soap, from small displays to thoughtful gifts.',
    },
    body: [
      {
        heading: 'Create a small seasonal art display',
        paragraphs: [
          'Treat a favorite bar like a miniature piece of handmade art. Mango Coral marbling makes a bright focal point, while lavender swirls and sunset layers add contrast. A hallway console, bedroom shelf, or craft-room cabinet can become a small gallery of your making skills.',
          'A restrained setting makes the design easier to see: pale stone for Mango Coral, soft linen for lavender swirls, or warm ivory for sunset layers. Rotate the display with the season and return the bars to dry storage when they are no longer on show.',
          'Best pairing: unscented oatmeal or Castile for a visual display, or a fragranced lavender swirl bar if everyone using the room enjoys the scent. Do not expect one bar to scent an entire room.',
        ],
        images: [{
          src: '/images/creative-uses-seasonal-soap-display.jpeg',
          alt: 'Seasonal soap bars arranged on a tray with ribbon and greenery',
          width: 1536,
          height: 1024,
          caption: 'A dry tray keeps the display separate from furniture and porous surfaces.',
        }],
        steps: [
          'Start with a dry ceramic dish, glazed tray, or another nonreactive display surface. Keep raw soap off polished wood, porous stone, and painted furniture.',
          'Stand one or two stable bars with their decorated cut faces forward. Add a smaller object behind them for height instead of balancing soap in an unstable tower.',
          'Add ribbon, a small decorative object, or greenery around the tray. Keep decorations separate from the bars and avoid direct sun, heaters, and lit candles.',
        ],
      },
      {
        heading: 'Make a gentle drawer-fragrance sachet',
        paragraphs: [
          'A still-fragrant soap can offer a subtle scent in a small enclosed space. A fragranced lavender swirl bar may suit a dry accessories drawer if its scent is welcome. The effect depends on the actual fragrance and how much remains after cure; an unscented bar will not perfume a drawer.',
          'Use this as a gentle fragrance accent in an already clean, dry drawer. It does not replace drying damp belongings or correcting the source of a musty smell. Keep fabric items separate if any color or fragrance transfer would matter.',
          'Best pairing: a still-fragrant lavender bar in a dry accessories drawer. Choose another idea for fragrance-sensitive households.',
        ],
        images: [{
          src: '/images/creative-uses-soap-drawer-sachet.jpeg',
          alt: 'A lavender-and-ivory soap bar protected in a small breathable pouch',
          width: 1536,
          height: 1024,
          caption: 'A removable pouch makes it easy to move the bar away from delicate fabrics.',
        }],
        steps: [
          'Choose a fully cured bar that is completely dry and place it in a clean, breathable pouch. A pouch makes the bar easy to remove but is not a guaranteed barrier against fragrance or color transfer.',
          'Put the pouch in a separate ceramic dish or lined compartment, away from direct contact with clothes, paper, and delicate fabrics. Leave room around it instead of pressing it into folded linens.',
          'Check the drawer periodically. Remove the soap if the space feels damp, the scent is unwanted, or the bar develops a sticky surface. Replace or remove it when its fragrance fades.',
        ],
      },
      {
        heading: 'Add a handmade accent to place cards',
        paragraphs: [
          'A small soap presentation can make a spring gathering or special dinner feel personal. It gives each place setting a piece of your craft without turning the dinner plate into a product display. Keep the place card in its own holder so the soap stays intact.',
          'Choose an unscented bar when it will sit near a meal. Keep soap and its packaging away from food, serving boards, and edible garnishes. If guests take a bar home, include its ingredients and scent information.',
          'Best pairing: an unscented oatmeal or plain Castile bar, with the card holder beside the soap rather than supported by it.',
        ],
        images: [{
          src: '/images/creative-uses-soap-place-card.jpeg',
          alt: 'Handmade soap displayed beside a place card at a decorated table setting',
          width: 1536,
          height: 1024,
          caption: 'Keep soap on a separate dish outside the plate and cutlery area.',
        }],
        steps: [
          'Wrap a cured bar with a paper belly band that identifies it as soap. Leave enough of the decorated face visible for guests to appreciate the swirls or insert.',
          'Set it on a small separate dish outside the plate and cutlery area. Place a freestanding name-card holder beside it; do not cut a slot in the soap or push a metal spike into it.',
          'Match the band or ribbon to your napkins. An ivory band and pale linen ribbon complement oatmeal bars; a small seasonal flower beside the dish can echo the table colors.',
        ],
      },
      {
        heading: 'Turn a wrapped bar into a gift topper',
        paragraphs: [
          'A little soap can do the decorative work of a large bow or disposable embellishment. It adds color and a second handmade surprise to a present, especially when its design echoes the wrapping paper.',
          'Mango Coral marbling looks bright against cream paper and coral ribbon. Lavender swirls suit pale kraft paper with a soft purple accent. Attach the packaging rather than gluing raw soap to the parcel, so the bar remains easy to remove and enjoy.',
          'Best pairing: a smaller guest-size bar that the parcel can support comfortably. The topper is a presentation idea, not a reason to use soap before it has finished curing.',
        ],
        images: [{
          src: '/images/creative-uses-soap-gift-topper.jpeg',
          alt: 'A colorful handmade soap bar wrapped as a gift topper with ribbon and a tag',
          width: 1536,
          height: 1024,
          caption: 'A visible soap face and a clear label make the gift easy to identify.',
        }],
        steps: [
          'Choose a small, dry bar and protect it in suitable paper packaging or a fitted pouch with an inner paper band. Keep fragrance and color away from the gift wrap; a sheer pouch alone may not prevent transfer.',
          'Tie the packaging securely into the parcel ribbon. Support the package underneath the bar rather than pulling a thin ribbon tightly across the soap edges.',
          'Add a clear SOAP tag and ingredient information. Keep the marbling or layers visible through a window or open sleeve, then check that the parcel stays stable when carried.',
        ],
      },
      {
        heading: 'Give an adult Advent calendar a craft surprise',
        paragraphs: [
          'An Advent calendar does not have to be filled with sweets. A decorative soap can become one memorable reveal in a calendar made for an adult who enjoys handmade objects, fragrance, or soapmaking.',
          'A single soap surprise among craft notes, ribbon, and other thoughtful items can feel more considered than repeating the same gift every day. Keep it clearly separate from food and identify it as soap, particularly in a shared family calendar.',
          'Best pairing: one small colorful bar matched to the recipient’s scent preferences, or an unscented version for someone who prefers a visual craft gift.',
        ],
        images: [{
          src: '/images/creative-uses-soap-advent-calendar.jpeg',
          alt: 'A small wrapped handmade soap placed in an adult Advent calendar compartment',
          width: 1536,
          height: 1024,
          caption: 'Check the compartment size before choosing a bar.',
        }],
        steps: [
          'Measure a compartment before selecting a bar. Choose a small, properly made guest-size soap that fits without forcing the drawer closed. If a full-size bar is too large, place a note inside and keep the wrapped soap beside the calendar.',
          'Wrap it in a labeled sleeve or box. Include the scent and ingredients, especially if the recipient has preferences. Use only completely cured, dry bars.',
          'Pair that day’s reveal with a small card explaining the design, such as three flowing sunset layers or mango-yellow and coral ribbons through creamy soap.',
        ],
      },
      {
        heading: 'Display a mini bar as a hanging ornament',
        paragraphs: [
          'A miniature soap can become a temporary hanging decoration when it is held in supportive packaging. This works best with a small guest-size bar on a sturdy display branch or peg, rather than a heavy full-size loaf slice.',
          'A clear or open-weave pouch lets the lavender and ivory swirls show through, while a cream ribbon loop keeps the miniature bar in focus. This is a short seasonal display, not a way to cure soap inside a pouch or guarantee that its fragrance will perfume a tree.',
          'Best pairing: a lightweight miniature lavender swirl bar in a supportive pouch. Display large bars on a tray instead.',
        ],
        images: [{
          src: '/images/creative-uses-soap-hanging-ornament.jpeg',
          alt: 'A miniature handmade soap bar held in a pouch with a hanging ribbon',
          width: 1536,
          height: 1024,
          caption: 'Attach the loop to the pouch or packaging, not through the soap.',
        }],
        steps: [
          'Select a dry, fully cured miniature bar. Put it in a close-fitting pouch with a sound stitched base or small supportive hanging package, then add a clear SOAP tag.',
          'Tie the loop to the pouch or packaging, not through a hole drilled in the bar. Check that the branch or hook is strong enough before letting go.',
          'Hang it well clear of hot bulbs, heaters, and moisture. Keep it out of reach of young children and pets; take it down if the package loosens or the bar becomes damp.',
        ],
      },
      {
        heading: 'Make a small bathroom fragrance hamper',
        paragraphs: [
          'A small open basket of scented handmade soaps can bring color and a gentle fragrance accent to a bathroom. A shallow basket about 15–20 cm wide is enough for a few bars without crowding a shelf.',
          'The fragrance effect depends on the exact soap, its age, room size, and airflow. It may be noticeable close to the basket, but it is not a guaranteed room freshener or odor-removal treatment. Keep normal bathroom ventilation and cleaning in place.',
        ],
        images: [{
          src: '/images/creative-uses-soap-bathroom-hamper.jpeg',
          alt: 'Several handmade soap bars arranged loosely in a small bathroom display basket',
          width: 1536,
          height: 1024,
          caption: 'A small removable dish protects the basket and shelf from moisture.',
        }],
        steps: [
          'Choose properly made, fully cured, completely dry scented bars. Unscented bars can contribute to the display but will not add perfume. Group compatible scents rather than combining several competing fragrances.',
          'Set a removable ceramic insert or dish inside the basket, then arrange three or four bars loosely with their decorated faces visible. Keep a little space between them and place the basket on its own tray.',
          'Position it on a dry, ventilated shelf away from the basin, shower spray, direct sun, and heat. Keep spare towels elsewhere. Inspect it regularly and remove any bar that becomes damp or sticky.',
        ],
      },
      {
        heading: 'Make a thoughtful party favor or thank-you keepsake',
        paragraphs: [
          'A handmade soap is a small way to acknowledge a holiday host, craft-workshop guest, or friend who helped with a project. The favor carries a personal message and a piece of your making story.',
          'For a craft gathering, display Mango Coral, lavender swirls, sunset layers, and unscented oatmeal so adults can choose a favorite. Add a brief note about who poured, cut, or designed the soap. Complete your normal finished-soap assessment before giving bars away.',
          'Best pairing: a consistent guest-size bar with clear labeling and a message written for the recipient.',
        ],
        images: [{
          src: '/images/creative-uses-soap-party-favor.jpeg',
          alt: 'A collection of colorful handmade soap bars packaged as small party favors',
          width: 1536,
          height: 1024,
          caption: 'A consistent guest-size bar and clear labeling make a thoughtful keepsake.',
        }],
        steps: [
          'Select consistent, properly made, fully cured bars. Inspect their appearance and packaging before gifting. Use a scent the recipient welcomes, or offer an unscented option.',
          'Package each bar in a fitted sleeve or soap box. Let the decorated face show through a window and include an accurate ingredient list, scent information, and a batch identifier.',
          'Add a short thank-you card and tie ribbon around the packaging, not tightly into the soap. Keep finished favors dry, cool, and separate from edible gifts until the event.',
        ],
      },
      {
        heading: 'Keep the beauty: care, scent, and presentation',
        paragraphs: [
          'Cold-process soap needs its normal curing period before any of these uses. Once a bar is properly cured and dry, protect it from damp conditions, strong heat, and direct sun. Bring displayed bars back to suitable dry storage when the display ends. Follow the care guidance for the actual soap; melt-and-pour bars may need different wrapping.',
          'Will every soap scent a drawer? No. The bar must contain fragrance that is still noticeable, and the effect is local and variable. Can soap sit directly on fabric or furniture? Use a separate dish, protective paper, or suitable packaging; colorants, fragrance, and residual oils can transfer. Can a newly made loaf be packaged immediately? Complete its normal cure and evaluation first. These ideas do not shorten curing or establish that a batch is safe.',
        ],
        table: {
          caption: 'Choose a SoapSpice design for the occasion',
          headers: ['Design', 'Good visual roles'],
          rows: [
            ['Mango Coral / Sunset', 'Colorful displays, gift toppers, calendar surprises, and party favors.'],
            ['Lavender Drop Swirl', 'Displays and hanging miniatures; scent accents only when the bar is still fragrant.'],
            ['Oatmeal / Olive Castile', 'Neutral styling and table accents; unscented versions provide visual appeal without perfume.'],
          ],
        },
      },
    ],
    ingredients: [],
    equipment: [],
    sidebarProducts: [
      {
        id: 'soap-package-boxes',
        name: 'Soap Package Boxes',
        searchTerm: 'soap package boxes handmade soap',
        note: 'Check dimensions and labeling space for your cured bars.',
      },
      {
        id: 'soap-package-mesh-exfoliating-bags',
        name: 'Soap Package Mesh Exfoliating Bags',
        searchTerm: 'mesh exfoliating bags for handmade soap',
        note: 'Check material, size, and whether the open weave suits your display.',
      },
      {
        id: 'soap-package-drawstring-bags',
        name: 'Soap Package Drawstring Bags',
        searchTerm: 'drawstring bags for handmade soap packaging',
        note: 'Choose a size and closure that support the intended bar.',
      },
    ],
  },
  {
    slug: 'fresh-start-sage-green-swirl-soap-recipe',
    title: 'Fresh Start Sage Green Swirl Cold Process Soap Recipe',
    seoTitle: 'Sage Green Swirl Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make a sage green and ivory cold-process soap swirl with a 500 g oil formula, illustrated in-the-pot technique, clear lye safety, and calculator-based amounts.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Welcome a fresh start with creamy ivory bars and soft sage ribbons. This unscented 500 g cold-process recipe walks through a simple in-the-pot swirl, from weighing oils to curing.',
    publishedAt: '2026-12-03',
    author: 'SoapSpice',
    image: freshStartSageImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars, depending on mold size and cut thickness',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks or longer as needed',
      scent: 'Unscented · 0 g fragrance',
      validationNote: 'The supplied PDF lists 68.6 g NaOH and 139.3 g water for a 33% lye concentration. The amounts below instead use SoapSpice’s current catalog SAP values at 5% superfat and its separate 22%-of-complete-batch water estimate. Verify the oil identity, supplier SAP, and NaOH purity, then recalculate before making; these are planning figures, not a certification or physical batch test.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%' },
        { name: 'Shea butter', amount: '125 g', oilShare: '25%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '68.83 g', note: 'Current catalog-based estimate at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.44 g', note: 'SoapSpice 22% complete-batch estimate; not the PDF’s 33% lye-concentration amount.' },
        { name: 'Sage-green mica', amount: '0.5 g', note: 'Use only a colorant rated by its supplier for cold-process rinse-off soap.' },
        { name: 'Fragrance', amount: '0 g', note: 'Unscented reference batch. Optional fragrance requires exact supplier and IFRA Category 9 checks.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
      ],
      notes: [
        'Reserve 5 g from the measured 225 g olive oil to disperse the mica; return it to the green portion so it is not extra oil.',
        'Keep the batch unscented unless the exact fragrance is suitable for cold process, behaves appropriately, and is within its supplier’s IFRA Category 9 limit. Follow that supplier’s calculation basis; do not assume the limit is based on oil weight.',
        'The PDF’s 33% lye-concentration water amount and SoapSpice’s 22% complete-batch estimate are different methods. Do not combine the water amount from one method with the NaOH amount from another.',
      ],
    },
    body: [
      {
        heading: 'A quiet sage-and-ivory swirl',
        paragraphs: [
          'This January-inspired design keeps creamy ivory as the main color and adds soft sage ribbons with a simple in-the-pot swirl. The 500 g oil batch is unscented, so the color and pour pattern stay in focus.',
          'The bars shown are a visual reference, not a promise of an identical result. Each cut face will reveal a different pattern, and mica color can shift during gel, cure, and photography.',
        ],
      },
      {
        heading: 'Check the formula and its water method',
        paragraphs: [
          'The uploaded PDF uses 68.6 g sodium hydroxide and 139.3 g water at a 33% lye concentration. SoapSpice’s current calculator uses its listed SAP references and a different, disclosed 22%-of-complete-batch liquid estimate, so the displayed table follows the site’s current calculation instead. Those water methods are not interchangeable.',
          'Before weighing, confirm that the oils match the listed types, check their supplier SAP information, verify the sodium hydroxide purity, and enter the batch in the calculator. If any input differs, use the newly calculated NaOH and liquid amounts together. Never estimate NaOH or substitute a different oil without recalculating.',
        ],
        bullets: [
          'The reference batch is 500 g total oils with 5% superfat and no fragrance.',
          'The NaOH estimate assumes 100% sodium hydroxide purity; the amount changes if the actual purity differs.',
          'Weigh all materials by mass. Do not replace grams with cups, teaspoons, or volume measures.',
        ],
      },
      {
        heading: 'Prepare the mold, color, and safety gear',
        paragraphs: [
          'Use a straight-sided silicone loaf mold in a rigid support with at least 800 mL usable capacity. Set out a digital scale, thermometer, lye-rated heat-resistant polypropylene or stainless-steel containers, a stainless mixing pot, immersion blender, two batter pitchers, silicone spatulas, soap cutter, and nonreactive curing surface. Keep soap tools separate from food tools; do not use aluminum.',
          'Before handling sodium hydroxide or raw soap batter, put on splash goggles, alkali-resistant gloves, long sleeves, long trousers, and closed shoes. Work with ventilation, protect the worktop, and keep children and pets away.',
        ],
        images: [freshStartSageImages.prepare],
        steps: [
          'Weigh the four oils separately. Set aside 5 g of the measured olive oil for the mica dispersion; the remaining olive oil goes into the base oils.',
          'Stir 0.5 g of sage-green mica into the reserved oil until smooth. Prepare the mold, a small pitcher for the green portion, and all other ingredients before mixing.',
        ],
      },
      {
        heading: 'Mix the sodium hydroxide solution safely',
        paragraphs: [
          'Use a stable, compatible container on a heat-resistant surface. Always add the measured sodium hydroxide slowly into the measured water while stirring gently—never pour water onto dry NaOH. Keep your face away from the container and avoid breathing vapors.',
        ],
        images: [freshStartSageImages.lye],
        steps: [
          'Weigh the calculator-confirmed distilled water into a lye-compatible container. Weigh NaOH separately in a dry, compatible container.',
          'Slowly sprinkle the NaOH into the water while stirring gently. Continue until dissolved; the solution heats sharply.',
          'Let it cool naturally in a secure, ventilated place away from people and pets. Do not seal a hot solution in an airtight container.',
          'Aim to combine the lye solution and oils at about 38–43°C (100–109°F), with the oils fully liquid.',
        ],
        bullets: [
          'If NaOH contacts skin, immediately rinse with plenty of running water and follow the supplier’s safety data sheet; do not try to neutralize skin with vinegar.',
          'For eye exposure, begin immediate irrigation and seek urgent medical assistance.',
        ],
      },
      {
        heading: 'Melt, cool, and emulsify the oils',
        paragraphs: [
          'Fully melt the coconut oil and shea butter so no solid flecks remain. Remove the pot from heat, then stir in the remaining olive oil and castor oil. Let the oils cool to approximately 38–43°C while keeping the fats fully liquid.',
        ],
        images: [freshStartSageImages.emulsify],
        steps: [
          'Slowly pour the cooled NaOH solution into the oils with the blender switched off. Tilt the blender to release trapped air, then keep its bell submerged.',
          'Alternate short stick-blender pulses with hand stirring. Stop once the batter is uniform, thin, and emulsified, with no oily streaks or separation.',
          'If the mixture thickens while it cools, check for setting hard fats rather than assuming it has reached trace. Use fully melted oils and avoid over-blending.',
        ],
      },
      {
        heading: 'Divide the batter and color the sage portion',
        paragraphs: [
          'Keep roughly three quarters of the batter in the main pitcher as creamy ivory. Transfer about one quarter to a smaller pitcher for the sage color. Divide by batter weight, excluding the reserved mica-and-oil dispersion until it is added.',
        ],
        images: [freshStartSageImages.divide],
        steps: [
          'Scrape the full reserved mica-and-oil slurry into the smaller portion and hand-stir until the color is even. This returns the reserved olive oil to the recipe.',
          'Leave the larger portion uncolored; no titanium dioxide is needed for the ivory base.',
          'Check that both portions still pour in thin streams. If either begins to thicken, work promptly and skip elaborate top decoration.',
        ],
      },
      {
        heading: 'Make one loose in-the-pot sweep',
        paragraphs: [
          'Pour the sage portion into the ivory pitcher at about three separate points. Pour close to the surface for some color to remain near the top, while letting part of the stream enter more deeply. Avoid splashing.',
        ],
        images: [freshStartSageImages.swirl],
        steps: [
          'Draw a silicone spatula through the batter once in a broad, relaxed sweep. Do not whisk or circle repeatedly around the pitcher.',
          'Stop while the sage and ivory are still distinct. The pour into the mold will stretch the colored areas into ribbons; extra stirring can muddy the contrast.',
        ],
      },
      {
        heading: 'Pour the loaf and let it set',
        paragraphs: [
          'Bring the pitcher close to the supported mold and pour in one controlled stream along its length. Keep the stream low, move steadily from end to end, and do not overfill.',
        ],
        images: [freshStartSageImages.pour],
        steps: [
          'Scrape the pitcher gently to transfer the remaining batter, keeping the last attractive ribbons for the top if practical.',
          'Tap the supported mold gently on the protected worktop to release larger air pockets. Set it level in a secure, ventilated space away from children, pets, and direct sun.',
          'Cover loosely with a rigid cover that does not touch the batter. For this beginner version, do not use an oven or heating pad. In a warm room, avoid heavy insulation and check for overheating, swelling, or cracks.',
        ],
      },
      {
        heading: 'Unmold, cut, cure, and assess',
        paragraphs: [
          'Begin checking the loaf after 24–48 hours. Timing varies with room conditions and gel. The loaf should feel firm, release cleanly, and hold its shape before you unmold it. Keep gloves on while handling fresh soap.',
        ],
        images: [freshStartSageImages.cut],
        steps: [
          'Gently peel back the silicone mold while supporting the loaf. If it sticks or dents, leave it longer and check again.',
          'Mark even bars about 2–2.5 cm thick. Use a straight non-serrated blade or soap cutter and press down smoothly. If the loaf smears, wait; do not force a brittle or soft cut.',
          'Place the bars on a clean, nonreactive curing surface with space between them. Cure in a cool, dry, airy place out of direct sun for about 4–6 weeks or longer as needed. In humid weather, choose a drier room with airflow.',
          'Before gifting or use, review the batch record and appearance. If a batch has leaked, separated, or has uncertain weights, keep it away from skin, children, and pets and seek experienced help. Time alone does not correct excess lye, and pH strips alone cannot certify a batch is free from excess alkali.',
        ],
      },
      {
        heading: 'A few signs to watch for',
        paragraphs: [
          'The pattern and set time can change with room temperature, humidity, supplier ingredients, and how much the batter was blended. Use the complete batch record when deciding what to adjust next time.',
        ],
        table: {
          caption: 'Troubleshooting this sage swirl',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['Batter thickens before pouring', 'Check for over-blending, cool hard fats, or an accelerating fragrance. The reference recipe is unscented.'],
            ['Bars look mostly green', 'Use the three-quarter ivory / one-quarter sage split and only one spatula sweep.'],
            ['Loaf is still soft after 48 hours', 'Wait before unmolding. If it remains unusually soft, review the calculation, temperatures, and humidity.'],
            ['Pale powdery surface', 'It may be soda ash; distinguish it from crystals, leakage, or batch separation before deciding what to do.'],
            ['Dark center with lighter edges', 'Partial gel can change appearance, but color alone does not establish a lye problem. Review the full batch record.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'regular olive oil for cold process soap making', note: 'Reserve 5 g from the measured total for the mica dispersion.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil for cold process soap making', note: 'Use 76° coconut oil, not fractionated coconut oil.' },
      { id: 'shea-butter', name: 'Shea butter · 125 g', searchTerm: 'shea butter for cold process soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 68.83 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'The planning amount assumes 100% purity; confirm the supplier specification and recalculate.' },
      { id: 'distilled-water', name: 'Distilled water · 160.44 g', searchTerm: 'distilled water for cold process soap making', note: 'Uses SoapSpice’s 22% complete-batch estimate, not a 33% lye concentration.' },
      { id: 'sage-green-mica', name: 'Sage-green mica · 0.5 g', searchTerm: 'sage green mica cold process soap colorant', note: 'Optional colorant; check supplier suitability and rinse-off usage limits.' },
      { id: 'optional-fragrance', name: 'Optional fragrance · not included in the unscented batch', searchTerm: 'fragrance oil suitable for cold process soap', note: 'Use only after checking the exact product’s cold-process behavior, supplier rate, and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale · 0.1 g readability', searchTerm: '0.1 g digital scale for soap making' },
      { id: 'lye-pitcher', name: 'Lye-safe heat-resistant pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'batter-pitchers', name: 'Two batter-pouring pitchers', searchTerm: 'soap batter pouring pitchers' },
      { id: 'silicone-spatula', name: 'Silicone spatulas', searchTerm: 'silicone spatula soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · at least 800 mL', searchTerm: 'supported silicone soap loaf mold 800 ml' },
      { id: 'soap-cutter', name: 'Soap cutter or straight non-serrated blade', searchTerm: 'soap loaf cutter soap making' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
      { id: 'splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide' },
      { id: 'chemical-gloves', name: 'Alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide' },
    ],
  },
  {
    slug: 'january-sky-blue-lavender-ombre-soap-recipe',
    title: 'January Sky Blue & Lavender Ombre Cold Process Soap',
    seoTitle: 'Blue & Lavender Ombre Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make a four-layer blue and lavender cold-process soap with a 500 g oil formula, mica-dispersion guide, safe lye steps, and gentle layering instructions.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Build a winter-sky gradient from deep blue through pale lavender-blue to creamy ivory. This illustrated 500 g cold-process recipe explains batter control, gentle layering, and a four-color pour.',
    publishedAt: '2026-12-04',
    author: 'SoapSpice',
    image: januarySkyImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars, depending on mold size and cut thickness',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks or longer as needed',
      scent: 'Unscented · 0 g fragrance; optional scent requires supplier checks',
      validationNote: 'The supplied PDF lists 68.6 g NaOH and 139.3 g water at 33% lye concentration. The amounts below instead use SoapSpice’s current catalog SAP references at 5% superfat and its separate 22%-of-complete-batch water estimate. These methods are not interchangeable. Confirm oil identity, supplier SAP values, and NaOH purity, then recalculate before making; these are planning figures, not a certified formula or physical batch test.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%' },
        { name: 'Shea butter', amount: '125 g', oilShare: '25%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '68.83 g', note: 'Current catalog-based estimate at 5% superfat; assumes 100% NaOH purity.' },
        { name: 'Distilled water', amount: '160.44 g', note: 'SoapSpice 22% complete-batch estimate; not the PDF’s 33% lye-concentration amount.' },
        { name: 'Blue mica', amount: '0.8 g total', note: 'Split between the darkest and medium-blue portions; use a colorant approved for cold-process rinse-off soap.' },
        { name: 'Violet mica', amount: '0.2 g total', note: 'Use a colorant approved for cold-process rinse-off soap.' },
        { name: 'Fragrance', amount: '0 g in the unscented version', note: 'Optional fragrance is not included; check the exact product’s cold-process behavior and supplier/IFRA Category 9 limits.' },
      ],
      notes: [
        'Reserve 12 g from the measured 225 g olive oil for three color dispersions; use 4 g in each slurry and return all of it to the batter.',
        'The source PDF describes 0.5 g blue mica for the darkest portion, 0.3 g blue for the next, and 0.2 g violet for the pale lavender-blue portion. Mica strength varies, so these are recipe starting amounts.',
        'The PDF mentions a 10 g fresh-linen fragrance target only when the exact fragrance is suitable and allowed by supplier guidance. This is not a universal safe rate; follow that fragrance’s stated calculation basis and omit scent if uncertain.',
        'Do not combine the PDF’s 33% lye-concentration water amount with SoapSpice’s 22%-of-complete-batch estimate. Use one verified calculation method consistently.',
      ],
    },
    body: [
      {
        heading: 'A winter-sky gradient in four layers',
        paragraphs: [
          'January Sky moves from a deep denim-blue base through a softer blue and pale lavender-blue to an ivory top. Four calm, horizontal layers give each cut bar a clear gradient without requiring a complicated swirl.',
          'The supplied images show the intended palette and process. Real color can shift with the exact mica, batter, gel, cure, lighting, and camera; keep the waiting portions fluid and build each layer only when the one below can support it.',
        ],
      },
      {
        heading: 'Check the formula and water method',
        paragraphs: [
          'The PDF’s reference formula uses 68.6 g sodium hydroxide and 139.3 g distilled water at a 33% lye concentration. The recipe table instead follows SoapSpice’s current catalog SAP references for the same 500 g oil blend at 5% superfat, with the site’s separate 22%-of-complete-batch liquid estimate. The two water methods are different and must not be combined.',
          'Before weighing, confirm that each oil matches the listed type, check the supplier SAP information, verify sodium hydroxide purity, and recalculate the complete batch. If any oil, weight, or setting changes, use the new NaOH and liquid amounts together.',
        ],
        bullets: [
          'Oil blend: 225 g olive oil, 125 g 76° coconut oil, 125 g shea butter, and 25 g castor oil.',
          'The NaOH estimate assumes 100% sodium hydroxide purity; confirm your actual product specification.',
          'Weigh every ingredient by mass. Do not substitute cups, teaspoons, or volume measures.',
        ],
      },
      {
        heading: 'Prepare the mold, workspace, and safety gear',
        paragraphs: [
          'Use a straight-sided silicone loaf mold in a rigid cradle, with at least 800 mL of usable capacity and some headroom. An internal size near 18 × 7 × 7 cm is a reference. Level the supported mold before pouring; line a bare wooden mold appropriately.',
          'Set out a 0.1 g digital scale, thermometer, lye-resistant heat-rated polypropylene or stainless-steel containers, stainless mixing pot, immersion blender, four small pouring pitchers, broad silicone spatula, soap cutter, and nonreactive curing surface. Keep soap tools separate from food tools. Do not use aluminum.',
          'Wear splash goggles, alkali-resistant gloves, long sleeves, long trousers, and closed shoes. Work with ventilation, protect the surface, and keep children and pets away from the lye and fresh batter.',
        ],
        images: [januarySkyImages.prepare],
        steps: [
          'Weigh all four oils separately. The main pot receives 213 g olive oil, 125 g coconut oil, 125 g shea butter, and 25 g castor oil.',
          'Set aside 12 g from the measured olive oil for the three mica slurries. This is part of the 225 g total, not extra oil.',
          'Prepare the mold, color pitchers, protective gear, and all other materials before mixing the lye solution.',
        ],
      },
      {
        heading: 'Mix the lye solution and melt the hard oils',
        paragraphs: [
          'Weigh the calculator-confirmed distilled water into a stable, compatible container and the sodium hydroxide separately into a dry one. Slowly add the NaOH to the water while stirring gently—never pour water onto dry NaOH. Keep your face away from the container and avoid inhaling vapors.',
          'The lye solution heats sharply. Let it cool safely in a ventilated area; do not seal a hot solution in an airtight container. Fully melt the coconut oil and shea butter, then remove the pot from heat and stir in the 213 g olive oil and castor oil. Keep every hard fat fully liquid to avoid false trace.',
        ],
        images: [januarySkyImages.lye],
        steps: [
          'Stir the lye solution until the sodium hydroxide is dissolved, then allow it to cool safely.',
          'Aim for the oils and lye solution to be around 38–43°C (100–109°F) before combining; they need not match exactly.',
          'If NaOH contacts skin, immediately rinse with plenty of running water and follow its safety data sheet. Do not neutralize skin with vinegar. For eye exposure, irrigate immediately and seek urgent medical care.',
        ],
      },
      {
        heading: 'Emulsify, divide, and prepare the four tones',
        paragraphs: [
          'Make three smooth dispersions before combining the oils and lye: 0.5 g blue mica in 4 g reserved olive oil for the darkest layer; 0.3 g blue mica in another 4 g for the middle layer; and 0.2 g violet mica in the final 4 g for the pale lavender-blue layer. Leave the fourth portion uncolored for ivory.',
          'Slowly add the cooled lye solution to the oils. Keep the immersion blender bell submerged, pulse briefly, and alternate with hand stirring. Stop at a stable thin emulsion with no oil streaks or separation. If using a suitable fragrance, hand-stir it into the main batter before splitting.',
        ],
        images: [januarySkyImages.colors],
        steps: [
          'Divide the batter into four nearly equal portions by weight, then stir one prepared slurry into each of the first three portions. Keep the fourth ivory.',
          'Check the palette: darkest blue, medium blue, pale lavender-blue, then ivory. If a portion starts to thicken, stir gently by hand and simplify the finish rather than forcing it back to thin trace.',
          'Record any color transfer between portions. Mica strength differs by product, so small weighed adjustments may change the final shade.',
        ],
      },
      {
        heading: 'Pour the darkest blue base',
        paragraphs: [
          'Only the darkest blue portion goes into the mold first. Keep the other three portions in their own pitchers and stir them gently by hand from time to time so they remain pourable.',
        ],
        images: [januarySkyImages.darkBase],
        steps: [
          'If needed, use one very brief blender pulse on the darkest portion until it reaches light-to-medium trace: a drizzle leaves a soft trail briefly before leveling.',
          'Pour the full dark-blue portion into the level, supported mold. Spread gently to the corners and tap lightly to release large air pockets.',
          'Wait until the layer can support the next one. There is no universal wait time; use a tiny dab from a spatula close to the surface. It should rest near the top instead of sinking through.',
        ],
      },
      {
        heading: 'Build the blue-to-ivory gradient',
        paragraphs: [
          'Pour each successive layer low and gently so it fans out instead of striking one spot. Rest a broad silicone spatula just above the previous layer and let the stream hit the spatula’s back first.',
        ],
        images: [januarySkyImages.gradient],
        steps: [
          'Pour the medium blue layer slowly across the loaf. Move along the mold and avoid digging into the dark base.',
          'Use the same small-dab support check, then pour the pale lavender-blue portion over the spatula. Check again before adding the ivory top.',
          'Smooth the ivory lightly. Do not swirl, poke through the colors, or bang the mold hard. If a dab sinks, pause; if batter becomes too thick, spoon it gently rather than dropping heavy lumps.',
        ],
        bullets: [
          'The lower layer should be supportive but still fresh; do not wait for a fully hardened crust.',
          'Keep waiting portions fluid and avoid repeatedly stick-blending them.',
        ],
      },
      {
        heading: 'Set, unmold, and cut across the colors',
        paragraphs: [
          'Leave the mold level and secure, loosely covered without touching the surface. For this reference batch, do not use an oven or heating pad. Avoid heavy insulation in warm rooms and watch for overheating, swelling, or cracks.',
        ],
        images: [januarySkyImages.cut],
        steps: [
          'Begin checking firmness after 24–48 hours. Wait longer if the loaf is soft or sticky; wearing gloves, support the loaf and peel the silicone away.',
          'Mark slices around 2–2.5 cm thick and cut with a smooth non-serrated blade or soap cutter. Press straight down and wipe between cuts. If the loaf smears, wait longer.',
          'Separate the bars on a clean, nonreactive curing surface. An 18 cm loaf may yield about 7–8 bars depending on slice thickness and trimming.',
        ],
      },
      {
        heading: 'Cure and assess the January Sky bars',
        paragraphs: [
          'Cure with space between bars for approximately 4–6 weeks or longer as needed, in a dry, airy room away from direct sun. Rotate them periodically if the support limits airflow. In humid conditions, choose a drier room with good circulation. Do not seal uncured bars in gift packaging.',
          'Before use or gifting, review the complete batch record, including oil identities, NaOH purity, calculator settings, fragrance, mica amounts, temperatures, layer timing, unmold date, and cure observations. Do not use a batch with leaking liquid, oily pockets, caustic crystals, or unexplained separation. Curing time alone does not correct excess lye, and pH strips alone cannot certify the absence of excess alkali.',
        ],
        table: {
          caption: 'Layering checks for a cleaner gradient',
          headers: ['What you notice', 'What to review next time'],
          rows: [
            ['Colors punch through', 'The lower layer may have been too fluid or the pour too forceful. Use the small-dab check and pour over a spatula.'],
            ['Waiting batter thickens', 'Review over-blending and any accelerating fragrance. Start at thin stable emulsion and thicken only the portion being poured.'],
            ['Layer depths vary', 'Check the portion weights, mold level, and spreading.'],
            ['Layers peel apart', 'The wait may have been too long or the surface hardened. Build on supportive, still-fresh batter.'],
            ['Center color differs', 'Partial gel can affect appearance; review the full batch record before attributing it to a lye issue.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'regular olive oil for cold process soap making', note: 'Reserve 12 g from this total for the three color dispersions.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil for cold process soap making', note: 'Use 76° coconut oil, not fractionated coconut oil.' },
      { id: 'shea-butter', name: 'Shea butter · 125 g', searchTerm: 'shea butter for cold process soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 68.83 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Planning amount assumes 100% purity; confirm the supplier specification and recalculate.' },
      { id: 'distilled-water', name: 'Distilled water · 160.44 g', searchTerm: 'distilled water for cold process soap making', note: 'Uses SoapSpice’s 22% complete-batch estimate, not a 33% lye concentration.' },
      { id: 'blue-mica', name: 'Blue mica · 0.8 g total', searchTerm: 'blue mica cold process soap colorant', note: 'Split between the dark and medium-blue layers.' },
      { id: 'violet-mica', name: 'Violet mica · 0.2 g total', searchTerm: 'violet mica cold process soap colorant', note: 'Use only a colorant approved for cold-process rinse-off soap.' },
      { id: 'optional-fragrance', name: 'Optional fresh-linen fragrance · not included', searchTerm: 'fresh linen fragrance oil for cold process soap', note: 'Use only after checking the exact product’s cold-process behavior and supplier/IFRA Category 9 limit.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale · 0.1 g readability', searchTerm: '0.1 g digital scale for soap making' },
      { id: 'lye-pitcher', name: 'Lye-safe heat-resistant pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'color-pitchers', name: 'Four small color-pouring pitchers', searchTerm: 'small soap batter pouring pitchers set of four' },
      { id: 'silicone-spatula', name: 'Broad silicone spatula', searchTerm: 'broad silicone spatula soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · about 800 mL or larger', searchTerm: 'supported silicone soap loaf mold 800 ml' },
      { id: 'soap-cutter', name: 'Soap cutter or straight non-serrated blade', searchTerm: 'soap loaf cutter soap making' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
      { id: 'splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide' },
      { id: 'chemical-gloves', name: 'Alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide' },
    ],
  },
  {
    slug: 'midnight-reset-charcoal-lavender-soap-recipe',
    title: 'Midnight Reset Charcoal & Lavender Swirl Soap',
    seoTitle: 'Charcoal & Lavender Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make charcoal and lavender cold-process soap with a 500 g oil formula, safe lye steps, a controlled hanger-tool swirl, and clear curing guidance.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Create dramatic charcoal ribbons with a soft lavender accent in an ivory cold-process soap loaf. This illustrated intermediate project covers color preparation, broad pours, one controlled hanger swirl, and the first cut.',
    publishedAt: '2026-12-05',
    author: 'SoapSpice',
    image: midnightResetImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars, depending on loaf length and cut thickness',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks or longer as needed',
      scent: 'Unscented · 0 g fragrance; scent is optional',
      validationNote: 'The supplied recipe lists 68.6 g NaOH and 139.3 g distilled water at 33% lye concentration, based on its stated SAP references and 5% superfat. These are source-recipe planning amounts, not a SoapSpice calculator export or a physically tested batch. Confirm the exact oil variants, supplier SAP values, and NaOH purity, then verify the full formula before making. If you change the NaOH amount, recalculate the water for the concentration you choose; do not mix water methods.',
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%', note: 'Reserve 10 g from this total: 8 g for charcoal and 2 g for mica.' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%', note: 'Use regular 76° coconut oil, not fractionated coconut oil.' },
        { name: 'Shea butter', amount: '125 g', oilShare: '25%' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%' },
        { name: 'Sodium hydroxide (NaOH)', amount: '68.6 g', note: 'Source-recipe amount assumes 100% NaOH purity and 5% superfat; verify against your exact oils and calculator settings.' },
        { name: 'Distilled water', amount: '139.3 g', note: 'Source-recipe amount for 33% lye concentration with 68.6 g NaOH.' },
        { name: 'Activated charcoal · cosmetic grade', amount: '1.0 g', note: 'Disperse in 8 g reserved olive oil. Avoid creating airborne powder and follow the supplier handling guidance.' },
        { name: 'Lavender mica', amount: '0.3 g', note: 'Disperse in the remaining 2 g reserved olive oil; use a colorant rated for cold-process rinse-off soap.' },
        { name: 'Lavender fragrance (optional)', amount: '0 g in the unscented recipe', note: 'The PDF mentions 10 g only as a possible target if the exact product’s supplier instructions and IFRA Category 9 limit allow it. Omit if uncertain.' },
      ],
      notes: [
        'The 10 g dispersion oil is reserved from the 225 g olive oil above; it is not additional oil. Use 8 g for the charcoal slurry and 2 g for the mica slurry.',
        'The supplied PDF reports about 709 g fresh unscented batter, 60–90 minutes of active work, a 65% ivory / 25% charcoal / 10% lavender split, and a 4–6 week cure or longer as needed.',
        'The illustrations are instructional visual references, not photographs of a physically tested batch. Charcoal may look gray at this amount, and every cut face will differ.',
        'Charcoal is used only as a colorant here. No detoxifying, therapeutic, or skin-treatment claims are made.',
        'The fragrance is optional and excluded from the unscented batch. A 10 g amount is not automatically an approved or safe rate; check the exact product’s cold-process behavior, supplier directions, calculation basis, and IFRA Category 9 documentation.',
      ],
    },
    body: [
      {
        heading: 'A dark ribbon with a quiet lavender accent',
        paragraphs: [
          'Midnight Reset pairs a creamy ivory background with charcoal ribbons and a small lavender accent. The pattern comes from broad bands and one deliberate hanger-tool movement, not repeated stirring.',
          'This is an intermediate cold-process project for makers already comfortable with sodium hydroxide and trace. The illustrations show a design direction; actual colors and cut patterns vary with materials, batter consistency, tool path, curing, and lighting.',
        ],
      },
      {
        heading: 'Check the oil formula and lye calculation',
        paragraphs: [
          'The 500 g oil blend is 225 g olive oil, 125 g 76° coconut oil, 125 g shea butter, and 25 g castor oil. The supplied PDF calculates 68.6 g NaOH at 5% superfat using its stated reference SAP values, then pairs it with 139.3 g water for 33% lye concentration.',
          'SoapSpice’s calculator may show a different NaOH amount if its selected oil entries or SAP references differ. Enter the exact oil identities and weights, check the NaOH purity and superfat, and recalculate the complete batch before weighing. If you use a different NaOH amount, calculate the water from that amount and the chosen concentration; do not reuse the PDF water weight automatically.',
        ],
        bullets: [
          'Weigh every ingredient by mass; do not substitute cups or volume measures.',
          'The listed NaOH amount assumes 100% purity. Check the product specification and recalculate for the actual purity if needed.',
          'Do not use the optional fragrance unless the exact product is suitable for cold-process soap and its supplier/IFRA Category 9 guidance supports the planned amount.',
        ],
      },
      {
        heading: 'Set up the mold, hanger, and safety gear',
        paragraphs: [
          'Use a straight-sided silicone loaf mold in a rigid cradle with at least 800 mL usable capacity and headroom. An inside size near 18 × 7 × 7 cm is a reference, not a required mold. Dry-fit a purpose-made, smooth, lye-safe hanger tool before mixing; its lower bar should run along the mold length without scraping the ends or walls.',
          'Wear splash goggles, alkali-resistant gloves, long sleeves covering the wrists, long trousers, closed shoes, and an apron. Work with ventilation, keep children and pets away, and use soap-dedicated tools. Avoid aluminum and protect the work surface.',
        ],
        steps: [
          'Set out a reliable 0.1 g scale, thermometer, stainless-steel mixing pot, compatible heat-rated lye vessel, three pouring pitchers, small dispersion cups, spatulas, mold, fitted hanger, and cutter.',
          'Check the hanger fit while the mold is empty. Do not use rusty, sharp, galvanized, or unknown-coated household wire.',
          'Reserve 10 g from the measured olive oil before dividing the main oils: 8 g for the charcoal and 2 g for the mica.',
        ],
      },
      {
        heading: 'Prepare both color dispersions',
        paragraphs: [
          'Wet the colorants before they enter soap batter. Work gently and keep dry charcoal close to the cup so powder does not become airborne.',
        ],
        images: [midnightResetImages.colors],
        steps: [
          'Put 8 g of reserved olive oil in a small cup. Add 1.0 g cosmetic-grade activated charcoal and stir slowly until no dry clumps remain.',
          'In a second cup, mix 0.3 g lavender mica with the remaining 2 g reserved olive oil. Press out visible specks with a spatula.',
          'Set each smooth dispersion beside its future pitcher. Scrape both cups completely later so all 10 g of reserved recipe oil returns to the batch.',
        ],
        bullets: [
          'At this amount, charcoal may create a gray rather than jet-black tone and can darken lather or transfer color; test the result before changing the dose.',
          'A lavender sprig in the finished-product styling is a prop, not a soap ingredient.',
        ],
      },
      {
        heading: 'Mix the lye solution and melt the oils',
        paragraphs: [
          'Use the confirmed formula amounts. Slowly sprinkle the weighed sodium hydroxide into the weighed distilled water while stirring gently—never pour water onto dry NaOH. The solution heats sharply; keep your face back, avoid breathing vapors, and let it cool safely without sealing it airtight while hot.',
          'Fully melt the coconut oil and shea butter, then remove them from the heat. Stir in the remaining 215 g olive oil and all 25 g castor oil. Aim to combine the oils and lye solution around 38–43°C (100–109°F), keeping hard fats fully liquid so they do not create false trace.',
        ],
        images: [midnightResetImages.lye],
        steps: [
          'Weigh the formula-confirmed water in a stable, heat-rated lye-resistant polypropylene or stainless-steel vessel. Weigh NaOH separately in a dry compatible container.',
          'Slowly add the NaOH to the water while stirring. Continue until dissolved, then set the solution in a ventilated, restricted-access place to cool.',
          'For skin contact, rinse immediately with plenty of running water and follow the NaOH safety data sheet; do not neutralize skin with vinegar. For eye exposure, irrigate immediately and seek urgent medical assistance.',
        ],
      },
      {
        heading: 'Blend only to a stable thin emulsion',
        paragraphs: [
          'The goal is fluid, uniform batter with no oil streaks—not pudding. A thin stream should level quickly, while remaining fully emulsified.',
        ],
        images: [midnightResetImages.emulsify],
        steps: [
          'With the immersion blender switched off, pour the cooled lye solution into the oils. Tilt the blender to release trapped air, then keep its bell below the surface.',
          'Alternate short blender pulses with hand stirring. Stop when the batter is homogeneous and shows no oily streaks or separation.',
          'If using a suitable fragrance, hand-stir it into the full batch now and work promptly. Omit it for the unscented version.',
        ],
        bullets: [
          'If a brief pause brings separation, stir and pulse a little more.',
          'Cool shea butter can thicken a batch quickly. Fully melt hard fats, avoid excess blending, and choose a documented slow-moving fragrance—or keep the batch unscented.',
        ],
      },
      {
        heading: 'Divide the batter into ivory, charcoal, and lavender',
        paragraphs: [
          'Keep ivory as the dominant background, charcoal as the secondary color, and lavender as a small accent. Divide the emulsified batter by weight before adding the color dispersions: approximately 65% ivory, 25% charcoal, and 10% lavender.',
        ],
        images: [midnightResetImages.divide],
        steps: [
          'Leave the largest portion naturally ivory. Scrape the charcoal slurry into the medium portion and the mica slurry into the smallest portion.',
          'Hand-stir each colored portion until the shade is even, scraping the cups so all reserved olive oil returns to the recipe.',
          'Check for a fluid light trace that pours easily but can briefly hold a broad band. Gently hand-stir waiting portions; avoid repeatedly stick-blending them.',
        ],
        bullets: [
          'The colored portions will be slightly heavier after their dispersion oil is returned, so treat the 65/25/10 split as approximate.',
          'Mica strength, oil color, charcoal grade, and gel affect the final shades.',
        ],
      },
      {
        heading: 'Pour broad bands while the batter is fluid',
        paragraphs: [
          'Build the loaf from repeated broad ivory bands with narrower charcoal and lavender accents. Unlike a crisp layered soap, this design needs all colors workable when the hanger passes through them.',
        ],
        images: [midnightResetImages.pour],
        steps: [
          'Pour a shallow ivory foundation along the mold, then a narrower charcoal band and a much smaller lavender ribbon.',
          'Repeat the ivory, charcoal, and lavender pours in two or three loose rounds until most batter is used. Keep the pitchers close to the mold for control.',
          'Do not pause for a hard crust between bands. If the batter thickens, spoon it gently in loose bands; if the hanger would tear the mixture, simplify the design rather than forcing the tool through.',
        ],
      },
      {
        heading: 'Make one controlled hanger-tool movement',
        paragraphs: [
          'The hanger’s lower bar runs along the loaf length. Its movement travels across the loaf’s width: down near one long side, across low through the batter, then up near the opposite long side. This makes one broad U-shaped sweep.',
        ],
        images: [midnightResetImages.hanger],
        steps: [
          'Hold both upright ends. Lower the bar close to one long side, nearly to the bottom without scraping the mold.',
          'Move slowly across the lower batter toward the opposite long side, then raise the tool toward the surface and lift it out carefully.',
          'For a first trial, stop after one sweep. An optional second gentle pass changes the pattern, but repeated passes may blend charcoal, lavender, and ivory into gray.',
          'Add any reserved top batter and smooth lightly. Do not stir deeply into the loaf again.',
        ],
        table: {
          caption: 'Hanger-tool orientation and movement',
          headers: ['Tool setup', 'Movement', 'What to expect'],
          rows: [
            ['Lower bar runs along the loaf length.', 'Down at one long side; across near the bottom; up at the other side.', 'Broad curved ribbons appear when the loaf is cut across its length.'],
          ],
        },
      },
      {
        heading: 'Unmold, cut, cure, and assess the bars',
        paragraphs: [
          'Set the mold level in a secure place and cover loosely without touching the batter. Do not use an oven or heating pad for this reference batch. Avoid heavy insulation in warm rooms and watch for overheating, swelling, or cracks.',
        ],
        images: [midnightResetImages.cut],
        steps: [
          'Begin checking after 24–48 hours. Wait longer if the loaf is soft or sticky. Wear gloves, support the loaf, and peel the silicone away only when it releases cleanly.',
          'Mark slices about 2–2.5 cm thick and cut straight down with a smooth non-serrated blade or soap cutter. Wipe between cuts; if the loaf smears, wait longer.',
          'Arrange bars with gaps on a clean, nonreactive curing surface. Cure with airflow for about 4–6 weeks or longer as needed, in a dry place out of direct sun. Do not seal uncured bars in gift packaging.',
          'Do not use a batch with unexplained leaking liquid, oily pockets, caustic crystals, or separation. Curing time alone does not correct excess lye; pH strips alone cannot certify the absence of excess alkali.',
        ],
      },
      {
        heading: 'Troubleshooting and batch notes',
        paragraphs: [
          'Cut faces and cure times vary with the formula, mold, temperature, humidity, trace, tool movement, and colorants. Record the oil identities, weights, NaOH purity, calculator settings, scent product and amount, colorant lots, temperatures, hanger direction, unmold date, and cure observations. Change one variable at a time.',
        ],
        table: {
          caption: 'Keep the charcoal and lavender ribbons distinct',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['The loaf is mostly gray.', 'There may have been too many hanger movements or the bands were too fluid. Keep ivory dominant and try one pass.'],
            ['Lavender disappears.', 'The shade may be too pale, buried by charcoal, or overworked. Use a cold-process-stable mica and restrained movement.'],
            ['Batter thickens quickly.', 'Review blending, cool hard fats, and any accelerating scent. Fully melt oils and use short pulses.'],
            ['Charcoal has specks.', 'The powder may not have been completely wetted. Smooth the slurry before it enters batter.'],
            ['The loaf remains soft.', 'Wait before unmolding. If softness is unusual, review the formula, scale readings, and process conditions.'],
            ['A light surface film appears.', 'It may be soda ash, but distinguish it from crystals, leaking liquid, or separation before assuming it is cosmetic.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'regular olive oil for cold process soap making', note: 'Reserve 10 g from this total for the charcoal and mica dispersions.' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil for cold process soap making', note: 'Use regular 76° coconut oil, not fractionated coconut oil.' },
      { id: 'shea-butter', name: 'Shea butter · 125 g', searchTerm: 'shea butter for cold process soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 68.6 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Verify purity and recalculate for your exact oil SAP values and superfat.' },
      { id: 'distilled-water', name: 'Distilled water · 139.3 g', searchTerm: 'distilled water for cold process soap making', note: 'Amount paired with the PDF’s 68.6 g NaOH at 33% lye concentration.' },
      { id: 'activated-charcoal', name: 'Cosmetic-grade activated charcoal · 1.0 g', searchTerm: 'cosmetic grade activated charcoal powder for cold process soap making' },
      { id: 'lavender-mica', name: 'Lavender mica · 0.3 g', searchTerm: 'lavender mica cold process soap colorant' },
      { id: 'optional-lavender-fragrance', name: 'Optional lavender fragrance · 0 g in the unscented version', searchTerm: 'slow moving non discoloring lavender fragrance oil for cold process soap', note: 'The PDF mentions a 10 g possible target only if the exact product’s supplier and IFRA Category 9 guidance allow it.' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale · 0.1 g readability', searchTerm: '0.1 g digital scale for soap making' },
      { id: 'lye-pitcher', name: 'Heat-rated lye-safe pitcher', searchTerm: 'heat rated polypropylene lye pitcher soap making' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'batter-pitchers', name: 'Three batter-pouring pitchers', searchTerm: 'soap batter pouring pitchers set' },
      { id: 'dispersion-cups', name: 'Two small dispersion cups', searchTerm: 'small cups for soap colorant dispersion' },
      { id: 'silicone-spatula', name: 'Silicone spatulas', searchTerm: 'silicone spatula soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · at least 800 mL', searchTerm: 'supported silicone soap loaf mold 800 ml' },
      { id: 'soap-cutter', name: 'Smooth soap cutter or non-serrated blade', searchTerm: 'soap loaf cutter soap making' },
      { id: 'hanger-tool', name: 'Purpose-made smooth lye-safe hanger tool', searchTerm: 'soap making hanger swirl tool lye safe' },
      { id: 'curing-rack', name: 'Nonreactive curing surface with airflow', searchTerm: 'nonreactive soap curing rack' },
      { id: 'splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide' },
      { id: 'chemical-gloves', name: 'Alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, closed shoes, and apron', searchTerm: 'soap making protective apron long sleeve clothing' },
    ],
  },
  {
    slug: 'soapmaking-essentials-calculator-safety-curing',
    title: 'Soapmaking Essentials: Calculator, Scale, Safety & Curing',
    seoTitle: 'Soapmaking Essentials: Calculator & Safety | SoapSpice',
    seoDescription: 'Learn how soap calculators, accurate scales, protective gear, lye-safe tools, curing, and batch records work together in cold-process soapmaking.',
    kind: 'article',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'A practical guide to the safeguards behind a more controlled cold-process batch: formula checks, accurate weighing, protective equipment, compatible tools, patient curing, and clear records.',
    publishedAt: '2026-12-06',
    author: 'SoapSpice',
    image: soapmakingEssentialsImages.cover,
    body: [
      {
        heading: 'The foundations behind a dependable batch',
        paragraphs: [
          'Colorful swirls may catch the eye, but a dependable bar begins before the first pour. Cold-process soapmaking combines recipe calculation, a chemical reaction, careful weighing, and controlled handling. A photograph cannot show whether those foundations were correct.',
          'This SoapSpice guide explains what the main safeguards do, what they cannot do, and how they fit together. It is an educational guide—not a complete soap recipe, a substitute for a product safety data sheet, or a certification that any formula or batch is safe.',
        ],
        table: {
          caption: 'What each safeguard controls—and what it cannot guarantee',
          headers: ['Essential', 'What it helps control', 'What it cannot do'],
          rows: [
            ['Soap calculator', 'Estimated alkali and liquid from the selected oils and settings.', 'Catch a wrong oil selection, prove weighing was correct, or certify a batch.'],
            ['Digital scale', 'The actual ingredient mass added to the batch.', 'Choose a suitable formula or repair a calculation error.'],
            ['Gloves and goggles', 'Reduce skin and eye exposure during handling.', 'Make splashes, incompatible containers, or unsafe practices acceptable.'],
            ['Suitable tools', 'Contain hot alkaline liquid and support controlled mixing.', 'Prevent every spill or replace suitable protective equipment.'],
            ['Temperature and observation', 'Track melting, batter consistency, and working conditions.', 'Prove saponification is complete or soap is safe.'],
            ['Curing and airflow', 'Support water loss and development of bar performance.', 'Fix excess alkali, missing ingredients, or a separated batch.'],
            ['Batch record', 'Preserve intended amounts, actual weights, and observations.', 'Replace accurate measuring or a proper finished-batch assessment.'],
          ],
        },
        bullets: [
          'Work in order: verify the formula, prepare the workspace, put on protective gear, weigh and check, mix carefully, allow the loaf to set, cut when appropriate, cure, then assess.',
          'An accurately calculated recipe can still be made incorrectly if the scale is in the wrong unit. Good weighing cannot rescue a formula that identifies the wrong oil.',
          'Goggles reduce exposure if a splash occurs; preventing splashes and following the product safety data sheet still matter.',
        ],
      },
      {
        heading: 'Check the chemistry in the soap calculator',
        paragraphs: [
          'Different fats require different alkali amounts. A calculator uses saponification values—often called SAP values—to estimate the sodium hydroxide (NaOH) requirement. Replacing coconut oil with olive oil changes the formula even when the weight stays the same.',
          'For a typical solid bar, select NaOH rather than potassium hydroxide (KOH), which is used for many liquid-soap formulas. Choose the exact oil types and weights, units, superfat or lye discount, and water method. Check the calculator’s purity assumption against the actual alkali product.',
          'A 5% lye discount does not mean a finished bar is laboratory-confirmed to contain exactly 5% free oil. SAP references and ingredient composition vary, and the setting does not excuse weighing errors. Recalculate whenever an oil identity, weight, batch size, alkali type, purity assumption, superfat, or water setting changes.',
        ],
        images: [soapmakingEssentialsImages.calculator],
        table: {
          caption: 'Calculator settings that are easy to confuse',
          headers: ['Setting', 'Meaning', 'Practical check'],
          rows: [
            ['Oil weight', 'Mass of fats before alkali, water, and additives.', '500 g of oils does not mean 500 g of finished soap.'],
            ['Lye concentration', 'NaOH divided by NaOH plus water, expressed as a percentage.', 'Higher concentration means less water for the same NaOH amount.'],
            ['Water as a percentage of oils', 'Water mass relative to oil mass.', 'This uses a different denominator than lye concentration.'],
            ['Water-to-lye ratio', 'Water mass divided by alkali mass.', 'A 2:1 ratio means twice as much water as alkali, not oil.'],
            ['Purity', 'Assumed active alkali fraction in the product.', 'Check supplier specifications; do not adjust the amount twice.'],
            ['Fragrance allowance', 'Product-specific use guidance and formulation.', 'A lye calculator alone does not establish fragrance safety.'],
          ],
        },
        bullets: [
          'Math illustration only—not a recipe: if an independently verified formula required 70 g NaOH at 33% lye concentration, water would be 70 × (1 − 0.33) ÷ 0.33 = about 142.1 g.',
          'For comparison, 33% water as a percentage of 500 g oils is 165 g. The same percentage describes two different settings.',
          'If calculators disagree, compare oil entries, SAP tables, alkali-purity assumptions, water methods, and rounding. Do not average outputs or automatically choose the larger number.',
          'For fragranced rinse-off soap, check the exact product’s supplier directions and relevant IFRA Category 9 documentation. A percentage of finished product is not automatically a percentage of oils.',
        ],
      },
      {
        heading: 'Weigh by mass and check every amount',
        paragraphs: [
          'Soapmaking formulas use mass, not cups or fluid ounces. Liquids have different densities, and spoonfuls of pellets vary. A scale connects the written formula to the amounts that actually enter the pot.',
          'Set a dry scale on a level, solid worktop, choose the intended unit, check the battery, and confirm the scale can support the vessel plus ingredient load. Follow the manufacturer’s instructions for checking its performance; a bowl of water is not a calibration standard.',
        ],
        images: [soapmakingEssentialsImages.scale],
        steps: [
          'Read the ingredient name and unit on the formula, then confirm the identity on the actual container.',
          'Place the correct empty vessel on the scale and press tare. Wait for the display to settle at zero.',
          'Add the ingredient slowly, wait for a stable reading, and record the actual weight.',
          'Compare the written amount with the formula before combining ingredients. Weigh separately where practical so a mistake is easier to catch.',
        ],
        bullets: [
          'Display resolution is not the same as accuracy. A scale that shows 0.1 g is not automatically accurate to 0.1 g; choose equipment suited to the smallest important amount.',
          'Watch for wrong units, auto-shutoff, overload, an unstable table, a vessel touching a wall, or a cord pulling on the platform. Keep the scale clean and dry.',
          'If excess oil remains in a separate clean cup, correct it before mixing. If the wrong amount has entered a mixed oil blend, pause and recalculate from reliable actual weights before adding alkali.',
          'Never guess how much to remove from a mixed lye solution. If you are unsure what entered the batch, stop, keep others away, and seek experienced help rather than adding ingredients by appearance.',
        ],
      },
      {
        heading: 'Protect eyes, hands, and covered skin',
        paragraphs: [
          'Use chemical splash goggles that fit around the eyes and are appropriate for the hazard. Ordinary glasses and open safety glasses leave gaps. A face shield can add protection but does not replace goggles.',
          'Choose gloves whose manufacturer rates the material and thickness for sodium hydroxide at the working concentration, temperature, and exposure conditions. Inspect them before use and replace damaged or contaminated gloves. Do not assume every thin disposable glove is suitable.',
          'Cover arms, legs, and feet. Overlap glove cuffs and sleeves, tie back hair, and remove dangling accessories. An apron protects clothing but does not protect uncovered arms. Keep contaminated gloves away from phones, faces, and door handles.',
        ],
        images: [soapmakingEssentialsImages.ppe],
        bullets: [
          'Keep suitable goggles and gloves on while handling dry alkali, hot solution, raw batter, and tool residue.',
          'A calm-looking pot is not proof that it is safe to remove protective gear.',
          'Keep children, pets, food, drinks, and interruptions out of the work area.',
        ],
      },
      {
        heading: 'Handle sodium hydroxide with a planned setup',
        paragraphs: [
          'Dissolving NaOH releases heat. Add the measured dry alkali slowly into water while gently stirring; never pour water onto dry NaOH. Keep your face back, avoid breathing dust or mist, and allow the solution to cool in a stable, ventilated, restricted-access place. Do not improvise with a tightly sealed hot container.',
          'Use a vessel specifically compatible with hot alkali at the intended concentration, such as suitable stainless steel or heat-rated lye-resistant plastic. Do not use aluminum. Household glass can fail and release hot caustic liquid; a recycling code alone does not establish heat or chemical compatibility.',
          'Keep dry alkali in its original, labeled, compatible container, tightly closed and secured away from moisture and incompatible materials. Keep water for immediate flushing accessible and follow the product safety data sheet and local emergency guidance.',
        ],
        images: [soapmakingEssentialsImages.lyeHandling],
        bullets: [
          'Plan ventilation that carries emissions away without blowing dry alkali or dust around. Follow the safety data sheet for respiratory protection; a cloth or simple dust mask is not a substitute for effective exposure control.',
          'If skin or eye exposure occurs, begin flushing immediately with plenty of running water, remove contaminated clothing carefully, and seek urgent medical assistance. Do not delay help to search online.',
          'Do not use vinegar or another chemical to neutralize skin or eyes. For ingestion, do not induce vomiting; seek immediate medical guidance.',
          'The source guide cites ATSDR guidance of at least 15 minutes of skin flushing and 30 minutes for eyes. Continue irrigation as directed during medical care and do not delay emergency assistance to complete a timer.',
        ],
      },
      {
        heading: 'Choose dedicated tools and observe temperature',
        paragraphs: [
          'Use soap-dedicated equipment and check it before every batch. Stainless steel and suitable heat-rated, alkali-compatible plastic are common choices for the relevant tasks; follow each tool manufacturer’s compatibility guidance. Worn seals, crevices, and porous materials can retain residue.',
          'Fully melt hard fats and follow the temperature range for the actual formula. A cool mixture can thicken when fats solidify—sometimes called false trace—while warm conditions or an accelerating fragrance may shorten working time. Temperature is a process observation, not a soap-safety test.',
          'For an immersion blender, release trapped air before switching it on, keep the bell submerged, and alternate short pulses with hand stirring. Stop at the emulsion or trace needed for the design; blending longer can leave no time for controlled pouring.',
          'Support flexible silicone molds so their sides do not bow. Put the mold level on a tray before pouring, leave headroom, and follow the recipe’s setting and insulation guidance. Heavy insulation is not automatically appropriate in a warm room.',
        ],
        images: [soapmakingEssentialsImages.tools],
      },
      {
        heading: 'Treat curing and records as part of the process',
        paragraphs: [
          'A loaf may be firm enough to unmold while the bars still contain substantial water. Saponification and curing overlap, but they are not the same stage. Curing allows water loss and continued changes in bar structure and performance.',
          'Many cold-process formulas are given about 4–6 weeks in a dry, airy place; actual needs depend on oils, water, bar size, and environment. Some olive-rich formulas benefit from longer. Follow the recipe and observations rather than relying on a universal countdown.',
          'Space bars apart on a clean, nonreactive surface and avoid direct sun, heaters, damp towels, and bathroom splash. In humid conditions, choose a drier room with gentle airflow; a fan or dehumidifier can help manage conditions but cannot guarantee a shorter cure.',
        ],
        images: [soapmakingEssentialsImages.curing],
        bullets: [
          'Record the formula, ingredient identities and lots, NaOH purity assumption, actual weights, temperatures, fragrance product and amount, batch date, cut date, and cure observations.',
          'Track whether bars become firmer and whether weight loss slows, using the same scale consistently. These observations are useful records, not proof that excess alkali is absent.',
          'Do not rely on pH strips alone to establish that a batch is correctly formulated or free of harmful alkali pockets. Never taste fresh soap or use a tongue test.',
        ],
        table: {
          caption: 'Shortcuts that do not confirm a safe, finished bar',
          headers: ['Shortcut', 'Why it is unreliable'],
          rows: [
            ['“It looks hard, so it is ready.”', 'Hardness alone says little about formula accuracy or complete cure.'],
            ['“I will add extra fragrance for a stronger scent.”', 'Fragrance limits are product-specific and may be exceeded.'],
            ['“I used fewer oils, so I used the same lye.”', 'Alkali need depends on oil identities and weights, not the number of oils.'],
            ['“The batter looks smooth, so the calculation must be right.”', 'Appearance cannot confirm ingredient balance.'],
            ['“More curing fixes any mistake.”', 'Cure develops a correctly made bar; it does not undo every chemical or measurement error.'],
          ],
        },
      },
      {
        heading: 'Use a final checklist before and after the batch',
        paragraphs: [
          'Before opening the alkali container, confirm the exact formula and units; review the calculator settings and product purity; check the scale; prepare and label compatible vessels; inspect gloves and goggles; cover exposed skin; plan ventilation and flushing access; support the mold; exclude children and pets; and have the formula and safety data sheet nearby.',
          'During cleanup, keep suitable gloves and goggles on around raw residue. Secure tools so nobody mistakes them for food equipment, and follow supplier and local disposal guidance. Do not send concentrated alkali or large quantities of raw batter down a drain or mix residues with household cleaners.',
          'Before packaging, review the batch record, appearance, and an appropriate cure. Keep a suspicious batch separate. Unexplained leaking liquid, oily pockets, crystals, separation, or uncertain ingredient weights call for isolation and experienced assessment—not gifting. A longer wait does not automatically correct excess alkali or missing oil.',
        ],
        table: {
          caption: 'Soapmaking essentials to prepare',
          headers: ['Item', 'Selection or setup check'],
          rows: [
            ['Calculator and batch sheet', 'Record exact oils and alkali, units, purity, superfat, water method, and settings.'],
            ['Digital scale', 'Capacity, resolution, and performance suit the actual quantities.'],
            ['Splash goggles and chemical-resistant gloves', 'Fit and material are appropriate for the actual splash and NaOH exposure conditions.'],
            ['Protective clothing', 'Long sleeves with protected wrists, long trousers, closed shoes, and an apron.'],
            ['Compatible vessels and spatulas', 'Material and heat suitability confirmed; no aluminum; leave enough headroom.'],
            ['Thermometer and immersion blender', 'Observe recipe-appropriate conditions and blend with the head submerged.'],
            ['Supported mold and cutter', 'Level, stable mold; safe, straight cutting setup.'],
            ['Curing surface and labels', 'Nonreactive support, airflow, space between bars, and batch identification.'],
            ['Safety data sheet and flushing water', 'Supplier safety information available and emergency access planned.'],
          ],
        },
        bullets: [
          'Confidence comes from a repeatable process: calculation, reliable weighing, compatible tools, protective equipment, careful handling, adequate cure, and complete records work together.',
          'This guide is not a complete chemical-handling or emergency-response manual. Follow the current safety data sheet for each actual product and obtain urgent medical help for exposure.',
        ],
      },
    ],
    ingredients: [
      {
        id: 'sodium-hydroxide',
        name: 'Sodium hydroxide (NaOH)',
        searchTerm: 'sodium hydroxide beads for cold process soap making',
        note: 'This is an educational guide, not a batch formula. Verify the product purity and safety data sheet; plan compatible tools and protective equipment before purchase or handling.',
      },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale suited to your batch', searchTerm: 'reliable digital gram scale for soap making' },
      { id: 'chemical-splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles for sodium hydroxide handling' },
      { id: 'chemical-gloves', name: 'Chemical-resistant gloves', searchTerm: 'chemical resistant gloves sodium hydroxide soap making' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, closed shoes, and apron', searchTerm: 'protective clothing apron soap making' },
      { id: 'lye-pitcher', name: 'Heat-rated, lye-compatible pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold', searchTerm: 'supported silicone soap loaf mold' },
      { id: 'soap-cutter', name: 'Soap cutter or smooth, straight blade', searchTerm: 'soap loaf cutter handmade soap' },
      { id: 'curing-rack', name: 'Nonreactive curing rack', searchTerm: 'nonreactive curing rack for handmade soap bars' },
    ],
  },
  {
    slug: 'spring-meadow-lavender-swirl-soap-recipe',
    title: 'Spring Meadow Lavender Swirl Cold Process Soap Recipe',
    seoTitle: 'Lavender Swirl Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make a pastel lavender swirl cold-process soap with a 500 g oil recipe, illustrated in-the-pot technique, exact calculator amounts, and careful lye safety.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Create ivory bars with lilac, blush, and sage ribbons using one gentle in-the-pot sweep. This illustrated 500 g cold-process recipe covers the formula, color portions, lye handling, cutting, and cure.',
    publishedAt: '2026-12-10',
    author: 'SoapSpice',
    image: springMeadowLavenderImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars, depending on mold size and cut thickness',
      oilWeight: '500 g',
      superfat: '5%',
      cure: '4–6 weeks or longer as needed',
      scent: 'Lavender fragrance oil · 15.95 g calculator reference',
      validationNote: 'The supplied PDF records 69.02 g NaOH, 164.99 g water, and 15.95 g lavender fragrance using its stated oil/SAP references, 5% superfat, and SoapSpice liquid estimate. The NaOH amount assumes 100% purity. Confirm exact oil variants, supplier SAP values, NaOH purity, the fragrance product, and its current IFRA Category 9 limit; recalculate before making. This is a planning formula, not a certified or physically tested batch.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '200 g', oilShare: '40%', amazonLink: 'https://link.amazon/B05XVs4dh' },
        { name: 'Coconut oil (76°)', amount: '125 g', oilShare: '25%', amazonLink: 'https://link.amazon/B0ftBOaqY' },
        { name: 'Shea butter', amount: '75 g', oilShare: '15%', amazonSearchTerm: 'shea butter for cold process soap making' },
        { name: 'Rice bran oil, refined', amount: '75 g', oilShare: '15%', amazonSearchTerm: 'refined rice bran oil for cold process soap making' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%', amazonSearchTerm: 'castor oil for cold process soap making' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.02 g', note: 'Calculator reference at 5% superfat; assumes 100% NaOH purity.', amazonLink: 'https://link.amazon/B0auKg6My' },
        { name: 'Distilled water', amount: '164.99 g', note: 'SoapSpice estimate based on 22% of the complete pre-saponification batch.', amazonSearchTerm: 'distilled water for cold process soap making' },
        { name: 'Lavender fragrance oil', amount: '15.95 g', note: 'Use the exact documented product only after verifying its current supplier directions and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
        { name: 'Lilac mica', amount: '0.4 g', note: 'Use a colorant suitable for cold-process rinse-off soap and follow its supplier limit.', amazonLink: 'https://link.amazon/B0evx9jDG' },
        { name: 'Blush-pink mica', amount: '0.3 g', note: 'Use a colorant suitable for cold-process rinse-off soap and follow its supplier limit.', amazonLink: 'https://link.amazon/B0evx9jDG' },
        { name: 'Sage-green mica', amount: '0.2 g', note: 'Use a colorant suitable for cold-process rinse-off soap and follow its supplier limit.', amazonLink: 'https://link.amazon/B0evx9jDG' },
      ],
      notes: [
        'Reserve 12 g from the measured 200 g olive oil for the three color dispersions: 4 g per color. This oil is part of the 200 g total, not extra.',
        'The practical amounts in the PDF are rounded for scale readability: 69.0 g NaOH, 165.0 g water, and 15.9 g fragrance. Keep the exact calculator record and use a scale appropriate for the small mica amounts.',
        'The colorant quantities are design starting points, not guaranteed shades. Check each product’s permitted rinse-off use rate; no dried buds, petals, glitter, sugar, or honey are required.',
        'Fragrance limits apply to the finished consumer product. Do not assume a supplier percentage is based on oil weight, substitute a different fragrance, or add lavender essential oil on top.',
        'The illustrated bars are a design reference. Color, scent, lather, working time, and cut patterns vary with the actual ingredients and process.',
      ],
    },
    body: [
      {
        heading: 'A pastel spring swirl with an ivory base',
        paragraphs: [
          'Spring Meadow uses ivory as the background, lilac as the main accent, and smaller blush-pink and sage ribbons. Separate color pools and one broad spatula sweep create the in-the-pot swirl.',
          'Coconut and castor oils are included for the lather profile, while olive oil, rice bran oil, and shea butter round out the blend. The illustrated design is a reference rather than a promise of identical colors, lather, or scent.',
        ],
      },
      {
        heading: 'Review the formula before weighing',
        paragraphs: [
          'The five base oils total 500 g: 200 g olive oil, 125 g coconut oil, 75 g shea butter, 75 g refined rice bran oil, and 25 g castor oil. The source guide records 5% superfat, 69.02 g NaOH, 164.99 g water, and 15.95 g lavender fragrance.',
          'The listed NaOH assumes 100% sodium hydroxide purity and the source formula’s SAP references. Confirm the exact supplier variants and current SAP information, check the actual NaOH purity, then validate the complete formula in the calculator before making. If an input differs, use the recalculated NaOH and liquid amounts together.',
        ],
        bullets: [
          'Weigh every ingredient by mass; do not substitute cups, spoons, or volume measures.',
          'The water amount uses SoapSpice’s 22%-of-complete-batch estimate, which includes fragrance weight; it is not 22% of oil weight.',
          'Use only the specific lavender fragrance that was documented, and verify current cold-process behavior and the supplier’s IFRA Category 9 guidance before using it.',
        ],
      },
      {
        heading: 'Prepare the mold, tools, and lye safely',
        paragraphs: [
          'Set a straight silicone loaf mold in a rigid support with at least 900 mL usable capacity and headroom. An inside size near 18 × 7 × 7 cm is a reference. Prepare a scale, thermometer, compatible lye vessel, stainless-steel mixing pot, immersion blender, four pouring pitchers, three small color cups, and silicone spatulas.',
          'Wear chemical splash goggles, alkali-resistant gloves, long sleeves covering the wrists, long trousers, and closed shoes. Ventilate the work area, protect the surface, keep children and pets away, and use dedicated soapmaking tools. Do not use aluminum or household glass for hot lye mixing.',
        ],
        images: [springMeadowLavenderImages.prepare],
        steps: [
          'Weigh the calculator-confirmed water into a stable, heat-rated lye-compatible vessel. Weigh sodium hydroxide separately in a dry compatible container.',
          'Slowly add the sodium hydroxide to the water while stirring gently. Never pour water onto dry lye. Let the hot solution cool safely in a ventilated, restricted-access place; do not seal it airtight while hot.',
          'Follow the sodium hydroxide safety data sheet. For skin exposure, rinse immediately with plenty of running water; do not neutralize skin with vinegar. For eye exposure, irrigate immediately and seek urgent medical assistance.',
        ],
      },
      {
        heading: 'Melt the oils and prepare the three colors',
        paragraphs: [
          'Weigh the five oils separately. Keep the 12 g of reserved olive oil within the 200 g total; it will return through the color slurries.',
        ],
        images: [springMeadowLavenderImages.oilsAndColors],
        steps: [
          'Gently melt 125 g coconut oil and 75 g shea butter in the stainless-steel pot until fully liquid with no solid flecks.',
          'Remove the pot from heat and mix in 188 g olive oil, 75 g refined rice bran oil, and 25 g castor oil. Keep the reserved 12 g olive oil aside.',
          'In separate cups, disperse 0.4 g lilac mica in 4 g reserved olive oil, 0.3 g blush-pink mica in 4 g oil, and 0.2 g sage-green mica in the final 4 g oil. Stir each smooth and avoid airborne powder.',
          'Weigh the exact lavender fragrance into a compatible cup. Set it beside the four pouring pitchers before mixing the lye solution with the oils.',
        ],
      },
      {
        heading: 'Emulsify and divide the batter',
        paragraphs: [
          'Let the oils and lye solution approach 38–43°C (100–109°F), while keeping the hard fats fully liquid. They do not need to be exactly the same temperature. Thickening from cooling fats can resemble trace without proving stable emulsification.',
        ],
        images: [springMeadowLavenderImages.divide],
        steps: [
          'With the immersion blender switched off, slowly add the cooled lye solution to the oils. Tilt the blender to release trapped air and keep its bell submerged.',
          'Alternate short blender pulses with hand stirring until the batter is uniform and stable, with no oil streaks or separation. Stop at thin emulsion or very light trace.',
          'Hand-stir in the weighed lavender fragrance. If the batter begins to thicken, work promptly and simplify the top rather than adding water or oil.',
          'Divide the batter by weight into about 50% ivory, 25% lilac, 15% blush, and 10% sage. Before the color slurries are added, the PDF gives rough portions of 369 g, 184.5 g, 110.7 g, and 73.8 g; handling loss can change these amounts.',
          'Scrape each full color slurry into its designated portion and stir gently. Keep the largest portion ivory and return all 12 g of reserved olive oil to the batch.',
        ],
        bullets: [
          'Keep the color portions fluid and distinct. Repeatedly blending them uses up the swirl window.',
          'The approximate color percentages change slightly when the reserved dispersion oil is returned.',
        ],
      },
      {
        heading: 'Make one broad in-the-pot sweep',
        paragraphs: [
          'Pour lilac, blush, and sage into the ivory batter at three separate points. Keep the streams controlled and close to the surface; some color may remain near the top while some enters deeper.',
        ],
        images: [springMeadowLavenderImages.swirl],
        steps: [
          'Insert a silicone spatula and draw one broad, relaxed sweep through the batter. Reach into the batter rather than stirring only the surface.',
          'Stop while the colors remain separate. Do not whisk or continue stirring until the pitcher looks like a finished bar; the mold pour will stretch the pools into ribbons.',
          'Move directly to the mold. Fluid batter tends toward finer ribbons, while slightly thicker batter can make broader shapes; a small trial is the way to learn how the actual materials behave.',
        ],
      },
      {
        heading: 'Pour the loaf and let it set',
        paragraphs: [
          'Bring the pitcher close to the supported mold and pour one controlled stream along its length. Move steadily from end to end and keep the stream low to carry the pastel ribbons through the ivory base.',
        ],
        images: [springMeadowLavenderImages.pour],
        steps: [
          'Scrape the pitcher to transfer the batter, keeping the last attractive ribbons for the top if practical. Do not fill past the mold’s safe working level.',
          'Tap the supported mold gently on the protected worktop to release larger air pockets. Leave it level in a secure place with a loose rigid cover that does not touch the batter.',
          'Avoid heavy insulation in a warm room and do not force heat with an oven or heating pad. Watch for overheating, swelling, or cracking; remove external insulation if needed and let the loaf cool safely.',
        ],
      },
      {
        heading: 'Unmold and cut the pastel reveal',
        paragraphs: [
          'Begin checking after 24–48 hours, but do not unmold by the clock if the loaf remains soft or sticky. The water level and room conditions may require more time.',
        ],
        images: [springMeadowLavenderImages.cut],
        steps: [
          'Keep gloves on while handling fresh soap. Support the loaf, loosen the silicone sides, and peel the liner away only when the soap feels firm and holds its shape.',
          'Mark slices around 2–2.5 cm thick. Use a smooth, non-serrated cutter and press straight down; wipe the blade between cuts.',
          'If the loaf smears, stop and wait longer rather than squeezing it. An 18 cm loaf may yield about 7–8 bars depending on slice size and trimming.',
        ],
      },
      {
        heading: 'Cure, assess, and enjoy the finished bars',
        paragraphs: [
          'Place bars on a clean, nonreactive curing surface with gaps for airflow. Cure for about 4–6 weeks or longer as needed in a dry, airy place away from direct sunlight and heat. Humid rooms can slow water loss.',
          'Before use or gifting, review the batch record and inspect the soap. Do not use bars with unexplained leaking liquid, oil pockets, crystals, or separation; isolate a suspicious batch and seek experienced help. Time alone does not correct excess lye, and pH strips alone cannot certify safety.',
        ],
        images: [springMeadowLavenderImages.cure],
        bullets: [
          'Actual lather depends on cure, water hardness, use, and the finished batch; the recipe does not claim laboratory-tested lather.',
          'A draining soap dish helps a cured bar dry between uses.',
          'Lavender sprigs in the display are props, not ingredients. Label the fragrance and ingredients accurately.',
        ],
      },
      {
        heading: 'Troubleshoot the first spring swirl',
        paragraphs: [
          'The batter and finished pattern can change with room conditions, oil variants, fragrance behavior, colorants, and how much the batter was blended. Record observations before deciding what to adjust on a future batch.',
        ],
        table: {
          caption: 'Common Spring Meadow issues',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['Pastels blend into gray', 'Use less stirring, keep ivory dominant, and stop after one broad sweep.'],
            ['Batter thickens rapidly', 'Fully melt the hard fats, avoid over-blending, and verify the exact fragrance behavior.'],
            ['Loaf is still soft after 48 hours', 'Wait before unmolding. If softness is unusual or persistent, review the calculation and conditions.'],
            ['Color specks remain', 'Improve the mica dispersion before adding it to batter and scrape in all reserved oil.'],
            ['Scent differs after cure', 'Evaluate a cured trial bar and do not exceed the exact product’s permitted use rate.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 200 g', searchTerm: 'regular olive oil for cold process soap making', note: 'Reserve 12 g from this measured amount for the three mica dispersions.', amazonLink: 'https://link.amazon/B05XVs4dh' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 125 g', searchTerm: '76 degree coconut oil for soap making', note: 'Use regular 76° coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
      { id: 'shea-butter', name: 'Shea butter · 75 g', searchTerm: 'shea butter for cold process soap making' },
      { id: 'rice-bran-oil', name: 'Refined rice bran oil · 75 g', searchTerm: 'refined rice bran oil for cold process soap making' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.02 g', searchTerm: 'sodium hydroxide beads for soap making', note: 'Calculator reference assumes 100% purity; check the exact product and recalculate if needed.', amazonLink: 'https://link.amazon/B0auKg6My' },
      { id: 'distilled-water', name: 'Distilled water · 164.99 g', searchTerm: 'distilled water for cold process soap making', note: 'Uses the stated 22%-of-complete-batch liquid estimate.' },
      { id: 'lavender-fragrance-oil', name: 'Lavender fragrance oil · 15.95 g', searchTerm: 'lavender fragrance oil for cold process soap making', note: 'Use only after checking the exact product’s current behavior, directions, and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
      { id: 'lilac-mica', name: 'Lilac mica · 0.4 g', searchTerm: 'lilac mica for cold process soap colorant', amazonLink: 'https://link.amazon/B0evx9jDG' },
      { id: 'blush-pink-mica', name: 'Blush-pink mica · 0.3 g', searchTerm: 'blush pink mica for cold process soap colorant', amazonLink: 'https://link.amazon/B0evx9jDG' },
      { id: 'sage-green-mica', name: 'Sage-green mica · 0.2 g', searchTerm: 'sage green mica for cold process soap colorant', amazonLink: 'https://link.amazon/B0evx9jDG' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Digital scale suitable for small colorant weights', searchTerm: '0.1 g digital scale for soap making' },
      { id: 'lye-pitcher', name: 'Heat-rated, lye-compatible pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making', amazonLink: 'https://link.amazon/B0cE7Qk6r' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'pouring-pitchers', name: 'Four pouring pitchers', searchTerm: 'soap batter pouring pitchers set of four' },
      { id: 'color-cups', name: 'Three small color cups', searchTerm: 'small cups for soap colorant dispersion' },
      { id: 'silicone-spatulas', name: 'Silicone spatulas', searchTerm: 'silicone spatulas for soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · at least 900 mL', searchTerm: 'supported silicone soap loaf mold', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'soap-cutter', name: 'Smooth soap cutter or non-serrated blade', searchTerm: 'soap loaf cutter for handmade soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
      { id: 'splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide' },
      { id: 'chemical-gloves', name: 'Alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide', amazonLink: 'https://link.amazon/B03TSUJhI' },
    ],
  },
  {
    slug: 'blush-ribbon-two-oil-lavender-soap-recipe',
    title: 'Blush Ribbon Two-Oil Lavender Soap Recipe',
    seoTitle: 'Two-Oil Lavender Soap Recipe (500 g) | SoapSpice',
    seoDescription: 'Make a two-oil lavender soap with olive and coconut oils, a pink drop swirl, exact 500 g batch weights, lye safety, cutting, and cure guidance.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Create an ivory cold-process soap with soft blush-pink ribbons using olive oil, coconut oil, and a controlled drop swirl. Includes the 500 g formula, safety steps, and curing guidance.',
    publishedAt: '2026-12-11',
    author: 'SoapSpice',
    image: blushRibbonLavenderImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars, depending on loaf length and slice thickness',
      oilWeight: '500 g',
      superfat: '5%',
      cure: 'Plan 6–8 weeks or longer, then assess the cured batch',
      scent: 'Lavender fragrance oil · 15.94 g reference amount',
      validationNote: 'The supplied guide records 68.68 g NaOH, 164.89 g distilled water, and 15.94 g lavender fragrance for 400 g olive oil and 100 g coconut oil at 5% superfat. The NaOH amount assumes 100% purity and the guide’s SAP references. Confirm the exact oil variants, supplier SAP values, NaOH purity, and the fragrance’s current IFRA Category 9 limit, then validate the complete formula in the SoapSpice calculator before making. This is a planning reference, not a certified or physically tested batch.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '400 g', oilShare: '80%', note: 'Reserve 4 g from this measured amount for the mica dispersion; it is not extra oil.', amazonLink: 'https://link.amazon/B05XVs4dh' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%', note: 'Use regular 76° coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
        { name: 'Sodium hydroxide (NaOH)', amount: '68.68 g', note: 'Guide reference at 5% superfat; assumes 100% NaOH purity. Recalculate for the actual materials.', amazonLink: 'https://link.amazon/B0auKg6My' },
        { name: 'Distilled water', amount: '164.89 g', note: 'Guide estimate based on the stated SoapSpice liquid method; revalidate if the formula changes.', amazonSearchTerm: 'distilled water for cold process soap making' },
        { name: 'Lavender fragrance oil', amount: '15.94 g', note: 'Use only after checking the exact product’s current supplier directions and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
        { name: 'Rose-pink mica', amount: '0.4 g', note: 'Use a colorant suitable for cold-process rinse-off soap and follow its supplier limit; disperse in 4 g reserved olive oil.', amazonLink: 'https://link.amazon/B0evx9jDG' },
      ],
      notes: [
        'The two base oils total 500 g: 400 g olive oil and 100 g regular 76° coconut oil. Do not substitute fractionated coconut oil or add another base oil without recalculating.',
        'The 4 g olive oil used to disperse mica comes from the 400 g olive oil total. The mica is a design addition, not a base oil.',
        'The guide’s stated lye amount assumes 100% NaOH purity. Confirm supplier SAP data and exact ingredients in the calculator before making; do not rely on appearance or an old saved result.',
        'The fragrance weight is tied to the documented lavender product. Verify the product identity, cold-process behavior, and its current IFRA Category 9 maximum before use; do not substitute another fragrance at the same weight.',
        'Color strength, working time, unmolding, and the final ribbon pattern vary with materials and conditions. The included photographs illustrate the intended method and appearance.',
      ],
    },
    body: [
      {
        heading: 'A soft pink drop swirl with two base oils',
        paragraphs: [
          'Blush Ribbon pairs an ivory base with narrow rose-pink streams that descend through the loaf. A simple, controlled pour makes the design approachable, while the high-olive formula benefits from patient unmolding and a longer cure.',
          'The lavender fragrance is the scent, not the color. The recipe uses olive oil and regular 76° coconut oil as its base fats; sodium hydroxide, water, fragrance, and a small amount of cosmetic mica are also required.',
        ],
      },
      {
        heading: 'Review the complete 500 g formula',
        paragraphs: [
          'The guide specifies 400 g olive oil and 100 g regular 76° coconut oil. It records 68.68 g sodium hydroxide at 5% superfat, 164.89 g distilled water, and 15.94 g of the documented lavender fragrance. Rose-pink mica is a 0.4 g design addition.',
          'These are source-guide reference weights, not a substitute for a fresh calculation. The listed NaOH assumes 100% purity and specific SAP references. Verify the exact oil variants and current supplier SAP values, check the NaOH purity, and validate the whole formula before weighing. If any input changes, use the recalculated lye and liquid amounts.',
        ],
        table: {
          caption: 'Guide reference amounts for one loaf',
          headers: ['Ingredient', 'Amount', 'Use'],
          rows: [
            ['Olive oil', '400 g', 'Base oil; reserve 4 g from this total for the mica slurry.'],
            ['Coconut oil (76°)', '100 g', 'Base oil; do not use fractionated coconut oil.'],
            ['Sodium hydroxide (NaOH)', '68.68 g', 'Guide reference only; assumes 100% purity and must be recalculated.'],
            ['Distilled water', '164.89 g', 'Guide reference; revalidate the complete formula before making.'],
            ['Lavender fragrance oil', '15.94 g', 'Only the documented product, after checking current use limits.'],
            ['Rose-pink mica', '0.4 g', 'Disperse in 4 g of the olive oil already counted above.'],
          ],
        },
        bullets: [
          'Weigh all ingredients by mass on suitable, checked scales; do not use cups or spoons.',
          'Use the calculator’s chosen units consistently and confirm total oils are 500 g.',
          'Check fragrance limits for the exact product and finished rinse-off soap category; never assume a generic percentage is safe.',
        ],
      },
      {
        heading: 'Prepare your workspace and lye solution',
        paragraphs: [
          'Set a straight silicone loaf mold in a rigid support, level it, and confirm it has at least 900 mL usable capacity with headroom. Gather compatible vessels, a stainless-steel pot, scale, thermometer, immersion blender, pitchers, color cup, and dedicated soapmaking tools.',
          'Wear chemical splash goggles, compatible alkali-resistant gloves, long sleeves covering the wrists, long trousers, and closed shoes. Work with ventilation, away from children, pets, food, and interruptions. Follow the current NaOH safety data sheet. Do not use aluminum or household glass for hot lye solution.',
        ],
        images: [blushRibbonLavenderImages.workspace, blushRibbonLavenderImages.lye],
        steps: [
          'Weigh the freshly validated distilled-water amount into a stable, heat-rated, lye-compatible vessel. Weigh sodium hydroxide separately in a dry compatible cup.',
          'Slowly add the sodium hydroxide to the water while gently stirring. Never pour water onto dry lye. Keep your face away from dust and mist, and let the hot solution cool in a secure, ventilated place. Do not seal it airtight while hot.',
          'For skin exposure, flush immediately with plenty of water; do not neutralize skin with vinegar. Eye exposure needs immediate irrigation and urgent medical assistance.',
        ],
      },
      {
        heading: 'Melt the oils and disperse the pink mica',
        paragraphs: [
          'Set aside exactly 4 g from the 400 g olive oil for the mica slurry. Add the remaining 396 g olive oil and all 100 g coconut oil to the main pot. The reserved olive oil is already included in the base-oil total.',
        ],
        steps: [
          'Gently melt the coconut oil completely, then remove the pot from heat and stir in the main olive oil.',
          'Disperse 0.4 g rose-pink mica smoothly into the reserved 4 g olive oil. Avoid raising mica dust and use a colorant labeled for cold-process rinse-off soap.',
          'Let the oils and lye solution approach roughly 35–40°C (95–104°F), keeping coconut oil fully liquid. The temperatures need not match exactly.',
          'Weigh the exact lavender fragrance into a compatible cup and set it within reach before combining the lye solution and oils.',
        ],
      },
      {
        heading: 'Emulsify while keeping the batter fluid',
        paragraphs: [
          'With the blender switched off, add the lye solution to the oils. Tilt the blender to release trapped air, keep its bell submerged, and alternate short pulses with hand stirring. Stop when the mixture is uniform and stable with no oily streaks.',
        ],
        images: [blushRibbonLavenderImages.blend],
        steps: [
          'If the batter separates after a brief pause, stir and pulse a little more until it remains evenly emulsified.',
          'Hand-stir in the validated 15.94 g fragrance reference only if the exact product and permitted use rate have been confirmed.',
          'Stop blending at thin trace so the batter can pour. A thick batter can make chunky blobs rather than soft descending ribbons.',
        ],
      },
      {
        heading: 'Pour the ivory base and pink ribbons',
        paragraphs: [
          'Split the fragranced batter approximately 75% ivory and 25% pink, about 559.1 g and 186.4 g before adding the mica slurry. Stir the slurry into the smaller portion and leave the larger portion uncolored.',
        ],
        images: [blushRibbonLavenderImages.designGuide],
        steps: [
          'Pour roughly two thirds of the ivory portion into the supported mold to make a foundation.',
          'Pour narrow pink streams along the loaf from a modest, controlled height. Keep the stream splash-free and work close to the mold first.',
          'Add remaining ivory between pink passes, using all portions while the batter is fluid.',
          'Tap the supported mold lightly and smooth the top. An optional shallow surface line is enough; do not stir deeply through the loaf after pouring.',
        ],
        bullets: [
          'If pink stays on top, the batter may be too thick; if it disappears, reduce extra stirring and keep a larger ivory portion.',
          'The guide’s visual sequence illustrates the process; ingredient amounts come from the written formula, not the image.',
        ],
      },
      {
        heading: 'Unmold, cut, and cure patiently',
        paragraphs: [
          'Leave the loaf level in a secure place with a loose rigid cover that does not touch the batter. Avoid heavy insulation in a warm room and do not use an oven or heating pad. Monitor for overheating, swelling, or cracking and let it cool safely if needed.',
          'Start checking after 48–72 hours, but high-olive soap may need longer. Unmold only when the loaf releases cleanly and supports itself. Keep gloves on while handling fresh soap; if it is soft or sticky, leave it in the mold.',
        ],
        steps: [
          'Mark slices about 2–2.5 cm thick and use a smooth, non-serrated soap cutter on a stable surface. Wipe between cuts.',
          'If the loaf smears or dents, stop and wait. An 18 cm loaf may yield about 7–8 bars depending on slice thickness and trimming.',
          'Cure bars spaced apart on a nonreactive surface in a dry, airy room away from direct sun and heaters. Plan 6–8 weeks or longer as a cautious starting schedule, not a tested endpoint.',
          'Before use or gifting, inspect the batch record and normal appearance. Isolate soap with unexplained liquid, oily pockets, caustic crystals, or separation and seek experienced assessment. Cure time alone does not correct excess lye.',
        ],
        bullets: [
          'Keep a batch record with actual weights, ingredient lots, NaOH purity, temperatures, date, and cure observations.',
          'Use a draining dish so a cured bar can dry between uses.',
          'No therapeutic or sensitive-skin claims are made for this recipe.',
        ],
      },
      {
        heading: 'Troubleshoot the first drop swirl',
        paragraphs: [
          'Working time and finished appearance depend on the actual fragrance, temperature, emulsion, and how much the batter was blended. Record what happened before changing a future batch.',
        ],
        table: {
          caption: 'Common first-batch observations',
          headers: ['Observation', 'What to review'],
          rows: [
            ['Pink stays on top', 'The batter may be too thick; keep it fluid and pour controlled narrow streams.'],
            ['Pink disappears into the base', 'Reduce extra stirring and keep a larger ivory portion.'],
            ['Loaf remains soft after a few days', 'Allow more setting time; review weights and conditions if softness persists unusually.'],
            ['Batter thickens quickly', 'Avoid excess blending, keep coconut oil fully melted, and verify exact fragrance behavior.'],
            ['Early lather seems low', 'Allow an appropriate cure and assess a trial bar; water hardness and use also matter.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 400 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 4 g from the total for the mica slurry.', amazonLink: 'https://link.amazon/B05XVs4dh' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: 'regular 76 degree coconut oil for soap making', note: 'Not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 68.68 g reference', searchTerm: 'sodium hydroxide beads for soap making', note: 'Reference assumes 100% purity; verify and recalculate before making.', amazonLink: 'https://link.amazon/B0auKg6My' },
      { id: 'distilled-water', name: 'Distilled water · 164.89 g reference', searchTerm: 'distilled water for cold process soap making', note: 'Revalidate the whole formula before making.' },
      { id: 'lavender-fragrance-oil', name: 'Lavender fragrance oil · 15.94 g reference', searchTerm: 'lavender fragrance oil for cold process soap making', note: 'Confirm exact product identity, current directions, and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
      { id: 'rose-pink-mica', name: 'Rose-pink mica · 0.4 g', searchTerm: 'rose pink mica for cold process soap colorant', note: 'Disperse in 4 g of olive oil already included in the formula.', amazonLink: 'https://link.amazon/B0evx9jDG' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Reliable gram scale and precision scale for small colorant weights', searchTerm: 'accurate gram scale and 0.01g precision scale for soap making' },
      { id: 'chemical-splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles for sodium hydroxide handling' },
      { id: 'chemical-gloves', name: 'Compatible alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide soap making', amazonLink: 'https://link.amazon/B03TSUJhI' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, and closed shoes', searchTerm: 'protective clothing for soap making sodium hydroxide' },
      { id: 'lye-pitcher', name: 'Heat-rated, lye-compatible vessel', searchTerm: 'heat resistant polypropylene lye pitcher soap making', amazonLink: 'https://link.amazon/B0cE7Qk6r' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · at least 900 mL', searchTerm: 'supported silicone soap loaf mold', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'soap-cutter', name: 'Smooth soap cutter or non-serrated blade', searchTerm: 'soap loaf cutter for handmade soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
    ],
  },
  {
    slug: 'sea-glass-spoon-swirl-two-oil-lavender-soap-recipe',
    title: 'Sea Glass Spoon Swirl Two-Oil Lavender Soap Recipe',
    seoTitle: 'Sea Glass Spoon Swirl Soap Recipe | SoapSpice',
    seoDescription: 'Make a sea-glass spoon-swirl cold-process soap with olive and coconut oils, lavender scent, exact 500 g formula, lye safety, and illustrated pouring steps.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Create broad aqua-and-ivory patches with a beginner-friendly spoon swirl using a two-oil olive and coconut base, lavender fragrance, and a carefully validated 500 g formula.',
    publishedAt: '2026-12-12',
    author: 'SoapSpice',
    image: seaGlassSpoonSwirlImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars, depending on loaf size and slice thickness',
      oilWeight: '500 g',
      superfat: '5%',
      cure: 'Plan 6–8 weeks or longer, then assess the cured batch',
      scent: 'Lavender fragrance oil · 15.94 g guide reference',
      validationNote: 'The supplied guide records 68.68 g NaOH and 164.89 g distilled water for 400 g olive oil and 100 g regular 76° coconut oil at 5% superfat, plus 15.94 g lavender fragrance. The NaOH amount assumes 100% purity and the guide’s SAP references. Confirm the exact oil variants, supplier SAP values, NaOH purity, and the fragrance’s current IFRA Category 9 limit, then validate the complete formula in the SoapSpice calculator before making. This is a planning reference, not a certified or physically tested batch.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '400 g', oilShare: '80%', note: 'Reserve 4 g from this measured amount for the aqua mica dispersion; it is not extra oil.', amazonLink: 'https://link.amazon/B05XVs4dh' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%', note: 'Use regular 76° coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
        { name: 'Sodium hydroxide (NaOH)', amount: '68.68 g', note: 'Guide reference at 5% superfat; assumes 100% NaOH purity. Recalculate for actual materials.', amazonLink: 'https://link.amazon/B0auKg6My' },
        { name: 'Distilled water', amount: '164.89 g', note: 'Guide reference using the SoapSpice liquid estimate; revalidate if any formula input changes.', amazonSearchTerm: 'distilled water for cold process soap making' },
        { name: 'Lavender fragrance oil', amount: '15.94 g', note: 'Use only after checking the exact product’s current supplier directions and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
        { name: 'Aqua mica', amount: '0.5 g', note: 'Disperse in 4 g reserved olive oil; use a colorant approved for cold-process rinse-off soap at its supplier rate.', amazonLink: 'https://link.amazon/B0evx9jDG' },
      ],
      notes: [
        'The two base oils total 500 g: 400 g olive oil and 100 g regular 76° coconut oil. Do not substitute fractionated coconut oil or add another base oil without recalculating.',
        'The 4 g olive oil used to disperse the aqua mica comes from the 400 g olive oil total. It is not additional oil.',
        'The listed NaOH assumes 100% purity and the guide’s oil SAP references. Confirm supplier data and actual NaOH purity, then validate the full formula in the calculator before weighing.',
        'The fragrance amount is tied to the documented lavender product. Verify product identity, current cold-process guidance, and the IFRA Category 9 maximum before use; do not substitute another fragrance at the same weight.',
        'The mica amount is a color starting point, not a guaranteed shade. Follow the exact colorant supplier’s permitted rate for cold-process rinse-off soap.',
        'Pattern, scent, working time, unmolding, and lather vary with actual materials and process conditions. The supplied images illustrate the intended method and appearance.',
      ],
    },
    body: [
      {
        heading: 'A sea-glass spoon swirl with two base oils',
        paragraphs: [
          'This beginner-friendly design pairs an ivory base with aqua spoonfuls to create broad, chunky patches rather than fine ribbons. The two-oil base uses olive oil and regular 76° coconut oil; lavender fragrance and aqua mica add scent and color.',
          'An olive-rich bar may take longer to unmold and benefits from a patient cure. The illustrated finished bars are a design reference, not a promise of identical color, lather, or scent.',
        ],
      },
      {
        heading: 'Review the complete 500 g formula',
        paragraphs: [
          'The guide specifies 400 g olive oil and 100 g regular 76° coconut oil. It records 68.68 g sodium hydroxide at 5% superfat, 164.89 g distilled water, 15.94 g of the documented lavender fragrance, and 0.5 g aqua mica. Reserve 4 g from the olive oil for dispersing the mica.',
          'These are guide reference weights, not a substitute for a fresh calculation. The listed NaOH assumes 100% purity and specific SAP references. Verify the exact oil variants and current supplier SAP information, check actual NaOH purity, and validate the entire formula in the calculator before making. If any input changes, use the recalculated lye and liquid amounts.',
        ],
        table: {
          caption: 'Guide reference amounts for one loaf',
          headers: ['Ingredient', 'Amount', 'Use'],
          rows: [
            ['Olive oil', '400 g', 'Base oil; reserve 4 g from this total for the mica slurry.'],
            ['Coconut oil (76°)', '100 g', 'Base oil; do not use fractionated coconut oil.'],
            ['Sodium hydroxide (NaOH)', '68.68 g', 'Guide reference only; assumes 100% purity and must be recalculated.'],
            ['Distilled water', '164.89 g', 'Guide reference; validate the whole formula before making.'],
            ['Lavender fragrance oil', '15.94 g', 'Use only after checking the exact product’s current guidance and use limit.'],
            ['Aqua mica', '0.5 g', 'Disperse in 4 g of the olive oil already counted above.'],
          ],
        },
        bullets: [
          'Weigh every ingredient by mass on suitable, checked scales; do not use cups or spoons.',
          'Use the calculator’s selected units consistently and confirm the total oils equal 500 g.',
          'Check the exact fragrance’s current IFRA Category 9 limit and colorant supplier rate; do not assume a generic percentage is appropriate.',
        ],
      },
      {
        heading: 'Prepare the workspace and lye solution',
        paragraphs: [
          'Set a straight silicone loaf mold in a rigid support, level it, and confirm at least 900 mL usable capacity with headroom. Prepare a suitable scale, heat-rated lye-compatible vessel, stainless-steel pot, thermometer, immersion blender, dedicated spoons or spatulas, and protective equipment.',
          'Wear chemical splash goggles, compatible alkali-resistant gloves, long sleeves covering the wrists, long trousers, and closed shoes. Work with ventilation, away from children, pets, food, and interruptions. Follow the current sodium hydroxide safety data sheet. Do not use aluminum or household glass for lye solution.',
        ],
        images: [seaGlassSpoonSwirlImages.workspace, seaGlassSpoonSwirlImages.lye],
        steps: [
          'Weigh the freshly validated distilled-water amount into a stable, heat-rated, lye-compatible vessel. Weigh sodium hydroxide separately in a dry compatible cup.',
          'Slowly add sodium hydroxide to the water while stirring gently. Never pour water onto dry lye. Keep your face away from dust and mist, and let the solution cool in a secure, ventilated place. Do not seal it airtight while hot.',
          'Follow the product safety data sheet. For skin exposure, flush immediately with plenty of water; do not neutralize skin with vinegar. Eye exposure needs immediate irrigation and urgent medical assistance.',
        ],
      },
      {
        heading: 'Melt the oils and prepare the aqua color',
        paragraphs: [
          'Set aside exactly 4 g from the 400 g olive oil for the mica slurry. Put the remaining olive oil and all 100 g coconut oil into the main pot. The reserved oil remains part of the base-oil total.',
        ],
        images: [seaGlassSpoonSwirlImages.blending],
        steps: [
          'Gently melt the coconut oil completely, then remove the pot from heat and mix in the olive oil.',
          'Disperse 0.5 g aqua mica smoothly into the reserved 4 g olive oil. Avoid raising powder dust and use a colorant labeled for cold-process rinse-off soap.',
          'Let the oils and lye solution approach roughly 35–40°C (95–104°F), keeping the coconut oil fully liquid. They do not need to match exactly.',
          'Weigh the documented lavender fragrance into a compatible cup and set it within reach. Confirm the exact product and permitted use rate before the batch begins.',
        ],
      },
      {
        heading: 'Emulsify and scent the batter',
        paragraphs: [
          'With the immersion blender switched off, slowly add the cooled lye solution to the oils. Tilt the blender to release trapped air, keep the bell submerged, and alternate short pulses with hand stirring. Stop when the mixture is uniform and stable with no oily streaks.',
        ],
        steps: [
          'If the batter separates after a brief pause, stir and pulse a little more until it remains evenly emulsified.',
          'Hand-stir in the validated fragrance amount only if the exact product and current permitted use rate have been confirmed.',
          'Stop blending while the batter is still pourable. Thick batter can make stiff lumps instead of settled spoon patches.',
        ],
      },
      {
        heading: 'Create the broad sea-glass spoon pattern',
        paragraphs: [
          'Divide the emulsified batter approximately 60% ivory and 40% aqua, then stir the full mica slurry into the smaller portion. Keep separate spoons or spatulas for the colors so the ivory stays light.',
        ],
        images: [seaGlassSpoonSwirlImages.designGuide],
        steps: [
          'Let both portions thicken slightly until they resemble soft pouring custard and leave a light mound briefly. They should still slide from a spoon.',
          'Place a spoonful of ivory into the supported mold, then add a spoonful of aqua beside it and partly over it.',
          'Continue alternating offset spoonfuls along the loaf. Lower each spoon close to the batter to avoid splashing and aim for broad patches rather than precise layers.',
          'Tap the supported mold gently, fill visible corners, and smooth the top. Do not whisk or use a hanger tool; the spoon placements create this design.',
        ],
        bullets: [
          'If large air gaps appear, the batter may be too stiff or the mold may need gentle settling. Work sooner next time; do not add extra water to thin it.',
          'The visual guide shows the later cutting stage too. Keep the fresh soap in its supported mold until it is firm enough to unmold safely.',
        ],
      },
      {
        heading: 'Set, cut, and cure the bars patiently',
        paragraphs: [
          'Leave the loaf level in a secure place with a loose rigid cover that does not touch the batter. Avoid heavy insulation in a warm room and do not use an oven or heating pad. Watch for overheating, swelling, or cracking and let the loaf cool safely if needed.',
        ],
        steps: [
          'Start checking after 48–72 hours, but do not unmold by the clock if the loaf remains soft or sticky. This olive-rich formula may need longer to release cleanly.',
          'Keep gloves on while handling fresh soap. Support the loaf as you peel back the silicone mold; cut only when it holds its shape.',
          'Mark slices about 2–2.5 cm thick and use a smooth, non-serrated cutter on a stable surface. If the loaf smears or dents, stop and wait.',
          'Cure bars spaced apart on a nonreactive surface in a dry, airy place away from direct sun and heaters. Plan 6–8 weeks or longer as a cautious starting schedule, not a tested endpoint.',
        ],
        bullets: [
          'Keep a batch record with actual weights, ingredient lots, NaOH purity, temperatures, making date, and cure observations.',
          'Unexplained leaking liquid, oily pockets, crystals, separation, or uncertain weights require isolating the batch and getting experienced assessment. Cure time alone does not correct excess lye.',
          'Use a draining dish so a cured bar can dry between uses. No therapeutic or sensitive-skin claims are made for this recipe.',
        ],
      },
      {
        heading: 'Troubleshoot the first spoon swirl',
        paragraphs: [
          'Working time and the finished pattern depend on the actual fragrance, temperatures, stable emulsion, and how much the batter was blended. Record what happened before changing a future batch.',
        ],
        table: {
          caption: 'Common sea-glass spoon-swirl observations',
          headers: ['Observation', 'What to review'],
          rows: [
            ['Large air gaps between spoonfuls', 'The batter may have been too stiff or not settled enough; work sooner and tap the supported mold gently.'],
            ['Colors blend into one shade', 'Use less stirring after coloring and keep the ivory and aqua portions distinct.'],
            ['Loaf remains soft after a few days', 'Allow more setting time; review weights and process conditions if softness persists unusually.'],
            ['Batter thickens quickly', 'Avoid excess blending, keep coconut oil fully melted, and verify the exact fragrance behavior.'],
            ['Early lather seems low', 'Allow an appropriate cure and assess a trial bar; water hardness and use also affect lather.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 400 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 4 g from the total for the aqua mica slurry.', amazonLink: 'https://link.amazon/B05XVs4dh' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: 'regular 76 degree coconut oil for soap making', note: 'Use regular coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 68.68 g reference', searchTerm: 'sodium hydroxide beads for soap making', note: 'Reference assumes 100% purity; verify and recalculate before making.', amazonLink: 'https://link.amazon/B0auKg6My' },
      { id: 'distilled-water', name: 'Distilled water · 164.89 g reference', searchTerm: 'distilled water for cold process soap making', note: 'Revalidate the complete formula before making.' },
      { id: 'lavender-fragrance-oil', name: 'Lavender fragrance oil · 15.94 g reference', searchTerm: 'lavender fragrance oil for cold process soap making', note: 'Confirm exact product identity, current directions, and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
      { id: 'aqua-mica', name: 'Aqua mica · 0.5 g', searchTerm: 'aqua mica for cold process soap colorant', note: 'Disperse in 4 g olive oil already included in the formula; follow supplier limits.', amazonLink: 'https://link.amazon/B0evx9jDG' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Suitable digital gram scale', searchTerm: 'reliable digital gram scale for soap making' },
      { id: 'chemical-splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles for sodium hydroxide handling' },
      { id: 'chemical-gloves', name: 'Compatible alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide soap making', amazonLink: 'https://link.amazon/B03TSUJhI' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, and closed shoes', searchTerm: 'protective clothing for soap making sodium hydroxide' },
      { id: 'lye-pitcher', name: 'Heat-rated, lye-compatible vessel', searchTerm: 'heat resistant polypropylene lye pitcher soap making', amazonLink: 'https://link.amazon/B0cE7Qk6r' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'spoons-and-spatulas', name: 'Separate spoons or spatulas for each color', searchTerm: 'soap making silicone spoons spatulas set' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · at least 900 mL', searchTerm: 'supported silicone soap loaf mold', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'soap-cutter', name: 'Smooth soap cutter or non-serrated blade', searchTerm: 'soap loaf cutter for handmade soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
    ],
  },
  {
    slug: 'violet-trio-two-oil-lavender-soap-recipe',
    title: 'Violet Trio Two-Oil Lavender Soap Recipe',
    seoTitle: 'Violet Trio Cold Process Soap Recipe | SoapSpice',
    seoDescription: 'Make a three-layer violet, lilac, and ivory cold-process soap with olive oil, coconut oil, lavender fragrance, guide weights, safety notes, and illustrated steps.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Create three clean horizontal layers of deep violet, lilac, and natural ivory with a two-oil olive and coconut base, lavender fragrance, and a careful beginner-friendly pour.',
    publishedAt: '2026-12-13',
    author: 'SoapSpice',
    image: violetTrioImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars, depending on slice thickness and trimming',
      oilWeight: '500 g',
      superfat: '5%',
      cure: 'Plan 6–8 weeks or longer, then assess the cured batch',
      scent: 'Lavender fragrance oil · 15.94 g guide reference',
      validationNote: 'The supplied guide records 68.68 g NaOH and 164.89 g distilled water for 400 g olive oil and 100 g regular 76° coconut oil at 5% superfat, plus 15.94 g of the documented lavender fragrance. The NaOH reference assumes 100% purity and the guide’s SAP values. Confirm the exact oil variants, current supplier SAP data, NaOH purity, and the fragrance’s current IFRA Category 9 limit; then validate the complete formula in the SoapSpice calculator before making. This is a planning reference, not a certified or physically tested batch.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '400 g', oilShare: '80%', note: 'Reserve 8 g from this total for the two color dispersions; it is not extra oil.', amazonLink: 'https://link.amazon/B05XVs4dh' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%', note: 'Use regular 76° coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
        { name: 'Sodium hydroxide (NaOH)', amount: '68.68 g', note: 'Guide reference at 5% superfat; assumes 100% purity. Recalculate for actual materials.', amazonLink: 'https://link.amazon/B0auKg6My' },
        { name: 'Distilled water', amount: '164.89 g', note: 'Guide reference using the SoapSpice liquid estimate; revalidate if any formula input changes.', amazonSearchTerm: 'distilled water for cold process soap making' },
        { name: 'Lavender fragrance oil', amount: '15.94 g', note: 'Use only after checking the exact product’s current supplier directions and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
        { name: 'Violet mica', amount: '0.5 g', note: 'Disperse in 4 g of olive oil already included in the formula; follow the colorant supplier’s rate.', amazonLink: 'https://link.amazon/B0evx9jDG' },
        { name: 'Lilac mica', amount: '0.2 g', note: 'Disperse in the other 4 g of olive oil already included in the formula; follow the colorant supplier’s rate.', amazonLink: 'https://link.amazon/B0evx9jDG' },
      ],
      notes: [
        'The base oils total 500 g: 400 g olive oil and 100 g regular 76° coconut oil. Do not substitute fractionated coconut oil or add a third base oil without recalculating.',
        'The 8 g of olive oil used for the color slurries is taken from the 400 g total: use 4 g for violet mica and 4 g for lilac mica.',
        'The listed NaOH assumes 100% purity and the guide’s oil SAP references. Confirm supplier data and actual NaOH purity, then validate the full formula in the calculator before weighing.',
        'The fragrance amount is tied to the documented lavender product. Verify product identity, current cold-process guidance, and the IFRA Category 9 maximum before use; do not substitute another fragrance at the same weight.',
        'The mica amounts are color starting points, not guaranteed shades. Follow the exact colorant supplier’s permitted rate for cold-process rinse-off soap.',
        'Pattern, working time, unmolding, and lather vary with actual materials and process conditions. The supplied images illustrate the intended method and appearance.',
      ],
    },
    body: [
      {
        heading: 'A beginner three-layer lavender soap',
        paragraphs: [
          'Violet Trio uses a simple two-oil base and separates the soap batter into deep violet, lilac, and natural ivory. The design is made with three horizontal pours rather than a complex swirl, so the main skill is waiting for each layer to support the next while keeping the remaining batter fluid.',
          'This olive-rich formula can take longer to firm and unmold. The finished bars in the guide are a visual reference; your colors, layer edges, scent, and lather can differ.',
        ],
      },
      {
        heading: 'Review the complete 500 g formula',
        paragraphs: [
          'The guide specifies 400 g olive oil and 100 g regular 76° coconut oil. It records 68.68 g sodium hydroxide at 5% superfat, 164.89 g distilled water, and 15.94 g of its documented lavender fragrance. Add 0.5 g violet mica and 0.2 g lilac mica, each dispersed in 4 g olive oil reserved from the 400 g total.',
          'These are guide reference amounts, not a substitute for a fresh calculation. The NaOH figure assumes 100% purity and specific SAP references. Verify the exact oil variants and supplier SAP information, check actual NaOH purity, and validate the complete formula in the calculator before making. Recalculate if any input changes.',
        ],
        table: {
          caption: 'Guide reference amounts for one loaf',
          headers: ['Ingredient', 'Amount', 'Use'],
          rows: [
            ['Olive oil', '400 g', 'Base oil; reserve 8 g total for both mica slurries.'],
            ['Coconut oil (76°)', '100 g', 'Base oil; use regular coconut oil, not fractionated.'],
            ['Sodium hydroxide (NaOH)', '68.68 g', 'Guide reference only; assumes 100% purity and must be recalculated.'],
            ['Distilled water', '164.89 g', 'Guide reference; validate the complete formula before making.'],
            ['Lavender fragrance oil', '15.94 g', 'Use only after checking the exact product’s current guidance and permitted rate.'],
            ['Violet mica', '0.5 g', 'Disperse in 4 g of the olive oil already counted above.'],
            ['Lilac mica', '0.2 g', 'Disperse in the other 4 g of the olive oil already counted above.'],
          ],
        },
        bullets: [
          'Weigh every ingredient by mass on suitable, checked scales; do not use cups or spoons.',
          'Check that the selected oils, units, superfat, and fragrance inputs match your intended batch before validating.',
          'Confirm the exact fragrance’s current IFRA Category 9 limit and the mica supplier’s permitted rate; the calculator is not a compliance certificate.',
        ],
      },
      {
        heading: 'Prepare a safe workspace and lye solution',
        paragraphs: [
          'Set a straight silicone loaf mold in a rigid support, level it, and confirm at least 900 mL usable capacity with headroom. Gather a suitable gram scale, heat-rated lye-compatible vessel, stainless-steel pot, thermometer, immersion blender, dedicated spoons or spatulas, and protective equipment.',
          'Wear chemical splash goggles, compatible alkali-resistant gloves, long sleeves covering the wrists, long trousers, and closed shoes. Work with ventilation, away from children, pets, food, and interruptions. Follow the current sodium hydroxide safety data sheet. Do not use aluminum or household glass for lye solution.',
        ],
        images: [violetTrioImages.workspace],
        steps: [
          'Weigh the freshly validated distilled-water amount into a stable, heat-rated, lye-compatible vessel. Weigh sodium hydroxide separately in a dry compatible cup.',
          'Slowly add sodium hydroxide to the water while stirring gently. Never pour water onto dry lye. Keep your face away from dust and mist, and let the solution cool in a secure, ventilated place. Do not seal it airtight while hot.',
          'Follow the product safety data sheet. For skin exposure, flush immediately with plenty of water; do not neutralize skin with vinegar. Eye exposure needs immediate irrigation and urgent medical assistance.',
        ],
      },
      {
        heading: 'Melt the oils and prepare both colors',
        paragraphs: [
          'Measure 8 g from the 400 g olive oil and divide it into two 4 g portions for the mica dispersions. Add the remaining 392 g olive oil and all 100 g coconut oil to the main pot; the reserved oil is already counted in the 500 g oil total.',
        ],
        images: [violetTrioImages.blending],
        steps: [
          'Gently melt the coconut oil completely, remove it from the heat, and add the main olive oil.',
          'Disperse the violet mica in one 4 g portion of reserved olive oil and the lilac mica in the other 4 g portion. Avoid raising powder dust and use colorants approved for cold-process rinse-off soap.',
          'Let the oils and lye solution approach roughly 35–40°C (95–104°F), keeping the coconut oil fully liquid. The temperatures do not need to match exactly.',
          'Measure the documented lavender fragrance into a compatible cup. Confirm the exact product’s current cold-process directions and permitted use rate before continuing.',
        ],
      },
      {
        heading: 'Emulsify, scent, and divide the batter',
        paragraphs: [
          'With the immersion blender switched off, slowly add the cooled lye solution to the oils. Tilt the blender to release trapped air, keep the bell submerged, and alternate short pulses with hand stirring. Stop when the batter is uniform and stable with no oily streaks.',
        ],
        steps: [
          'If the batter separates after a brief pause, stir and pulse a little more until it remains evenly emulsified.',
          'Hand-stir in the verified lavender fragrance amount. Do not add a substitute fragrance at the same weight without checking its own supplier guidance and limit.',
          'Divide the batter into three approximately equal portions, about 247.2 g each before the mica dispersions. Stir violet into the first portion, lilac into the second, and leave the third natural ivory.',
          'Keep the waiting portions gently stirred. Stop blending while the batter remains pourable; thick batter can prevent neat layers.',
        ],
      },
      {
        heading: 'Pour the violet, lilac, and ivory layers',
        paragraphs: [
          'Pour the violet portion first into the level supported mold. Let its surface begin to support the next layer without forming a hard crust. A tiny test dab of lilac near the surface can help you judge whether it is ready to hold the middle layer.',
        ],
        images: [violetTrioImages.layerGuide],
        steps: [
          'Pour the violet layer and settle it gently. Keep the lilac and ivory portions fluid with occasional hand stirring.',
          'When the first layer supports a small test dab, pour lilac slowly over the back of a wide spatula held close to the surface.',
          'Let the lilac layer support a tiny dab of ivory, then pour the ivory over the back of the spatula to finish.',
          'Use all of the final portion and smooth lightly. Avoid deep top decoration, heavy tapping, or poking through the layers.',
        ],
        bullets: [
          'The high-olive batter may take time to thicken. Judge the layer support by the batter rather than following a fixed number of minutes.',
          'If the final portion becomes too thick, spoon it gently rather than dropping heavy lumps from a height. A two-layer design is a simpler next attempt.',
          'The cutting panel shows a later, firm loaf. Keep the fresh soap in its supported mold until it is ready to unmold.',
        ],
      },
      {
        heading: 'Set, cut, and cure patiently',
        paragraphs: [
          'Leave the loaf level in a secure place with a loose rigid cover that does not touch the batter. Avoid heavy insulation in warm rooms, and do not use an oven or heating pad. Monitor for overheating, swelling, or cracking and allow it to cool safely if needed.',
        ],
        steps: [
          'Start checking after 48–72 hours, but do not unmold by the clock if the loaf remains soft or sticky. This olive-rich formula may need longer to release cleanly.',
          'Keep gloves on while handling fresh soap. Support the loaf as you peel back the silicone mold, and cut only once it holds its shape.',
          'Mark slices about 2–2.5 cm thick and use a smooth, non-serrated cutter on a stable surface. If the loaf smears or dents, stop and wait.',
          'Cure bars spaced apart on a nonreactive surface in a dry, airy place away from direct sun and heaters. Plan 6–8 weeks or longer as a cautious starting schedule, not a tested endpoint.',
        ],
        bullets: [
          'Keep a batch record with actual weights, ingredient lots, NaOH purity, temperatures, making date, and cure observations.',
          'Unexplained leaking liquid, oily pockets, crystals, separation, or uncertain weights require isolating the batch and seeking experienced assessment. Cure time alone does not correct excess lye.',
          'Use a draining dish so a cured bar can dry between uses. No therapeutic or sensitive-skin claims are made for this recipe.',
        ],
      },
      {
        heading: 'Troubleshoot the first layered batch',
        paragraphs: [
          'The time between pours depends on the actual fragrance, temperatures, stable emulsion, and how much the batter was blended. Record what happened before changing a later batch.',
        ],
        table: {
          caption: 'Common three-layer soap observations',
          headers: ['Observation', 'What to review'],
          rows: [
            ['The next layer sinks', 'The lower layer may not have supported it yet; use a tiny test dab and allow more time without letting a hard crust form.'],
            ['Layers break or separate', 'Keep the surfaces fresh enough to contact and pour slowly over a spatula close to the batter.'],
            ['A waiting portion gets too thick', 'Reduce excess blending and keep waiting batter gently stirred; try the simpler two-layer version next time.'],
            ['Loaf remains soft after a few days', 'Allow more setting time; review weights and process conditions if softness persists unusually.'],
            ['Early lather seems low', 'Allow an appropriate cure and assess a trial bar; water hardness and use also affect lather.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 400 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 8 g from this total, split into two 4 g color dispersions.', amazonLink: 'https://link.amazon/B05XVs4dh' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: 'regular 76 degree coconut oil for soap making', note: 'Use regular coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 68.68 g reference', searchTerm: 'sodium hydroxide beads for soap making', note: 'Reference assumes 100% purity; verify and recalculate before making.', amazonLink: 'https://link.amazon/B0auKg6My' },
      { id: 'distilled-water', name: 'Distilled water · 164.89 g reference', searchTerm: 'distilled water for cold process soap making', note: 'Revalidate the complete formula before making.' },
      { id: 'lavender-fragrance-oil', name: 'Lavender fragrance oil · 15.94 g reference', searchTerm: 'lavender fragrance oil for cold process soap making', note: 'Confirm exact product identity, current directions, and IFRA Category 9 limit.', amazonLink: 'https://link.amazon/B02mN4Vg5' },
      { id: 'violet-mica', name: 'Violet mica · 0.5 g', searchTerm: 'violet mica for cold process soap colorant', note: 'Disperse in 4 g olive oil already included in the formula; follow supplier limits.', amazonLink: 'https://link.amazon/B0evx9jDG' },
      { id: 'lilac-mica', name: 'Lilac mica · 0.2 g', searchTerm: 'lilac mica for cold process soap colorant', note: 'Disperse in the other 4 g olive oil already included in the formula; follow supplier limits.', amazonLink: 'https://link.amazon/B0evx9jDG' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Suitable digital gram scale', searchTerm: 'reliable digital gram scale for soap making' },
      { id: 'precision-scale', name: 'Precision scale for small mica weights', searchTerm: '0.01g precision scale for soap making mica' },
      { id: 'chemical-splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles for sodium hydroxide handling' },
      { id: 'chemical-gloves', name: 'Compatible alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide soap making', amazonLink: 'https://link.amazon/B03TSUJhI' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, and closed shoes', searchTerm: 'protective clothing for soap making sodium hydroxide' },
      { id: 'lye-pitcher', name: 'Heat-rated, lye-compatible vessel', searchTerm: 'heat resistant polypropylene lye pitcher soap making', amazonLink: 'https://link.amazon/B0cE7Qk6r' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · at least 900 mL', searchTerm: 'supported silicone soap loaf mold', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'soap-cutter', name: 'Smooth soap cutter or non-serrated blade', searchTerm: 'soap loaf cutter for handmade soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
    ],
  },
  {
    slug: 'first-light-arch-apricot-sunrise-soap-recipe',
    title: 'First Light Arch Soap Recipe: Apricot Sunrise Bars',
    seoTitle: 'First Light Arch Cold Process Soap Recipe | SoapSpice',
    seoDescription: 'Make unscented apricot cold-process soap with a cream sunrise insert. Follow separate batch weights, mold setup, safe pouring, cutting, and curing steps.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Build a cream half-round sunrise into apricot soap with two separate unscented batches: mold the insert first, then anchor it inside the fresh loaf.',
    publishedAt: '2026-12-17',
    author: 'SoapSpice',
    image: firstLightArchImages.cover,
    recipeDetails: {
      yield: 'About 7–8 body-loaf bars, plus any surplus insert batter',
      oilWeight: '100 g insert batch + 500 g body batch',
      superfat: '5% for each separately calculated batch',
      cure: 'Plan 4–6 weeks from the main pour, or longer if needed',
      scent: 'Unscented; no fragrance or essential oil',
      formulaCaption: 'Separate batches: cream insert first / apricot body second',
      validationNote: 'The supplied guide lists 13.90 g NaOH and 32.13 g water for the 100 g insert batch, and 69.52 g NaOH and 160.63 g water for the 500 g body batch, each at 5% superfat. These references match SoapSpice’s current calculator logic and listed SAP values, assuming 100% NaOH purity. Supplier SAP entries still require review: confirm the exact oil variants, supplier data, and actual NaOH purity, then validate each complete batch separately before making. Never combine the two lye amounts or water amounts. This is a planning recipe, not a certified or physically batch-tested formula.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '45.00 g / 225.00 g', oilShare: '45% / 45%', note: 'Insert / body. Reserve 5.00 g from the body batch for the mica slurry; put the other 220.00 g in the body pot.', amazonLink: 'https://link.amazon/B05XVs4dh' },
        { name: 'Palm oil (fruit oil)', amount: '30.00 g / 150.00 g', oilShare: '30% / 30%', note: 'Insert / body. Do not substitute palm kernel oil or shortening.', amazonLink: 'https://link.amazon/B0dSC1T4M' },
        { name: 'Coconut oil (76°)', amount: '20.00 g / 100.00 g', oilShare: '20% / 20%', note: 'Insert / body. Use regular 76-degree coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
        { name: 'Castor oil', amount: '5.00 g / 25.00 g', oilShare: '5% / 5%', note: 'Insert / body.', amazonSearchTerm: 'pure castor oil for cold process soap making' },
        { name: 'Sodium hydroxide (NaOH)', amount: '13.90 g / 69.52 g reference', note: 'Insert / body at 5% superfat. Reference assumes 100% purity; recalculate and validate separately.', amazonLink: 'https://link.amazon/B0auKg6My' },
        { name: 'Distilled water', amount: '32.13 g / 160.63 g reference', note: 'Insert / body; use distilled water and revalidate each complete batch.', amazonSearchTerm: 'distilled water for cold process soap making' },
        { name: 'Apricot mica', amount: '0 g / 0.50 g starting shade', note: 'Insert / body. Disperse in 5.00 g olive oil reserved from the body batch; follow the colorant supplier’s rinse-off rate.', amazonLink: 'https://link.amazon/B0evx9jDG' },
      ],
      notes: [
        'The insert and body formulas are separate. Make the insert with its own 100 g oil total, NaOH, and water; make the body with its own 500 g oil total, NaOH, and water. Never combine lye or water amounts across the two sessions.',
        'Each batch uses olive oil 45%, palm fruit oil 30%, regular 76° coconut oil 20%, and castor oil 5%. Confirm the exact oil identity and supplier SAP data before recalculating.',
        'The NaOH references assume 100% purity. Use the actual material purity in a fresh calculation; do not adjust lye by eye.',
        'The body’s 5 g olive-oil color slurry is part of its 225 g olive-oil amount. Add 220 g to the main pot and return the complete slurry; do not add extra oil.',
        'Use only a cosmetic colorant suitable for cold-process rinse-off soap and stay within its supplier rate. The cream insert is uncolored.',
        'This is an unscented edition. Do not add citrus oil, fragrance, essential oil, food coloring, glitter, or botanicals without a fresh formula and suitability review.',
      ],
    },
    body: [
      {
        heading: 'Plan two sessions, not one combined batch',
        paragraphs: [
          'First Light Arch creates a solid cream half-round insert that rises from the bottom edge of each apricot-colored bar. Make a small, unscented insert batch in its own half-round channel. Once the rod is firm enough to handle, make a separate unscented body batch and anchor the rod along the bottom of the loaf mold.',
          'This is an intermediate design because the insert must release intact and stay centered while the body batter is poured. Practice a plain batch first. The guide estimates about 30–45 minutes for the insert and 45–60 minutes for the body, plus setting and curing time; actual timing varies.',
          'The formula table lists the insert amounts first and the body amounts second. Keep two batch records and weigh each column independently. The extra insert batter goes into a small spare mold; use only one continuous rod in the main loaf.',
        ],
        table: {
          caption: 'Ingredient weights: insert batch first / body batch second',
          headers: ['Ingredient', 'Insert · 100 g oils', 'Body · 500 g oils', 'Use'],
          rows: [
            ['Olive oil', '45.00 g', '225.00 g', 'Reserve 5.00 g from body olive oil for mica.'],
            ['Palm oil (fruit oil)', '30.00 g', '150.00 g', 'Use palm fruit oil, not palm kernel or shortening.'],
            ['Coconut oil (76°)', '20.00 g', '100.00 g', 'Regular coconut oil; not fractionated.'],
            ['Castor oil', '5.00 g', '25.00 g', 'Complete each oil blend to 100% of its batch.'],
            ['Total oils', '100.00 g', '500.00 g', 'Two separate batches.'],
            ['Sodium hydroxide (NaOH)', '13.90 g reference', '69.52 g reference', '5% superfat; assumes 100% purity. Recalculate each batch.'],
            ['Distilled water', '32.13 g reference', '160.63 g reference', 'Separate water amount for each lye solution.'],
            ['Apricot mica', 'None', '0.50 g starting shade', 'Disperse body mica in 5.00 g reserved olive oil.'],
            ['Fragrance / essential oil', 'None', 'None', 'This edition is unscented.'],
          ],
        },
      },
      {
        heading: 'Prepare compatible molds and full protective gear',
        paragraphs: [
          'Use a straight silicone loaf mold in a rigid support with at least 1 litre usable capacity and headroom. The guide suggests an inside size near 18 × 7 × 8 cm, but check the actual volume and dimensions before batching. Level the mold.',
          'For the insert, use a dedicated soap-compatible silicone half-round trough about 3 cm across, 1.5 cm deep, and 18 cm long. Support it so it cannot roll or spread. Have a small spare cavity ready for excess insert or body batter; never force excess into a full mold.',
          'Wear chemical splash goggles, compatible alkali-resistant gloves, sleeves covering the wrists, long trousers, and closed shoes. Ventilate and keep children, pets, food, and interruptions away. Keep protective gear on during raw-soap handling and cleanup.',
        ],
        images: [firstLightArchImages.workspace],
        bullets: [
          'Use a stable gram scale and a precision scale for small mica weights; check scale performance, not only displayed resolution.',
          'Use heat-rated, lye-compatible polypropylene or stainless steel for the solution. Do not use aluminum or household glass.',
          'Keep dedicated soapmaking tools separate from food equipment, and follow each tool and chemical manufacturer’s compatibility guidance.',
        ],
      },
      {
        heading: 'Repeat the safe mixing routine for each batch',
        paragraphs: [
          'Make the insert and body as two independent cold-process batches. Do not combine their NaOH, water, or oil weights. For each session, use only the freshly validated amounts in its column.',
        ],
        images: [firstLightArchImages.mixingRoutine],
        steps: [
          'Weigh that batch’s distilled water into a stable compatible vessel. Weigh its sodium hydroxide separately into a dry compatible cup.',
          'Slowly add sodium hydroxide to the water while stirring gently—never water onto dry NaOH. Avoid dust and mist, keep your face back, and let the solution cool securely. Do not seal a hot lye pitcher airtight.',
          'Fully melt and mix the palm oil before weighing. Melt the hard oils, combine them with that batch’s other oils, and aim for both the oils and lye solution to be near 38–43°C (100–110°F), with all hard fats liquid.',
          'With the blender off, add the lye solution to the oils. Release trapped air from the blender bell and keep it submerged. Alternate short pulses with stirring until no oily streaks remain and the emulsion stays uniform after a pause.',
          'Do not treat thickening from cooling fats alone as proof of a stable emulsion. If the mixture separates, pause and continue gentle stirring and short submerged pulses until it is uniform.',
        ],
      },
      {
        heading: 'Session A: pour and release the cream insert',
        paragraphs: [
          'Use only the insert-batch column. Leave this batter uncolored and unscented so it forms the natural cream sunrise. The trough’s open flat face becomes the underside of the finished half-round rod.',
        ],
        images: [firstLightArchImages.insertMold],
        steps: [
          'At light trace, pour the 100 g oil insert batter into the supported half-round channel. Smooth the open top flat without mounding it above the rim.',
          'Pour leftover insert batter into the spare mold; do not force it into the channel. Keep the trough level and protected while it sets.',
          'Start checking for release after 24–48 hours, but allow longer if the insert remains soft. With gloves on, peel the flexible silicone away only when the rod holds its shape without bending, denting, or tearing.',
          'Trim one continuous half-cylinder to about 17.5 cm for an 18 cm loaf mold, with square ends. Dry-fit it flat-side down and dome up, centered along the mold floor with apricot space on both sides.',
          'Make the body only when the insert is firm enough to handle. Keep it clean and protected while waiting; test the fit and contact rather than assuming a dusty or fully cured insert will bond.',
        ],
      },
      {
        heading: 'Session B: anchor the arch and pour the apricot body',
        paragraphs: [
          'Make the body with its own freshly validated 500 g oil batch. Keep the batter fluid and light. The insert must sit on the mold floor as a solid half-disc, not float above a thick base or form a hollow U.',
        ],
        images: [firstLightArchImages.archPlacement],
        steps: [
          'Reserve 5.00 g from the body batch’s 225.00 g olive oil. Disperse 0.50 g apricot mica in that reserved portion, then add the full slurry to the stable body emulsion and hand-stir until uniform. The remaining 220.00 g olive oil goes into the main pot. Add no extra oil.',
          'Spread only a very thin film of fresh apricot batter along the mold floor centerline. Set the firm cream rod flat-side down, curved dome up, with equal space at both sides.',
          'Spoon a little body batter gently along each side to anchor the rod. Hold it steady with a silicone spatula if needed. If it rolls or lifts, stop and reseat it before the mold is full.',
          'Pour the remaining body batter low over a broad spatula, alternating sides until the insert is covered. Fill evenly, tap only gently, stop below the rim, and put any extra in the spare cavity.',
          'Leave the loaf level with a loose cover that does not touch the batter. Avoid heavy insulation in a warm room and do not force gel in an oven. If it swells or cracks from heat, remove insulation safely and let it cool.',
        ],
      },
      {
        heading: 'Unmold, cut, and cure before assessing',
        paragraphs: [
          'Check for clean release after about 24–48 hours, but wait longer if the loaf smears, dents, or remains soft. Keep gloves on while handling fresh soap. Support the loaf as you release it from the mold.',
        ],
        images: [firstLightArchImages.fillAndCut, firstLightArchImages.curing],
        steps: [
          'When firm, cut crosswise into slices about 2–2.5 cm thick using a smooth cutter or wire on a stable surface. An 18 cm loaf may yield roughly 7–8 slices before trimming.',
          'Look for the cream sunrise rising from the bottom edge on each cut face. If the insert separates or pulls out, keep the trial for assessment and revise contact and anchoring before another batch.',
          'Cure the bars for at least 4–6 weeks from the main pour, or longer if needed. Space them apart on a nonreactive surface in a dry, airy room away from direct sun and heaters; turn periodically if airflow underneath is restricted.',
          'Record actual weights, ingredient lots, NaOH purity, temperatures, and dates. Cure helps a correctly made bar lose water and develop structure; it cannot correct excess lye or separation.',
          'Assess the fully cured batch before gifting. Isolate soap with unexplained liquid pockets, leakage, crystals, or oily separation and seek experienced assessment; do not use or gift questionable bars.',
        ],
        bullets: [
          'Keep the cream insert visible when wrapping with a narrow breathable paper band, and identify ingredients accurately.',
          'Store finished bars dry and use a draining dish between uses.',
          'Firmness or pH strips alone do not certify safety. This article makes no therapeutic or sensitive-skin claims.',
        ],
      },
      {
        heading: 'Troubleshoot the arch design',
        paragraphs: [
          'Keep the design simple: one uncolored insert, one apricot body, no scent, no glitter, and no decorative top. The sunrise effect comes from the half-round mold and how the insert is placed.',
        ],
        table: {
          caption: 'Common observations and what to review',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['The sunrise floats', 'Use only a thin anchoring smear and seat the insert flat-side down on the mold floor.'],
            ['The rod rolls or shifts', 'Check the flat face and mold level; support both sides gently with fresh body batter.'],
            ['Gaps form around the insert', 'Keep body batter fluid and pour low along both sides to reduce trapped air.'],
            ['The insert tears during release', 'Allow more setting time and peel silicone gently; do not force a soft rod.'],
            ['The cream insert detaches', 'Review cleanliness, age, contact, and handling; trial the bond before gifting or sale.'],
            ['Apricot is too pale or dark', 'Test the mica and oil color, and stay within the supplier’s permitted rate.'],
            ['The loaf is soft or looks suspect', 'Wait if it is simply setting; isolate it for assessment if leaking or separated.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 45 g insert / 225 g body', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 5 g from the body amount for the mica slurry.', amazonLink: 'https://link.amazon/B05XVs4dh' },
      { id: 'palm-oil', name: 'Palm oil (fruit oil) · 30 g / 150 g', searchTerm: 'palm fruit oil for cold process soap making', note: 'Not palm kernel oil or shortening.', amazonLink: 'https://link.amazon/B0dSC1T4M' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 20 g / 100 g', searchTerm: 'regular 76 degree coconut oil for soap making', note: 'Not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
      { id: 'castor-oil', name: 'Castor oil · 5 g / 25 g', searchTerm: 'pure castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 13.90 g / 69.52 g reference', searchTerm: 'sodium hydroxide beads for soap making', note: 'Guide reference assumes 100% purity; recalculate and validate each batch.', amazonLink: 'https://link.amazon/B0auKg6My' },
      { id: 'distilled-water', name: 'Distilled water · 32.13 g / 160.63 g reference', searchTerm: 'distilled water for cold process soap making', note: 'Use a separate water amount for each batch.' },
      { id: 'apricot-mica', name: 'Apricot mica · 0.50 g for body batch', searchTerm: 'apricot mica for cold process soap colorant', note: 'Disperse in 5 g olive oil already counted in the body formula.', amazonLink: 'https://link.amazon/B0evx9jDG' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Accurate digital gram scale', searchTerm: 'accurate digital gram scale soap making' },
      { id: 'precision-scale', name: 'Precision scale for mica', searchTerm: '0.01 g precision scale for soap making mica' },
      { id: 'chemical-splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide' },
      { id: 'chemical-gloves', name: 'Alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide soap making', amazonLink: 'https://link.amazon/B03TSUJhI' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, and closed shoes', searchTerm: 'protective clothing for soap making sodium hydroxide' },
      { id: 'lye-pitcher', name: 'Heat-rated lye-compatible pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making', amazonLink: 'https://link.amazon/B0cE7Qk6r' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel soap making pot' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · 1 L or larger', searchTerm: 'supported silicone loaf mold cold process soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'half-round-insert-mold', name: 'Supported half-round silicone insert channel', searchTerm: 'half round silicone soap insert mold' },
      { id: 'soap-cutter', name: 'Smooth cutter or soap-cutting wire', searchTerm: 'soap loaf cutter wire for handmade soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'spare-mold', name: 'Small spare cavity mold for extra batter', searchTerm: 'small silicone soap mold cavity' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
    ],
  },
  {
    slug: 'clean-slate-unscented-diagonal-layer-soap-recipe',
    title: 'Clean Slate Soap Recipe: Unscented Diagonal Layers',
    seoTitle: 'Clean Slate Cold-Process Soap Recipe | SoapSpice',
    seoDescription: 'Make a 500 g unscented cold-process soap loaf with a warm-gray diagonal layer. See the formula, safe mixing steps, mold support, cutting, and curing.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Make a quiet two-tone loaf with warm-gray mica batter over natural ivory. A securely tilted mold creates the clean diagonal divide.',
    publishedAt: '2026-12-18',
    author: 'SoapSpice',
    image: cleanSlateImages.cover,
    recipeDetails: {
      yield: 'About 7–8 bars before trimming',
      oilWeight: '500 g oils',
      superfat: '5%',
      cure: '4–6 weeks or longer as needed',
      scent: 'Unscented; no fragrance or essential oil',
      formulaCaption: 'One unscented 500 g oil batch · weigh every amount in grams',
      validationNote: 'SoapSpice’s current calculation code returns 69.51625 g NaOH at 5% superfat and 160.63279 g distilled water, shown rounded as 69.52 g and 160.63 g. The lye amount assumes 100% NaOH purity; source-linked SAP references still need supplier verification. Confirm each exact oil variant and the actual NaOH purity, then recalculate and validate the full formula before making. Water is SoapSpice’s automatic starting estimate. This is a planning recipe, not a physically batch-tested or certified safety assessment.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '225 g', oilShare: '45%', amazonLink: 'https://link.amazon/B05XVs4dh' },
        { name: 'Palm oil (fruit oil)', amount: '150 g', oilShare: '30%', note: 'Use palm fruit oil, not palm kernel oil or shortening.', amazonLink: 'https://link.amazon/B0dSC1T4M' },
        { name: 'Coconut oil (76°)', amount: '100 g', oilShare: '20%', note: 'Use regular 76-degree coconut oil, not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
        { name: 'Castor oil', amount: '25 g', oilShare: '5%', amazonSearchTerm: 'pure castor oil for cold process soap making' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g reference', note: '5% superfat; assumes 100% purity. Recalculate using verified supplier data.', amazonLink: 'https://link.amazon/B0auKg6My' },
        { name: 'Distilled water', amount: '160.63 g reference', note: 'Automatic starting estimate; use distilled water.', amazonSearchTerm: 'distilled water for cold process soap making' },
        { name: 'Warm-gray cosmetic mica', amount: '0.40 g starting shade', note: 'Disperse in 4 g olive oil already included in the total; follow supplier limits for rinse-off soap.', amazonLink: 'https://link.amazon/B0evx9jDG' },
      ],
      notes: [
        'Weigh every ingredient by mass. Use an accurate gram scale; for mica, use a suitable precision scale and confirm its performance rather than relying on display resolution alone.',
        'Reserve 4 g from the 225 g olive oil for the mica dispersion. Put 221 g olive oil in the main pot, then return the full oil-and-mica slurry to the gray portion. Do not add extra oil or water.',
        'Use only cosmetic mica suitable for cold-process rinse-off soap and follow the supplier’s permitted rate. The 0.40 g amount is a starting shade; color strength varies.',
        'This edition is unscented. Do not add fragrance, essential oil, charcoal, food coloring, glitter, botanicals, or other additives without checking suitability and recalculating as needed.',
      ],
    },
    body: [
      {
        heading: 'A simple palette with one controlled diagonal',
        paragraphs: [
          'Clean Slate is a 500 g oil cold-process loaf with natural ivory batter and one warm-gray mica portion. The diagonal comes from pouring the gray batter into a mold secured at a 20–25 degree tilt across its width, allowing the layer to settle, and then carefully returning the mold to level.',
          'Plan about 60–90 minutes of active work, plus variable setting time. The guide estimates roughly 7–8 bars before trimming and recommends a 4–6 week cure, or longer if needed. These are planning estimates, not guarantees for a particular room, mold, or batch.',
          'There is no fragrance, charcoal, insert, divider, or extra oil in this version. The gray is cosmetic mica; the ivory is the natural color of the base. Oil color and mica can change the finished appearance.',
        ],
        table: {
          caption: 'Formula reference for one 500 g oil batch',
          headers: ['Ingredient', 'Weight', 'Share or purpose'],
          rows: [
            ['Olive oil', '225 g', '45% of base oils; reserve 4 g for the mica slurry.'],
            ['Palm oil (fruit oil)', '150 g', '30%; not palm kernel oil.'],
            ['Coconut oil (76°)', '100 g', '20%; not fractionated coconut oil.'],
            ['Castor oil', '25 g', '5% of base oils.'],
            ['Total base oils', '500 g', '100% of oils.'],
            ['Sodium hydroxide (NaOH)', '69.52 g reference', '5% superfat; assumes 100% purity. Recalculate before making.'],
            ['Distilled water', '160.63 g reference', 'SoapSpice automatic starting estimate.'],
            ['Warm-gray cosmetic mica', '0.40 g', 'For the gray portion; follow supplier rinse-off rate.'],
            ['Fragrance / essential oil', '0 g', 'Unscented edition.'],
          ],
        },
      },
      {
        heading: 'Prepare protection, tools, and a stable mold',
        paragraphs: [
          'Wear chemical splash goggles, gloves compatible with the actual alkali, long sleeves, long trousers, and closed-toe shoes. Ventilate the work area and keep children, pets, food, and interruptions away. Follow the sodium hydroxide safety data sheet and the manufacturers’ compatibility instructions for every vessel and piece of protective equipment.',
          'Choose a supported silicone loaf mold with at least 1 litre of usable capacity and headroom; an inside size near 18 × 7 × 8 cm is a planning example, not a requirement. Prepare a small spare cavity for excess batter. Silicone does not need a paper liner.',
          'The mold support must hold its shape and stay in place when the mold is tilted. Secure a rigid wedge under one long side so the mold tilts across its width about 20–25 degrees. Keep the long axis on the work surface; do not lift a short end. Test the empty mold for rolling or sliding before weighing ingredients.',
        ],
        images: [cleanSlateImages.safetyKit],
        bullets: [
          'Use a stable gram scale and a checked precision scale for small mica weights.',
          'Use a heat-rated lye-compatible polypropylene or stainless-steel vessel. Do not use aluminum or household glass.',
          'Have a stainless-steel pot, immersion blender, thermometer, spatulas, two pouring vessels, and a small spare mold ready.',
          'For exposure, flush skin immediately with plenty of water; do not neutralize skin with vinegar. Irrigate eye exposure immediately and seek urgent help. Follow the actual NaOH safety data sheet.',
        ],
      },
      {
        heading: 'Weigh the ingredients and make the lye solution',
        paragraphs: [
          'Set aside 4 g from the olive oil amount for dispersing the mica. Weigh the remaining 221 g olive oil, palm oil, coconut oil, castor oil, distilled water, and sodium hydroxide separately. Record the actual amounts and ingredient lots.',
          'Slowly add the weighed sodium hydroxide to the measured water while stirring gently—never add water onto dry NaOH. Keep your face back, avoid dust and mist, and use a stable compatible vessel. Let the solution cool securely. Do not seal a hot lye pitcher airtight.',
          'If the lye solution splashes, spills, or has an uncertain concentration, stop and follow the product safety sheet. Do not guess at replacement amounts or continue with a questionable solution.',
        ],
        images: [cleanSlateImages.lyeSolution],
      },
      {
        heading: 'Melt the oils and blend to a stable emulsion',
        paragraphs: [
          'Palm oil can separate in its container; fully melt and thoroughly mix the supply before weighing the 150 g portion. Melt the hard oils, then combine them with the olive and castor oils. Aim for both the oils and lye solution to be near 38–43°C (100–110°F), with all hard fats completely liquid.',
          'With the blender off, add the lye solution to the oils. Release trapped air from the blender bell, keep it submerged, and alternate short pulses with hand stirring until the batter is even and remains uniform after a pause. Thickening caused only by cooling fats is not proof of a stable emulsion.',
          'Keep the batter fluid enough to divide and pour. Avoid unnecessary stick-blending, which can make the two portions thicken before the diagonal is formed.',
        ],
        images: [cleanSlateImages.emulsify],
      },
      {
        heading: 'Color one portion and pour the gray layer',
        paragraphs: [
          'Stir 0.40 g warm-gray cosmetic mica into the reserved 4 g olive oil, breaking up clumps. Use mica intended for cold-process rinse-off soap and remain within the supplier’s instructions. This dose is a starting shade, not a guaranteed color match.',
          'Divide the stable emulsified batter roughly in half between two pouring vessels. Scrape the complete mica-and-oil slurry into one portion and hand-stir it evenly gray; leave the other portion uncolored. Bring only the gray portion to medium trace with brief blender pulses if needed. A drizzle should leave a short-lived trail. Keep the ivory portion fluid with gentle stirring.',
          'Recheck the empty mold support, then pour the gray portion into the tilted mold. Keep the batter below the lower rim and leave the mold on its secured wedge while the gray layer firms.',
        ],
        images: [cleanSlateImages.grayPour],
        bullets: [
          'Do not add extra oil or water to thin either portion.',
          'Avoid repeatedly blending both portions; the gray needs to firm while the ivory remains pourable.',
          'Stop if either color separates, becomes grainy, or develops waxy lumps.',
        ],
      },
      {
        heading: 'Wait for the slope to hold, then level the mold',
        paragraphs: [
          'Watch the gray rather than a timer. A light spatula mark should hold and the gray should no longer flow freely before leveling. Temperature, blending, ingredients, and mold conditions change how quickly that happens.',
          'Carefully lower the supported mold until it is level. If the gray flows and loses its slope, restore the tilt and wait longer. Do not proceed just because the surface looks thicker.',
          'Place a tiny dab of ivory close to the gray surface. It should rest on top rather than sink. Do not wait until the gray has become fully hard or dry; a long delay can weaken layer contact. Keep gently stirring the waiting ivory. If it thickens, plan to spoon it over the gray without adding oil or water.',
        ],
        images: [cleanSlateImages.levelGray],
      },
      {
        heading: 'Pour the ivory top without breaking the boundary',
        paragraphs: [
          'Keep the mold level. Pour the ivory batter low onto the back of a broad silicone spatula, moving along the loaf so the batter fans gently over the gray. Avoid punching through the diagonal boundary.',
          'Fill below the rim, smooth the top, and avoid banging or swirling the mold. Put any extra batter in the prepared spare cavity. If the ivory has thickened, spoon it gently into place rather than forcing a heavy stream.',
          'Leave the loaf level in a secure place with a loose cover. Avoid heavy insulation in warm conditions and do not use oven heating for this trial.',
        ],
        images: [cleanSlateImages.ivoryPour],
      },
      {
        heading: 'Unmold, cut, and cure before assessing',
        paragraphs: [
          'Start checking for clean release after 24–48 hours; allow longer if the loaf remains soft or sticky. Wearing gloves, peel the silicone away from the firm loaf. If it smears or dents, stop and wait longer.',
          'Cut crosswise into 2–2.5 cm slices on a stable surface with a smooth cutter or non-serrated blade. The cut faces reveal the diagonal. Plan for about 7–8 bars before trimming, depending on the mold and loaf length.',
          'Cure for 4–6 weeks from the pour, or longer as needed. Space the bars apart on a nonreactive surface in a dry, airy room away from direct sun and heaters. Turn them if needed for airflow. Do not seal bars in gift packaging during cure.',
          'Record weights, ingredient lots, NaOH purity, temperatures, and dates. Curing can help a correctly made bar dry and develop structure; it cannot fix excess lye. Firmness or pH strips alone do not certify safety. Isolate and seek experienced assessment for soap with unexplained liquid pockets, leakage, crystals, or oily separation.',
        ],
        images: [cleanSlateImages.cutAndCure],
        bullets: [
          'Wrap only cured, assessed bars; use a draining dish between uses.',
          'For a paler ivory, choose fresh, light-colored oils. Natural oil colors vary.',
          'Do not add titanium dioxide, food coloring, glitter, or clay in this edition.',
        ],
      },
      {
        heading: 'Troubleshoot the diagonal layer',
        paragraphs: [
          'The design depends on a stable, controlled tilt and batter that is fluid enough to pour without mixing the colors. Keep the mold support fixed and use the surface tests before moving from one stage to the next.',
        ],
        table: {
          caption: 'Common observations and what to review',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['The diagonal becomes horizontal', 'The gray moved while leveling. Restore the tilt if it still flows; wait until it holds its slope.'],
            ['Ivory breaks through the gray', 'The gray may be too fluid, or the ivory pour too forceful. Use the dab check and pour low over a spatula.'],
            ['Layers peel apart', 'Review the time between layers, a dry interface, and the pour. Make both portions in one session.'],
            ['Ivory thickens before pouring', 'Reduce excess blending next time. Spoon it gently into place; do not add water or oil.'],
            ['The shade differs from the reference', 'Mica and oil color vary. Test within the supplier’s rinse-off limit rather than adding unlimited pigment.'],
            ['Soap leaks, separates, or has crystals', 'Isolate it and seek experienced assessment; do not use or gift questionable soap.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g', searchTerm: 'olive oil for cold process soap making', note: 'Reserve 4 g from this total for the mica slurry.', amazonLink: 'https://link.amazon/B05XVs4dh' },
      { id: 'palm-oil', name: 'Palm oil (fruit oil) · 150 g', searchTerm: 'palm fruit oil for cold process soap making', note: 'Not palm kernel oil or blended shortening.', amazonLink: 'https://link.amazon/B0dSC1T4M' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g', searchTerm: 'regular 76 degree coconut oil for soap making', note: 'Not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
      { id: 'castor-oil', name: 'Castor oil · 25 g', searchTerm: 'pure castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g reference', searchTerm: 'sodium hydroxide beads for soap making', note: '5% superfat; assumes 100% purity. Recalculate before making.', amazonLink: 'https://link.amazon/B0auKg6My' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g reference', searchTerm: 'distilled water for cold process soap making', note: 'Automatic starting estimate.' },
      { id: 'mica', name: 'Warm-gray cosmetic mica · 0.40 g', searchTerm: 'warm gray mica for cold process soap colorant', note: 'Disperse in 4 g olive oil already counted in the formula; follow supplier limits.', amazonLink: 'https://link.amazon/B0evx9jDG' },
    ],
    equipment: [
      { id: 'digital-scale', name: 'Accurate gram scale', searchTerm: 'accurate digital gram scale soap making' },
      { id: 'precision-scale', name: 'Suitable precision scale for mica', searchTerm: '0.01 g precision scale for soap making mica' },
      { id: 'chemical-splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide handling' },
      { id: 'chemical-gloves', name: 'Compatible alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide soap making', amazonLink: 'https://link.amazon/B03TSUJhI' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, apron, and closed shoes', searchTerm: 'protective clothing apron for sodium hydroxide soap making' },
      { id: 'lye-pitcher', name: 'Heat-rated lye-compatible vessel', searchTerm: 'heat resistant polypropylene lye pitcher soap making', amazonLink: 'https://link.amazon/B0cE7Qk6r' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel pot for cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender cold process soap making' },
      { id: 'supported-loaf-mold', name: 'Supported silicone loaf mold · 1 L or larger', searchTerm: 'supported silicone soap loaf mold', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'spare-cavity-mold', name: 'Small spare cavity mold for excess batter', searchTerm: 'small silicone soap mold cavity' },
      { id: 'soap-cutter', name: 'Smooth soap cutter or non-serrated blade', searchTerm: 'soap loaf cutter for handmade soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'silicone-spatulas', name: 'Broad silicone spatulas and stirring tools', searchTerm: 'silicone spatula set cold process soap making' },
      { id: 'rigid-mold-wedge', name: 'Rigid wedge to support the mold tilt', searchTerm: 'rigid wedge mold support soap making' },
      { id: 'curing-rack', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
    ],
  },
  {
    slug: 'citrus-confetti-cold-process-soap-recipe',
    title: 'Citrus Confetti Cold-Process Soap Recipe',
    seoTitle: 'Citrus Confetti Soap Recipe | SoapSpice',
    seoDescription: 'Make an unscented cold-process soap with orange, yellow, and coral embeds. Includes both formulas, illustrated steps, safety notes, and cure guidance.',
    kind: 'recipe',
    collection: 'SoapSpice 2027 Recipes',
    excerpt: 'Make a cheerful cream soap with orange, yellow, and coral confetti pieces. The color comes from prepared soap embeds—not citrus peel, juice, or fragrance.',
    publishedAt: '2026-12-20',
    author: 'SoapSpice',
    image: citrusConfettiImages.cover,
    recipeDetails: {
      yield: 'About 8 bars before trimming',
      oilWeight: '500 g fresh oils',
      superfat: '5%',
      cure: '4–6 weeks from the main pour, longer as needed',
      scent: 'Unscented; no fragrance or essential oil',
      formulaCaption: 'Main loaf formula · weigh each fresh-batter ingredient in grams',
      validationNote: 'SoapSpice’s calculation function and published oil catalog return 69.51625 g NaOH and 160.63279 g water for this 500 g oil formula at 5% superfat, rounded to 69.52 g and 160.63 g. The reference uses olive, palm fruit, coconut 76°, and castor NaOH SAP values of 0.135, 0.142, 0.183, and 0.128. NaOH assumes 100% purity; confirm the actual material and supplier SAP values and recalculate before making. The 150 g of prepared soap is an additional, already-saponified embed ingredient and requires no extra NaOH. This is a development formula for a physical trial, not a certified safety assessment.',
      showIngredientAmazonLinks: true,
      formula: [
        { name: 'Olive oil', amount: '225.00 g', oilShare: '45%', amazonLink: 'https://link.amazon/B05XVs4dh' },
        { name: 'Palm oil (fruit oil)', amount: '150.00 g', oilShare: '30%', note: 'Use fruit oil, not palm kernel oil or shortening.', amazonLink: 'https://link.amazon/B0dSC1T4M' },
        { name: 'Coconut oil (76°)', amount: '100.00 g', oilShare: '20%', note: 'Not fractionated coconut oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
        { name: 'Castor oil', amount: '25.00 g', oilShare: '5%', amazonSearchTerm: 'pure castor oil for cold process soap making' },
        { name: 'Sodium hydroxide (NaOH)', amount: '69.52 g reference', note: '5% superfat; assumes 100% purity.', amazonLink: 'https://link.amazon/B0auKg6My' },
        { name: 'Distilled water', amount: '160.63 g reference', note: 'SoapSpice automatic starting estimate.', amazonSearchTerm: 'distilled water for cold process soap making' },
        { name: 'Prepared colored cold-process soap', amount: '150.00 g', note: '50 g each orange, yellow, and coral; already saponified, separate from the fresh oils.', amazonSearchTerm: 'cured cold process soap bars for soap embeds' },
      ],
      notes: [
        'The 150 g of soap confetti is not part of the 500 g of fresh base oils. Do not add more NaOH for it or enter it as raw oil in the calculator.',
        'Use known, fully saponified cold-process soap with traceable ingredients. Do not substitute fresh batter, ordinary melt-and-pour soap, or questionable old soap.',
        'Optional make-ahead formula: 150 g total fresh oils divided into three colors, with 20.85 g NaOH and 48.19 g water at 5% superfat. It makes more soap than the 150 g of embeds needed; weigh out only 50 g of each color.',
        'The optional mica amounts are starting shades only. Use cosmetic colorants suitable for cold-process rinse-off soap and follow each supplier’s permitted rate.',
        'Weigh all ingredients by mass. Recalculate changes to oil identity, oil weight, NaOH purity, superfat, or fragrance before making.',
      ],
    },
    body: [
      {
        heading: 'A cream bar with bright soap confetti',
        paragraphs: [
          'Citrus Confetti is an unscented cold-process recipe with a creamy ivory base and small orange, yellow, and coral soap pieces. The colorful pieces are made from soap—not fruit, citrus peel, juice, or food coloring—so the design stays simple and the main batter needs no added color.',
          'The main loaf uses 500 g of fresh base oils plus 150 g of prepared, fully saponified cold-process soap pieces. Plan for about eight bars before trimming and a 4–6 week cure from the main pour, or longer if the bars need it.',
          'The main fresh-batter quantities are listed here. The 150 g of prepared pieces is weighed separately and added later; it is not another oil or a reason to increase the lye.',
        ],
        table: {
          caption: 'Fresh ingredients for one main loaf, plus the prepared pieces added later',
          headers: ['Ingredient', 'Weight', 'Share or purpose'],
          rows: [
            ['Olive oil', '225.00 g', '45% of fresh base oils.'],
            ['Palm oil (fruit oil)', '150.00 g', '30%; not palm kernel oil.'],
            ['Coconut oil (76°)', '100.00 g', '20%; not fractionated oil.'],
            ['Castor oil', '25.00 g', '5% of fresh base oils.'],
            ['Total fresh oils', '500.00 g', '100% of base oils.'],
            ['Sodium hydroxide (NaOH)', '69.52 g reference', '5% superfat; assumes 100% purity.'],
            ['Distilled water', '160.63 g reference', 'Automatic starting estimate.'],
            ['Prepared colored CP soap', '150.00 g', '50 g each orange, yellow, and coral; no extra NaOH.'],
            ['Fragrance / essential oil', '0 g', 'Unscented edition.'],
          ],
        },
      },
      {
        heading: 'Optional make-ahead batch for three colors',
        paragraphs: [
          'If suitable colored cold-process soap is not already available, make one small batch and divide it into three portions. The same oil ratio is used for each color together; do not make three separate batches using the full lye amount.',
          'The optional 150 g oil batch makes more soap than the 150 g needed for the main loaf. After the colored slabs have firmed, select 50 g of each color and keep any extra pieces for another project.',
        ],
        table: {
          caption: 'One small batch divided into three colors · all weights in grams',
          headers: ['Ingredient', 'Weight', 'Share or color'],
          rows: [
            ['Olive oil', '67.50 g', '45%; reserve 4.50 g for color dispersions.'],
            ['Palm oil (fruit oil)', '45.00 g', '30%.'],
            ['Coconut oil (76°)', '30.00 g', '20%.'],
            ['Castor oil', '7.50 g', '5%.'],
            ['Total fresh oils', '150.00 g', '100%.'],
            ['Sodium hydroxide (NaOH)', '20.85 g reference', '5% superfat; assumes 100% purity.'],
            ['Distilled water', '48.19 g reference', 'Automatic starting estimate.'],
            ['Orange cosmetic mica', '0.10 g', 'Starting shade; follow supplier’s rinse-off limit.'],
            ['Yellow cosmetic mica', '0.10 g', 'Starting shade; follow supplier’s rinse-off limit.'],
            ['Coral cosmetic mica', '0.10 g', 'Starting shade; follow supplier’s rinse-off limit.'],
            ['Fragrance / essential oil', '0 g', 'Unscented edition.'],
          ],
        },
        bullets: [
          'Reserve 1.50 g of the small batch’s olive oil for each mica slurry. The main pot receives 63.00 g olive oil plus the other measured oils.',
          'Return each complete slurry to its matching batter portion. Do not add extra oil or water.',
          'If you already have known, fully saponified cold-process soap in these colors, skip the small-batch formula and use the main formula only.',
        ],
      },
      {
        heading: 'Protect the workspace and prepare the molds',
        paragraphs: [
          'Wear chemical splash goggles, compatible alkali-resistant gloves, long sleeves covering the wrists, long trousers, and closed shoes. Ventilate the area and keep children, pets, food, and interruptions away. Keep protective equipment on while handling raw batter and during cleanup.',
          'Use lye-rated, heat-resistant polypropylene or stainless-steel vessels. Do not use aluminum or household glass. Follow the sodium hydroxide safety data sheet and the manufacturers’ compatibility directions for goggles, gloves, and tools.',
          'For the main loaf, use a level, supported silicone mold with at least 1.2 L of usable capacity and room at the top. An interior size near 20 × 7 × 9 cm is a planning example. For the small color batch, prepare three shallow supported cavities of about 120 mL each and a spare cavity for excess.',
        ],
        images: [citrusConfettiImages.safetyAndMolds],
        bullets: [
          'Keep all mixing and cutting tools dedicated to soapmaking.',
          'For skin exposure, flush immediately with plenty of water; do not neutralize with vinegar. Irrigate eye exposure immediately and seek urgent medical help.',
          'Have a stable gram scale, a suitable precision scale for mica, a thermometer, stainless-steel pot, immersion blender, spatulas, three color cups, cutting board, and nonreactive curing surface ready.',
        ],
      },
      {
        heading: 'Make, firm, and chop the colored soap',
        paragraphs: [
          'For the optional make-ahead batch, weigh its oils, NaOH, and distilled water separately. Add NaOH slowly to the water while stirring—never water to dry NaOH. Use the small-batch quantities only and follow the same protective and stable-emulsion routine as the main batch.',
          'Divide the stable batter evenly into three cups. Stir one complete orange, yellow, or coral mica slurry into each matching cup, then pour into the prepared shallow molds. Keep any excess in the spare cavity.',
          'Check for clean release after 24–48 hours and wait longer if a slab is soft. Wearing gloves, unmold and allow the pieces to firm enough to chop cleanly; about 3–4 weeks is a useful starting point, not a fixed deadline.',
          'On a dedicated cutting board, cut firm slabs into roughly 4–7 mm pieces with a smooth cutter, keeping fingers clear. Weigh 50.00 g orange, 50.00 g yellow, and 50.00 g coral. Keep the pieces clean and dry; do not soak, spritz, or coat them in extra oil.',
        ],
        images: [citrusConfettiImages.prepareColors, citrusConfettiImages.chopEmbeds],
        bullets: [
          'Record the formula and colorants for each slab, and do not use leaking, oily, crystalline, separated, or otherwise questionable soap.',
          'If using fragranced leftover bars, the final recipe is no longer unscented and its fragrance and labeling assessment changes.',
          'Remove dusty crumbs if they would muddy the cream base; avoid oversized pieces that dominate a bar.',
        ],
      },
      {
        heading: 'Mix the fresh ivory main batter',
        paragraphs: [
          'Weigh 160.63 g distilled water and 69.52 g sodium hydroxide separately for the main formula. Slowly add NaOH to water while stirring—never water to dry lye. Keep your face back, avoid dust and mist, and let the solution cool securely. Do not seal a hot lye vessel airtight.',
          'Fully melt and thoroughly mix the palm oil supply before weighing its 150 g portion. Melt the hard oils, then combine them with the olive and castor oils. The PDF’s working reference is about 38–43°C (100–110°F), with all hard fats fully liquid.',
          'With the immersion blender off, add the lye solution to the oils. Keep the blender bell submerged and alternate short pulses with hand stirring until the batter is uniform and remains emulsified after a pause. Aim for medium trace: a drizzle leaves a short-lived trail. The main base has no fragrance or added color.',
        ],
        images: [citrusConfettiImages.mixBase],
      },
      {
        heading: 'Fold in the confetti and fill the loaf',
        paragraphs: [
          'At medium trace, add the 150 g prepared pieces in two or three additions. Fold gently with a broad spatula until distributed. Keep the immersion blender out after adding the pieces so it does not shred them.',
          'If the batter is very fluid, pause and stir gently so the pieces stay distributed. Scoop the batter into the supported, level loaf mold in two or three sections, nudging it into corners to reduce gaps. Tap lightly between additions, stop below the rim, and put extra batter into the spare cavity.',
          'Smooth a simple top and leave the mold level in a secure place with a loose cover. Avoid heavy insulation in warm conditions and do not use forced oven heating for this trial.',
        ],
        images: [citrusConfettiImages.foldAndFill],
        bullets: [
          'Do not stick-blend after the pieces are folded in.',
          'Do not thin the batter with extra oil or water.',
          'If the pieces sink, use smaller pieces and fold them into batter at a more supportive medium trace.',
        ],
      },
      {
        heading: 'Unmold, cut, and cure before assessing',
        paragraphs: [
          'Start checking for a clean release after 24–48 hours; wait longer if the loaf is sticky or dents easily. Wearing gloves, support the loaf as you peel away the silicone. Do not cut if the soap smears or collapses.',
          'Cut crosswise into 2–2.5 cm slices on a stable surface with a smooth blade or wire cutter. Wipe between cuts. A 20 cm loaf may yield about eight bars before trimming, and each cross-section will have a different confetti pattern.',
          'Cure from the main pour for 4–6 weeks or longer as needed. Space the bars apart on a nonreactive surface in a dry, airy place away from direct sun and heaters. Turn as needed for airflow. Keep batch and ingredient-lot records, and assess the physical trial before gifting or selling.',
          'Curing cannot correct excess lye or separation. Firmness and pH strips alone do not certify safety. Isolate soap with unexplained liquid pockets, leakage, crystals, or oily separation and seek experienced assessment.',
        ],
        images: [citrusConfettiImages.cutAndCure],
        bullets: [
          'Wrap only cured, assessed bars; use a draining dish between uses.',
          'Do not add citrus peel, juice, fragrance, essential oil, food coloring, glitter, or botanicals in this unscented edition.',
          'For NaOH exposure, follow the product safety data sheet; do not use vinegar to neutralize skin or eye exposure.',
        ],
      },
      {
        heading: 'Troubleshoot the confetti',
        paragraphs: [
          'The small pieces should remain distinct through the loaf, while the ivory batter fills around them. If a batch behaves differently, pause and review its trace, piece size, and condition rather than making uncalculated changes.',
        ],
        table: {
          caption: 'Common observations and what to review',
          headers: ['What you notice', 'What to review'],
          rows: [
            ['Pieces sink', 'Bring the base to supportive medium trace, use smaller pieces, and fold evenly.'],
            ['Air gaps around pieces', 'Fill in sections, nudge batter into corners, and tap lightly.'],
            ['Confetti smears while cutting', 'Let a soft loaf firm longer; use a clean, smooth cutter.'],
            ['The base looks muddy', 'Avoid fine crumbs and overworking the pieces; do not stick-blend after folding.'],
            ['Too much color or too few cream gaps', 'Weigh only 150 g total—50 g of each color—and keep leftover pieces separate.'],
            ['Leaking, crystals, or oily separation', 'Isolate the soap and seek experienced assessment; do not use or gift it.'],
          ],
        },
      },
    ],
    ingredients: [
      { id: 'olive-oil', name: 'Olive oil · 225 g main / 67.5 g color batch', searchTerm: 'olive oil for cold process soap making', note: 'The small batch reserves 4.5 g from its olive oil for the three mica slurries.', amazonLink: 'https://link.amazon/B05XVs4dh' },
      { id: 'palm-oil', name: 'Palm oil (fruit oil) · 150 g main / 45 g color batch', searchTerm: 'palm fruit oil for cold process soap making', note: 'Use palm fruit oil, not palm kernel oil or shortening.', amazonLink: 'https://link.amazon/B0dSC1T4M' },
      { id: 'coconut-oil-76', name: 'Coconut oil (76°) · 100 g main / 30 g color batch', searchTerm: 'regular 76 degree coconut oil for soap making', note: 'Use regular 76-degree coconut oil, not fractionated oil.', amazonLink: 'https://link.amazon/B0ftBOaqY' },
      { id: 'castor-oil', name: 'Castor oil · 25 g main / 7.5 g color batch', searchTerm: 'pure castor oil for cold process soap making' },
      { id: 'sodium-hydroxide', name: 'Sodium hydroxide (NaOH) · 69.52 g main / 20.85 g color batch reference', searchTerm: 'sodium hydroxide beads for soap making', note: 'Both amounts assume 100% purity; verify your product and recalculate.', amazonLink: 'https://link.amazon/B0auKg6My' },
      { id: 'distilled-water', name: 'Distilled water · 160.63 g main / 48.19 g color batch reference', searchTerm: 'distilled water for cold process soap making', note: 'Automatic starting estimates.' },
      { id: 'cured-soap-embeds', name: 'Prepared cold-process soap embeds · 150 g', searchTerm: 'cured cold process soap bars for soap embeds', note: 'Use known, fully saponified soap; the optional color batch makes the orange, yellow, and coral pieces.' },
      { id: 'cosmetic-mica-colors', name: 'Orange, yellow, and coral cosmetic mica · 0.10 g each', searchTerm: 'orange yellow coral cosmetic mica for cold process soap', note: 'Optional for the make-ahead batch; follow supplier rinse-off limits.', amazonLink: 'https://link.amazon/B0evx9jDG' },
    ],
    equipment: [
      { id: 'gram-scale', name: 'Accurate gram scale', searchTerm: 'accurate digital gram scale soap making' },
      { id: 'precision-scale', name: 'Suitable precision scale for mica', searchTerm: '0.01 g precision scale soap making mica' },
      { id: 'chemical-splash-goggles', name: 'Chemical splash goggles', searchTerm: 'chemical splash goggles sodium hydroxide handling' },
      { id: 'alkali-resistant-gloves', name: 'Compatible alkali-resistant gloves', searchTerm: 'alkali resistant gloves sodium hydroxide soap making', amazonLink: 'https://link.amazon/B03TSUJhI' },
      { id: 'protective-clothing', name: 'Long sleeves, trousers, apron, and closed shoes', searchTerm: 'protective clothing apron soap making sodium hydroxide' },
      { id: 'lye-pitcher', name: 'Lye-rated heat-resistant pitcher', searchTerm: 'heat resistant polypropylene lye pitcher soap making', amazonLink: 'https://link.amazon/B0cE7Qk6r' },
      { id: 'stainless-steel-pot', name: 'Stainless-steel mixing pot', searchTerm: 'stainless steel pot for cold process soap making' },
      { id: 'thermometer', name: 'Thermometer', searchTerm: 'thermometer for cold process soap making' },
      { id: 'immersion-blender', name: 'Immersion blender', searchTerm: 'immersion blender for cold process soap making' },
      { id: 'main-loaf-mold', name: 'Supported silicone loaf mold · 1.2 L or larger', searchTerm: 'supported silicone loaf mold for cold process soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'shallow-color-molds', name: 'Three shallow supported silicone cavities', searchTerm: 'shallow silicone soap mold cavity' },
      { id: 'soap-cutter', name: 'Smooth soap cutter or cutting wire', searchTerm: 'soap loaf cutter wire for handmade soap', amazonLink: 'https://link.amazon/B0a6mpTMx' },
      { id: 'cutting-board', name: 'Dedicated soapmaking cutting board', searchTerm: 'dedicated cutting board soap making' },
      { id: 'spatulas-and-cups', name: 'Broad spatula and three color cups', searchTerm: 'silicone spatula and small cups soap making' },
      { id: 'curing-surface', name: 'Nonreactive curing surface or rack', searchTerm: 'nonreactive soap curing rack' },
    ],
  },
];
