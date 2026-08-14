export type Subdomain = {
  name: string;
  description: string;
};

export type Domain = {
  key: string;
  title: string;
  verb: string;
  color: string;
  colorRgb: string;
  tagline: string;
  relationship: string;
  description: string;
  subdomains: Subdomain[];
  foundation: string;
  philosophy: string;
  myGrowth: string;
  practice: string;
  ourThinking: string;
};

export const DOMAINS: Domain[] = [
  {
    key: 'body',
    title: 'Body',
    verb: 'Sustain',
    color: '#22C55E',
    colorRgb: '34,197,94',
    tagline: 'Build the physical capacity to live the life you want.',
    relationship: 'Your relationship with your body.',
    description: 'Sleep, movement, nutrition, recovery, prevention, and the physical signals that shape how you feel and function. RAAS treats the body as a living system, not a set of isolated metrics.',
    subdomains: [
      { name: 'Sleep', description: 'Quality, timing, consistency, and recovery.' },
      { name: 'Movement', description: 'Strength, endurance, mobility, and daily activity.' },
      { name: 'Nutrition', description: 'Eating patterns, nourishment, and metabolic health.' },
      { name: 'Recovery', description: 'Stress load, restoration, and physical resilience.' },
      { name: 'Prevention', description: 'Risk reduction, screening, and long-term health maintenance.' },
      { name: 'Physical Function', description: 'Energy, capacity, symptoms, and how your body performs in life.' },
    ],
    foundation: 'Physical wellbeing emerges from interacting systems. Sleep affects cognition and appetite; movement influences mood and metabolic health; nutrition changes recovery; stress changes all of them. The useful question is not whether one metric is perfect, but whether the system is moving in a healthier direction over time.',
    philosophy: 'The goal is not to optimize every biomarker. It is to build a body that supports the life you actually want to live.',
    myGrowth: 'See meaningful trends across sleep, movement, recovery, nutrition, and other signals without letting daily noise define your progress.',
    practice: 'Build sustainable routines around movement, sleep, nutrition, recovery, and prevention that fit your actual constraints and priorities.',
    ourThinking: 'We are interested in the gap between what health science can measure and what genuinely helps a person live well. The best intervention is rarely the most extreme one; it is the one that remains useful over years.',
  },
  {
    key: 'mind',
    title: 'Mind',
    verb: 'Understand',
    color: '#3B82F6',
    colorRgb: '59,130,246',
    tagline: 'Understand your inner life and strengthen your capacity to respond.',
    relationship: 'Your relationship with your mind.',
    description: 'Attention, emotion, stress, self-understanding, resilience, and the mental patterns through which you experience the rest of your life.',
    subdomains: [
      { name: 'Emotional Health', description: 'Mood, emotional range, regulation, and wellbeing.' },
      { name: 'Stress', description: 'Demand, overload, coping, and restoration.' },
      { name: 'Attention', description: 'Focus, distraction, presence, and cognitive control.' },
      { name: 'Self-Knowledge', description: 'Patterns, values, needs, and personal insight.' },
      { name: 'Resilience', description: 'Adaptation, flexibility, and recovery after difficulty.' },
      { name: 'Mental Fitness', description: 'Practices that support clarity, calm, and cognitive health.' },
    ],
    foundation: 'Mental wellbeing is not simply the absence of distress. It includes the ability to notice internal states, regulate attention and emotion, recover from stress, and choose responses that align with longer-term goals.',
    philosophy: 'A strong mind is not one that never struggles. It is one that can notice, adapt, recover, and keep choosing deliberately.',
    myGrowth: 'Track the patterns that matter: stress load, mood, attention, resilience, and how your internal state changes across weeks and months.',
    practice: 'Use evidence-grounded tools such as reflection, mindfulness, cognitive strategies, environmental design, and recovery practices where they are useful.',
    ourThinking: 'Mental health becomes more understandable when it is connected to sleep, relationships, work, purpose, and physical state rather than treated as a sealed-off category.',
  },
  {
    key: 'connection',
    title: 'Connection',
    verb: 'Belong',
    color: '#EC4899',
    colorRgb: '236,72,153',
    tagline: 'Build relationships that make life larger, safer, and more meaningful.',
    relationship: 'Your relationship with other people.',
    description: 'Belonging, intimacy, friendship, family, community, communication, and the quality of the social world you both inherit and create.',
    subdomains: [
      { name: 'Close Relationships', description: 'Trust, intimacy, partnership, and mutual support.' },
      { name: 'Friendship', description: 'Reciprocal bonds, shared experience, and companionship.' },
      { name: 'Family', description: 'Family ties, roles, boundaries, and support.' },
      { name: 'Community', description: 'Belonging to groups, places, and shared identities.' },
      { name: 'Communication', description: 'Listening, expression, repair, and conflict skills.' },
      { name: 'Contribution', description: 'Showing up for others and participating in collective life.' },
    ],
    foundation: 'Human beings are profoundly social. Relationship quality is associated with health, resilience, meaning, and behavior, while isolation can amplify stress and make healthy choices harder to sustain.',
    philosophy: 'Connection is not a popularity score. A small number of real, reciprocal relationships can matter more than a very large network.',
    myGrowth: 'Notice changes in belonging, support, relationship quality, loneliness, and the amount of real connection in your life.',
    practice: 'Create repeatable ways to invest in friendships, partnership, family, communication, community, and contribution.',
    ourThinking: 'Many modern systems make contact easier while making belonging harder. We want technology to help people move toward real relationships, not substitute for them.',
  },
  {
    key: 'purpose',
    title: 'Purpose',
    verb: 'Orient',
    color: '#8B5CF6',
    colorRgb: '139,92,246',
    tagline: 'Know what matters and shape your life around it.',
    relationship: 'Your relationship with what matters.',
    description: 'Meaning, values, direction, work, contribution, identity, and the choices that determine what your limited time is ultimately for.',
    subdomains: [
      { name: 'Meaning', description: 'What makes life feel worthwhile and coherent.' },
      { name: 'Values', description: 'The principles you want your choices to express.' },
      { name: 'Direction', description: 'Longer-term aims and a sense of where you are going.' },
      { name: 'Work', description: 'The role of vocation, craft, and productive effort.' },
      { name: 'Contribution', description: 'How your effort matters beyond yourself.' },
      { name: 'Identity', description: 'The evolving story of who you are and who you are becoming.' },
    ],
    foundation: 'Purpose gives structure to decisions. Clear values and meaningful goals can organize behavior across health, money, relationships, and work, especially when short-term incentives point in different directions.',
    philosophy: 'Purpose is not one grand mission you must discover. It can be built through repeated choices about what deserves your attention, effort, and care.',
    myGrowth: 'Track whether your time and decisions increasingly reflect the values and directions you say matter to you.',
    practice: 'Clarify values, define meaningful directions, reduce misalignment, and create concrete ways to spend more time on what matters.',
    ourThinking: 'A useful model of purpose should leave room for uncertainty and change. People evolve; the point is not to freeze identity but to become more intentional about direction.',
  },
  {
    key: 'prosperity',
    title: 'Prosperity',
    verb: 'Steward',
    color: '#F59E0B',
    colorRgb: '245,158,11',
    tagline: 'Use money and resources to create security, agency, and possibility.',
    relationship: 'Your relationship with money and resources.',
    description: 'Financial security, spending, saving, earning, risk, time, and the way resources can either expand or quietly constrain the rest of your life.',
    subdomains: [
      { name: 'Security', description: 'Stability, buffers, obligations, and resilience to shocks.' },
      { name: 'Spending', description: 'How money translates into needs, experiences, and values.' },
      { name: 'Saving', description: 'Building flexibility and future options.' },
      { name: 'Earning', description: 'Income, skills, opportunity, and sustainable work.' },
      { name: 'Planning', description: 'Goals, tradeoffs, protection, and long-range decisions.' },
      { name: 'Time & Agency', description: 'How resources affect freedom, choices, and control over time.' },
    ],
    foundation: 'Money is not wellbeing, but financial instability can affect stress, health, relationships, and future choice. Prosperity is therefore less about status than about security, flexibility, and alignment between resources and priorities.',
    philosophy: 'The point of money is not to win a comparison. It is to support security, freedom, generosity, and the life you value.',
    myGrowth: 'See whether your financial position, habits, and sense of agency are becoming more stable and aligned over time.',
    practice: 'Build practical systems for spending, saving, planning, earning, and reducing avoidable financial stress.',
    ourThinking: 'Financial advice often starts with optimization. We prefer to start with the question: what is money for in this person’s life, and what level of security gives them meaningful freedom?',
  },
  {
    key: 'curiosity',
    title: 'Curiosity',
    verb: 'Explore',
    color: '#06B6D4',
    colorRgb: '6,182,212',
    tagline: 'Keep learning, exploring, creating, and staying open to the world.',
    relationship: 'Your relationship with the world.',
    description: 'Learning, novelty, creativity, play, culture, nature, exploration, and the openness that keeps life from collapsing into repetition.',
    subdomains: [
      { name: 'Learning', description: 'Developing knowledge, skill, and understanding.' },
      { name: 'Exploration', description: 'Seeking new places, ideas, and experiences.' },
      { name: 'Creativity', description: 'Making, expressing, experimenting, and imagining.' },
      { name: 'Play', description: 'Unstructured enjoyment, challenge, and spontaneity.' },
      { name: 'Nature & Place', description: 'Relationship with environments beyond the built routine.' },
      { name: 'Culture', description: 'Engagement with art, stories, traditions, and perspectives.' },
    ],
    foundation: 'Curiosity supports learning and adaptation, but it also contributes to a richer life. Novelty, exploration, creativity, play, and intellectual engagement can interrupt rigid routines and keep a person connected to possibility.',
    philosophy: 'A good life needs room for things that are valuable precisely because they are not merely productive.',
    myGrowth: 'See whether your life continues to contain learning, novelty, creative effort, play, and experiences that expand your perspective.',
    practice: 'Make exploration concrete through reading, making, learning, travel, nature, hobbies, cultural experiences, and deliberate novelty.',
    ourThinking: 'Curiosity is one of the clearest reminders that wellbeing is bigger than health. Humans do not only want to function; they want to discover, create, understand, and be surprised.',
  },
];

export const getDomain = (key?: string) => DOMAINS.find(d => d.key === key);
