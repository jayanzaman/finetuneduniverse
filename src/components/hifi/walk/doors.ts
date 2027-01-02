import { CHAPTERS, EVIDENCE_LABELS, type ChapterMeta } from '../chapters';

export type SideRoom = {
  id: string;
  title: string;
  body: string;
  labHref?: string;
};

export type WalkDoor = {
  n: number;
  id: string;
  slug: string;
  title: string;
  question: string;
  era: string;
  before: string;
  circumstances: string[];
  ghost: string;
  /** What the visitor watches almost happen in the scene. */
  watchFailure: string;
  unlikely: string;
  honesty: string;
  crossing: string;
  /** Chapter index whose existing model and tableau this door reuses. Null when that control would pull the wrong claim onto the main path. */
  controlChapter: number | null;
  controlNote?: string;
  rooms: SideRoom[];
};

const lab = (chapter: ChapterMeta) => `/questions/${chapter.slug}/lab`;

export const WALK_DOORS: WalkDoor[] = [
  {
    n: 1,
    id: '01',
    slug: CHAPTERS[0].slug,
    title: CHAPTERS[0].long,
    question: CHAPTERS[0].question,
    era: CHAPTERS[0].era,
    before: 'Nothing later in this story can start until the beginning is quiet enough for gravity to gather anything at all.',
    circumstances: [
      'The early universe was almost perfectly smooth. Maps of the cosmic microwave background show temperature differences of about one part in 100,000.',
      'It was not perfectly smooth. Tiny density differences were the seeds. Gravity later amplified them into galaxies.',
    ],
    ghost: 'Without that whisper of order: a featureless stillness, with no stars and no later story.',
    watchFailure: 'A sky that never gathers. The seeds fade, and nothing is left for gravity to build.',
    unlikely:
      'A messy start is the easy one. If the beginning had been as disordered as a random start allows, there would have been no lasting gradients to feed on. What we measure is a sky almost perfectly even, with only a whisper of difference. That measurement is real. Why the universe began that way is still an open question.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[0].evidence]}. The smoothness is measured. Why it began that way is not settled.`,
    crossing: 'Order was present. The next question is whether any matter remains to feel it.',
    controlChapter: 0,
    controlNote: 'Optional. This dial is a teaching score for how ordered the start was, not a literal entropy reading.',
    rooms: [
      {
        id: 'expansion',
        title: 'Expansion rate',
        body: 'Space had to stretch slowly enough for matter to gather, and not so slowly that the cosmos fell back on itself. This is a further circumstance, not the chapter’s main question.',
        labHref: lab(CHAPTERS[0]),
      },
      {
        id: 'shape',
        title: 'The shape of space',
        body: 'The measured density sits astonishingly close to flat. A little denser or thinner and the geometry of space itself would curve the other way.',
        labHref: lab(CHAPTERS[0]),
      },
      {
        id: 'dark-energy',
        title: 'Dark energy',
        body: 'Empty space carries a late push that now dominates the cosmos. Theory’s first guess for how strong that push should be is famously wrong. What dark energy is remains unknown.',
        labHref: lab(CHAPTERS[0]),
      },
      {
        id: 'horizon',
        title: 'Why the sky matches',
        body: 'Regions that never had time to talk to each other share nearly the same temperature. Inflation is a proposed explanation, and it brings questions of its own.',
        labHref: lab(CHAPTERS[0]),
      },
      {
        id: 'penrose',
        title: 'A famous odds estimate',
        body: 'Roger Penrose estimated how special a low-entropy start is, and the number is enormous. It stays in this side room so it does not swallow the measured story of a smooth sky.',
      },
    ],
  },
  {
    n: 2,
    id: '02',
    slug: CHAPTERS[1].slug,
    title: CHAPTERS[1].long,
    question: CHAPTERS[1].question,
    era: CHAPTERS[1].era,
    before: 'There is energy, and there is almost no matter left to hold it.',
    circumstances: [
      'The plasma cools. Quarks bind in threes, and protons and neutrons take shape.',
      'Matter and antimatter should have been made in equal amounts and cancelled. What remained was a surplus of about one matter particle in a billion. That leftover is all the matter that will ever exist.',
    ],
    ghost: 'If matter and antimatter had cancelled completely, the universe would have been left with almost no matter. The quark-binding band on the dial is a separate teaching model, not a measured bound.',
    watchFailure: 'A universe left with almost no matter. The pairs cancel, and the leftover never remains.',
    unlikely:
      'The expected ending was almost nothing. Matter and antimatter meet and cancel, so a fair start with equal amounts of each should have left light, and no atoms. What we measure is a leftover of about one matter particle in a billion. That leftover is the measured surprise. Why it happened is still unresolved.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[1].evidence]}. The one-in-a-billion leftover is a measurement. The quark-binding band is a teaching model about nuclei and light elements.`,
    crossing: 'Matter survived. For two hundred million years it will sit in the dark, waiting to burn.',
    controlChapter: 1,
    controlNote: 'Optional. This dial is a teaching model of quark binding, not a measured probability.',
    rooms: [
      {
        id: 'hierarchy',
        title: 'Why gravity is so weak',
        body: 'Gravity is about 10^40 times weaker than the strong force. That gap is a real unsolved problem. It is not this door’s main question.',
        labHref: lab(CHAPTERS[1]),
      },
      {
        id: 'proton',
        title: 'How long a proton lasts',
        body: 'This is a threshold, not a narrow band. Protons only need to last long enough. Longer is equally good. Experiments have never seen a proton decay. Not every number on this site is finely tuned.',
        labHref: lab(CHAPTERS[1]),
      },
      {
        id: 'minutes',
        title: 'The first minutes',
        body: 'After matter survived, the hot universe still had to wait before deuterium could hold, and then lock most spare neutrons into helium. That is the next mechanism, one step past this door.',
        labHref: lab(CHAPTERS[1]),
      },
    ],
  },
  {
    n: 3,
    id: '03',
    slug: CHAPTERS[2].slug,
    title: CHAPTERS[2].long,
    question: CHAPTERS[2].question,
    era: CHAPTERS[2].era,
    before: 'Matter exists, and for about two hundred million years the cosmos is still dark.',
    circumstances: [
      'A denser cloud of hydrogen falls inward. Near fifteen million kelvin, fusion ignites. For the first time, there is light.',
      'Stars fuse hydrogen into helium. Heavier stars build carbon, oxygen, and heavier nuclei, and supernovae and neutron-star mergers scatter them. A Sun-like star shines for about 10 billion years.',
    ],
    ghost: 'A star only half a Sun’s mass can fuse hydrogen and still never make the heavy elements. A much more massive star burns out far too quickly.',
    watchFailure: 'A cold fog that never lights, and stars that never forge the heavy elements.',
    unlikely:
      'The universe could have stayed a cold fog of hydrogen and helium, with no new elements at all. Hydrogen and helium alone do not make rock, water, or a body. Stars had to light, and some had to cook carbon and oxygen and scatter them. The chapter gives no percentage for that. The surprise is that the dark fog did not stay a dark fog.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[2].evidence]}. Fusion and stellar lifetimes are observation plus model. How the first, never-seen stars handed on the element mix is still active work.`,
    crossing: 'The elements exist, scattered as gas. They still need a galaxy quiet enough to gather them into worlds.',
    controlChapter: 2,
    controlNote: 'Optional. Stellar mass changes how long a star shines, and whether it can make heavy elements.',
    rooms: [
      {
        id: 'metals',
        title: 'A catalog of real stars',
        body: 'The first stars had no heavy elements. Later stars, including the Sun, carry a supply that rocky planets need. Those first stars have never been directly observed.',
        labHref: lab(CHAPTERS[2]),
      },
      {
        id: 'birth-rate',
        title: 'When stars were born',
        body: 'Star formation started quietly, peaked billions of years ago, and is slower now. The starlight lab already lets you play that history.',
        labHref: lab(CHAPTERS[2]),
      },
      {
        id: 'carbon',
        title: 'The carbon bottleneck',
        body: 'Carbon forms through a special energy level in carbon-12, often called the Hoyle resonance. It is one of the most striking facts in stellar physics. It stays in this side room because the live chapter does not lead with it.',
      },
      {
        id: 'first-stars',
        title: 'The first enrichment',
        body: 'How the first explosions handed the later galaxy its mix of elements is still being reconstructed.',
        labHref: lab(CHAPTERS[2]),
      },
    ],
  },
  {
    n: 4,
    id: '04',
    slug: CHAPTERS[3].slug,
    title: CHAPTERS[3].long,
    question: CHAPTERS[3].question,
    era: CHAPTERS[3].era,
    before: 'The elements are scattered gas. They still need a home that lasts.',
    circumstances: [
      'Stars cluster. Dark matter gathers the gas. Dark matter, spin, gas feedback, mergers, and central black holes together shape how a galaxy evolves.',
      'At the heart of the Milky Way sits Sagittarius A*, about 4.1 million times the mass of the Sun. Around that darkness, a hundred billion stars keep a long, slow orbit.',
    ],
    ghost: 'If a young galaxy never settles, quiet orbits do not get a long stretch. Whether the central black hole is what settles the disc is still being worked out.',
    watchFailure: 'A galaxy that never settles. The stars stay scattered, and no lasting disc appears.',
    unlikely:
      'After the first stars, the elements were scattered gas. That gas could have stayed thin and unused, or a young galaxy could have stayed violent for so long that quiet orbits never lasted. What happened here is that matter gathered, a disc settled, and orbits lasted. There is no honest percentage for that. The surprise is that a lasting home appeared at all.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[3].evidence]}. The black hole’s mass is measured. Its causal role in settling a galaxy is still being refined. A heavier black hole is not an established reason that planetary orbits become impossible.`,
    crossing: 'A galaxy can hold long-lived orbits. One of those orbits will have to be warm.',
    controlChapter: null,
    rooms: [
      {
        id: 'phases',
        title: 'Six ages of a galaxy',
        body: 'The galactic lab walks from pre-galactic gas, through a proto-galaxy, a starburst, a quasar phase, an early spiral, and the modern Milky Way.',
        labHref: lab(CHAPTERS[3]),
      },
      {
        id: 'cause',
        title: 'What the black hole may be doing',
        body: 'An active center can push on a galaxy’s gas and change how stars form. That is a model of galactic evolution. It is not a proven rule that one black-hole mass is required for planets, and a black hole twice this mass is not an established reason that planetary orbits become impossible.',
        labHref: lab(CHAPTERS[3]),
      },
      {
        id: 'suburbs',
        title: 'The galactic suburbs',
        body: 'The Sun sits about 8 kiloparsecs from the center, where metals, nearby supernovae, and orbital calm sit in a different balance than they do near the core. This is a further circumstance, not this door’s named question.',
        labHref: lab(CHAPTERS[3]),
      },
      {
        id: 'weighing',
        title: 'How the mass is known',
        body: 'Astronomers weigh the central black hole from the orbit of a star around an unseen point. The mass is a measurement. What that mass causes is a separate question.',
      },
    ],
  },
  {
    n: 5,
    id: '05',
    slug: CHAPTERS[4].slug,
    title: CHAPTERS[4].long,
    question: CHAPTERS[4].question,
    era: CHAPTERS[4].era,
    before: 'A galaxy can hold orbits. Most of those orbits are not warm.',
    circumstances: [
      'A young star, a settling disc, a rocky planet. For a Sun-like star, the energy a world receives falls as it orbits farther out.',
      'Distance alone does not decide the surface. Atmosphere, reflectivity, and greenhouse warming decide whether liquid water can last. Conservative models place that zone near 0.95 to 1.4 AU.',
    ],
    ghost: 'Inward by about a twentieth, the oceans boil. Outward by about a third, they freeze. This is a simplified surface-water model.',
    watchFailure: 'A world that boils, or a world that freezes.',
    unlikely:
      'A planet can circle its star at almost any distance. Most of those distances are not a home for surface oceans. In the chapter’s simplified model of surface water around a Sun-like star, the band where liquid water can last is about 0.95 to 1.4 times Earth’s distance. That band is a teaching model, not a counted probability, and real habitability may be wider.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[4].evidence]}. The 0.95 to 1.4 AU zone is a simplified model of surface water. Subsurface oceans and tougher life could widen it.`,
    crossing: 'A warm world exists. Warmth is not yet life. Chemistry still has to learn to copy itself.',
    controlChapter: 4,
    controlNote: 'Optional. Move the orbit and watch the simplified surface-water model change.',
    rooms: [
      {
        id: 'mass',
        title: 'A world heavy enough to hold air',
        body: 'A planet much lighter than Earth cannot hold the air that keeps water liquid. The planets lab couples mass to the air a world can keep.',
        labHref: lab(CHAPTERS[4]),
      },
      {
        id: 'pressure',
        title: 'Pressure, not only warmth',
        body: 'Even at the right temperature, low pressure boils water and high pressure crushes the surface.',
        labHref: lab(CHAPTERS[4]),
      },
      {
        id: 'magnetic',
        title: 'A magnetic shield',
        body: 'A magnetic field can help protect an atmosphere from the solar wind. Mars is the weak-field comparison. It is useful, and easy to oversell as a requirement.',
        labHref: lab(CHAPTERS[4]),
      },
      {
        id: 'phase',
        title: 'When water stays liquid',
        body: 'Liquid water needs both temperature and pressure in a window. The orbit sets the energy. The air helps decide the rest.',
        labHref: lab(CHAPTERS[4]),
      },
    ],
  },
  {
    n: 6,
    id: '06',
    slug: CHAPTERS[5].slug,
    title: CHAPTERS[5].long,
    question: CHAPTERS[5].question,
    era: CHAPTERS[5].era,
    before: 'A warm world exists. Warmth is not yet life.',
    circumstances: [
      'On a young Earth, simple molecules collide. Amino acids stitch into peptides. Membranes find themselves containing themselves.',
      'Laboratory chemistry has shown several plausible steps, including building blocks, membranes, and reactions that copy a template. Those steps are real. They are not a finished history.',
    ],
    ghost: 'Chemistry can join, break, and drift, and never begin copying itself. Without copying, a useful pattern does not last.',
    watchFailure: 'Chemistry that never starts copying. The pieces form, then drift apart.',
    unlikely:
      'A warm pond can make molecules and still never start a life. Copying is the hard step: a molecule has to make another like itself, well enough that a useful pattern can last. The chapter gives no probability for that crossing. The surprise is that it happened here at all, and we still do not know how.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[5].evidence]}. No complete, historically verified pathway from geochemistry to the first evolving cells is known. The chapter’s ultraviolet window is a teaching control, not a measured threshold, and it is not why this step was unlikely.`,
    crossing: 'Copying begins. What follows is not a spark. It is a planet that takes billions of years to change its own air.',
    controlChapter: null,
    rooms: [
      {
        id: 'stages',
        title: 'Six laboratory stages',
        body: 'The abiogenesis lab walks from simple molecules to amino acids, peptides, protocells, an RNA world, and first life. Each stage already carries a note on what is still unsolved.',
        labHref: lab(CHAPTERS[5]),
      },
      {
        id: 'eigen',
        title: 'The copying wall',
        body: 'A long strand can carry a code, and a long strand also piles up copying errors. No prebiotic experiment has produced replication that clears this wall. It is a named difficulty, kept here so the main door can stay with the open crossing itself.',
        labHref: lab(CHAPTERS[5]),
      },
      {
        id: 'chirality',
        title: 'One handedness',
        body: 'Life uses one handedness of its molecules. Ordinary prebiotic chemistry does not hand that preference over for free.',
        labHref: lab(CHAPTERS[5]),
      },
      {
        id: 'uv',
        title: 'Energy without shredding the product',
        body: 'The chapter’s ultraviolet slider is an illustrative teaching window: enough energy to drive reactions, not so much that fragile products are destroyed. The numbers on that slider are not a measured biological threshold.',
        labHref: lab(CHAPTERS[5]),
      },
      {
        id: 'experiments',
        title: 'What the classic experiments showed',
        body: 'Miller’s 1953 experiment, and later work on building blocks, showed that some starting molecules can form. They did not produce a living cell.',
        labHref: lab(CHAPTERS[5]),
      },
    ],
  },
  {
    n: 7,
    id: '07',
    slug: CHAPTERS[6].slug,
    title: CHAPTERS[6].long,
    question: CHAPTERS[6].question,
    era: CHAPTERS[6].era,
    before: 'Life can copy. A planet still has to last long enough to change.',
    circumstances: [
      'Earth is a process: heat, ice, oxygen, forests. Temperature, oxygen, methane, carbon dioxide, volcanoes, and impacts drift across four and a half billion years.',
      'Oxygen began accumulating in the air about 2.4 billion years ago, after a long microbial age. Then came cells that could use it, and much later, bodies.',
    ],
    ghost: 'A living planet can stay a world of microbes. The dates are read from the rock. The claim that each change had to arrive in a set order is an interpretation, not a measured law.',
    watchFailure: 'A living world that stays microbial. The long wait never becomes bodies.',
    unlikely:
      'A living planet can stay microbial. Earth did, for a very long time. The path toward animals and people took billions of years, then oxygen, then more time. Those dates are observations. Whether the same long climb would happen on another living world is unknown. The surprise is the wait, and that the wait ended in something more than microbes.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[6].evidence]}. The timeline is observed. “Each change had to arrive in the right order” is interpretive. The oxygen-timing band on this door is a teaching model.`,
    crossing: 'A planet has had the time. The last door is no longer out in the sky. It is inside a cell.',
    controlChapter: 6,
    controlNote: 'Optional. This dial is a teaching model of when oxygen arrives, not a counted probability.',
    rooms: [
      {
        id: 'eras',
        title: 'The full era walk',
        body: 'Hadean, Archean, the Great Oxidation, the long Proterozoic, the Cambrian, and the ages after. The main door needs the hinge. The geology lab holds the full walk.',
        labHref: lab(CHAPTERS[6]),
      },
      {
        id: 'snowball',
        title: 'Oxygen written in rock and ice',
        body: 'As oxygen rose, iron in the oceans rusted into banded rock, and the climate tipped into a global freeze. That is the first accounting of the new air.',
        labHref: lab(CHAPTERS[6]),
      },
      {
        id: 'proterozoic',
        title: 'The long patience before bodies',
        body: 'Eukaryotic cells, cooperation, and more than a billion years sit between microbes and animals.',
        labHref: lab(CHAPTERS[6]),
      },
      {
        id: 'cambrian',
        title: 'The apparent explosion',
        body: 'Animal body plans diversified in the Cambrian. It looks sudden in the rock, and it still spanned on the order of 25 million years.',
        labHref: lab(CHAPTERS[6]),
      },
      {
        id: 'clocks',
        title: 'How the dates are known',
        body: 'The dates on this timeline rest on radioactive clocks in rock. That is why 2.4 billion years is a measurement, not a guess.',
      },
    ],
  },
  {
    n: 8,
    id: '08',
    slug: CHAPTERS[7].slug,
    title: CHAPTERS[7].long,
    question: CHAPTERS[7].question,
    era: CHAPTERS[7].era,
    before: 'The long history is done. The last door is inside a cell.',
    circumstances: [
      'Inside almost every cell is a script written in A, C, G, and T. A full genome is about 6.2 billion letters.',
      'Read three letters at a time and there are 64 words. Sixty-one of them name the 20 amino acids. Three say stop. Only about 1 to 2 percent of the genome codes for protein. The rest largely decides when, where, and how much.',
    ],
    ghost: 'A modest protein, 150 amino acids long, has about 10^195 possible spellings. There are about 10^80 atoms in the observable universe. How many random spellings do anything useful is still debated, and this site does not pick a side.',
    watchFailure: 'A code that does not write a body. The letters scatter, and no form is built.',
    unlikely:
      'Even a modest protein can be spelled in more ways than there are atoms in the observable universe. That count is real. It is not a proof that a working protein is almost impossible to find, because life searches that library by copying, error, and selection. How rare a working spelling is remains argued.',
    honesty: `${EVIDENCE_LABELS[CHAPTERS[7].evidence]}. The code, the dictionary, and the size of the sequence library are established. How many random spellings do anything useful is still debated. How a four-letter code gives rise to consciousness is not settled.`,
    crossing: 'Eight thresholds. Fourteen billion years. From a whisper of order in the void to a species that can turn around and ask why.',
    controlChapter: 7,
    controlNote: 'Optional. There is no wrong length. The dial only changes how large the library of possible spellings is.',
    rooms: [
      {
        id: 'storage',
        title: 'A library packed small',
        body: 'DNA stores on the order of 215 petabytes per gram. About two metres of thread sit folded in a nucleus a few micrometres across.',
        labHref: lab(CHAPTERS[7]),
      },
      {
        id: 'odometer',
        title: 'The DNA in one body',
        body: 'Laid end to end, the DNA in one person reaches on the order of the Earth–Pluto distance. The cosmic scale of the earlier doors is coiled inside you.',
        labHref: lab(CHAPTERS[7]),
      },
      {
        id: 'typos',
        title: 'A code that absorbs typos',
        body: 'Freeland and Hurst found the standard genetic code better at damping mutation damage than all but about one in a million random alternatives. That result stays in this side room. The main door is the dictionary and the size of the library.',
        labHref: lab(CHAPTERS[7]),
      },
      {
        id: 'folding',
        title: 'Finding a fold',
        body: 'A protein does not find its shape by trying every spelling. Sequence space and folding are treated carefully in the Chapter 8 lab.',
        labHref: lab(CHAPTERS[7]),
      },
      {
        id: 'one-genome',
        title: 'The odds of one genome',
        body: 'Parents shuffle chromosomes, each child picks up new mutations, and siblings share only part of the deck. This is a different amazement from the cosmic chain.',
        labHref: lab(CHAPTERS[7]),
      },
    ],
  },
];

export function doorById(id: string): WalkDoor | undefined {
  return WALK_DOORS.find((door) => door.id === id || door.slug === id);
}

export function doorHref(door: WalkDoor): string {
  return `/walk/${door.id}`;
}
