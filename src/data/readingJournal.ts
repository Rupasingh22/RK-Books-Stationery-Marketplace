export interface JournalArticle {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  summary: string;
  content: string[];
  quote: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-of-slow-reading',
    title: 'The Architecture of the Personal Library: Cultivating a Sanctuary for Thought',
    subtitle: 'Why tactile paper books and dedicated reading alcoves alter cognitive depth in an accelerated world.',
    category: 'Literary Life',
    readTime: '6 min read',
    date: 'November 2026',
    author: 'Eleanor Vance',
    authorRole: 'Curator of Rare Editions',
    image: 'https://images.unsplash.com/photo-1507842229451-7f01be802f06?q=80&w=1200&auto=format&fit=crop',
    summary: 'An exploration into why the physical presence of bound books shapes spatial memory, reflective contemplation, and lasting intellectual rigor.',
    content: [
      'There exists a distinct sensory alchemy when one steps into a room lined with book spines. The muted acoustics, the faint earthen aroma of lignin and binding cloth, the gentle interplay of warm lamp light across debossed titles—these are not mere decorative flourishes. They represent an intentional sanctuary.',
      'Modern cognitive science increasingly confirms what classical humanists understood intuitively: spatial architecture informs thought. In a physical book, the reader establishes an embodied geography with the text. The weight shifts from right hand to left hand; a pivotal revelation is remembered not just as words, but as an event located on the lower left-hand quarter of a turn toward page two hundred.',
      'To build a personal library is to engage in a lifelong conversation between one’s present consciousness and past and future versions of oneself. It is an act of quiet rebellion against transient attention economies.'
    ],
    quote: 'To surround oneself with books is to inhabit the accumulated patience of generations.'
  },
  {
    id: 'fountain-pens-tactile-memory',
    title: 'The Ritual of Ink: Why Analog Writing Tools Accelerate Conceptual Synthesis',
    subtitle: 'From fountain pen nibs to 100gsm cotton journals: the neuroscience of hand-lettered comprehension.',
    category: 'Stationery & Craft',
    readTime: '5 min read',
    date: 'October 2026',
    author: 'Dr. Julian Thorne',
    authorRole: 'Cognitive Ergonomist',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=1200&auto=format&fit=crop',
    summary: 'How the physical resistance of graphite and fountain pen nibs across textured cotton fibers cements neural connections that keystrokes bypass.',
    content: [
      'In an era governed by instantaneous digital displays, the deliberate friction of a steel or gold nib upon unbleached paper might appear antiquarian. Yet, researchers observe marked divergences in cognitive processing when ideas are committed by hand.',
      'When drafting with a fine writing instrument, the writer must synchronize breath, muscle pressure, and syntactical foresight. You cannot easily backspace without leaving a mark; therefore, each sentence is composed with heightened compositional intent.',
      'Our desks are not merely workstations—they are thinking altars. Pairing a balanced writing instrument with archival fountain-pen friendly paper transforms daily scribing into a contemplative, grounding discipline.'
    ],
    quote: 'A pen is not a passive stylus; it is the physical bridge where thought gains substance.'
  },
  {
    id: 'pedagogy-visual-discovery',
    title: 'Beyond the Rote Screen: Tactile Pedagogical Tools in 21st-Century Learning',
    subtitle: 'Re-evaluating hands-on mathematical models, anatomical charts, and physical student workbooks.',
    category: 'Education & Pedagogy',
    readTime: '7 min read',
    date: 'November 2026',
    author: 'Miriam Al-Hassan',
    authorRole: 'Senior Academic Consultant',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop',
    summary: 'Why premier educational institutions globally are re-embracing structured physical workbooks and tactile learning models for foundational excellence.',
    content: [
      'While interactive software offers valuable diagnostic analytics, early cognitive development relies deeply on spatial and tactile coordination. Turning an embossed globe, assembling a geometry compass, or solving complex proofs with pen on grid paper reinforces three-dimensional mental modeling.',
      'Educators working with high-rigor curricula emphasize that writing down complex derivations builds procedural fluency that clicking multiple-choice interfaces cannot replicate.',
      'The modern classroom does not choose between digital tools and physical materials; it unites them harmoniously, anchoring fleeting digital data onto enduring tangible foundations.'
    ],
    quote: 'True conceptual mastery is both an intellectual grasp and a physical realization.'
  },
  {
    id: 'color-theory-in-pigments',
    title: 'The Living Pigment: A Journey Through Ultramarine, Ochre, and Lightfastness',
    subtitle: 'Inside the historic European mills and modern laboratories producing master-grade artist colors.',
    category: 'Fine Arts',
    readTime: '8 min read',
    date: 'September 2026',
    author: 'Sebastian Cruz',
    authorRole: 'Master Painter & Colorist',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop',
    summary: 'The chemistry, history, and visceral beauty of pure single-pigment oil and watercolor formulations.',
    content: [
      'Before synthetic chemistry, genuine ultramarine was prized above gold, ground from lapis lazuli mined in the mountains of Badakhshan. Today, the quest for chromatic purity and museum lightfastness remains just as impassioned.',
      'When an artist touches a wet brush loaded with single-pigment French watercolor onto cylinder-moulded cotton paper, the granulation behavior is a physical phenomenon of mineral weight, surface sizing, and water tension.',
      'Understanding your materials elevates technical skill into poetic expression. When your tools carry uncompromising integrity, your canvas responds in kind.'
    ],
    quote: 'Color is the keyboard, the eyes are the hammers, the soul is the piano with many strings.'
  }
];
