export const projects = [
  {
    slug: 'strata',
    name: 'Strata',
    type: 'E-commerce concept',
    alt: 'A trail runner in a vermilion shell sprinting past misty mountain ridges.',
    intro: 'A running store designed around the conditions you train in.',
    story:
      'Strata is a studio concept for a trail running label. The design starts with a question a runner can answer before they know a product name. What’s the weather like out there?',
    detail:
      'Choose the conditions to see a different kit. Each recommendation pairs a piece of gear with the reason you’d bring it along.',
    url: null,
  },
  {
    slug: 'styleum',
    name: 'Styleum',
    type: 'Waitlist website',
    alt: 'A blue shirt, knitwear, sunglasses and burgundy leather laid out together.',
    intro: 'A first look at a personal stylist that works with the clothes you already own.',
    story:
      'Before joining a waitlist, people want to know what they’ll get. Styleum’s page starts with everyday decisions, from dressing for the weather to packing for a trip.',
    detail:
      'The signup sits next to the product introduction. A short list of use cases gives visitors enough context to decide whether to request early access.',
    url: 'https://waitlist.styleum.xyz/',
  },
  {
    slug: 'renaro',
    name: 'Renaro',
    type: 'Product website',
    alt: 'Chicago buildings reflected in the side window of a chauffeured sedan.',
    intro: 'A dispatch platform explained through a single airport pickup.',
    story:
      'A fleet operator needs to know what happens between a phone call and a driver receiving a trip. The website walks through that sequence with an example booking from O’Hare.',
    detail:
      'Visitors can listen to the call, read the transcript and see how a late flight changes the reservation. Each interaction keeps the same passenger and trip in view.',
    url: 'https://renaroapp.com/',
  },
] as const;

export type Project = (typeof projects)[number];
export const numberLabel = (value: number) => String(value).padStart(2, '0');
