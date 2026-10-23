export const scene = { width: 1720, height: 1390 };

export const lanes = [
  { id: 'time', label: '01 / HIS TIMING', caption: 'A few minutes change everything.', color: '#588a96', y: 40 },
  { id: 'route', label: '02 / HER ROUTE', caption: 'A different way through town.', color: '#a3788c', y: 370 },
  { id: 'coffee', label: '03 / THE COFFEE', caption: 'An ordinary object, in the wrong place.', color: '#b48a4a', y: 700 },
  { id: 'motion', label: '04 / THE SMALL DISRUPTION', caption: 'Something has to break the rhythm.', color: '#7b8e61', y: 1030 },
];

export const nodes = [
  { id: 'clock', lane: 'time', x: 40, y: 95, kind: 'cause', title: 'The kitchen clock runs fast', description: 'Someone moves the hands seven minutes ahead. He trusts the clock.' },
  { id: 'early', lane: 'time', x: 355, y: 95, kind: 'step', title: 'He leaves home early', description: 'Seven unremarkable minutes put him on a different schedule.' },
  { id: 'bus', lane: 'time', x: 355, y: 245, kind: 'cause', title: 'His bus takes a detour', description: 'Roadworks move his stop to the café corner, just as she passes.' },
  { id: 'man', lane: 'time', x: 725, y: 170, kind: 'condition', title: 'He is at the café corner', description: 'At 08:42, he steps out onto the pavement.', incoming: 'EITHER PATH', number: '01' },

  { id: 'rain', lane: 'route', x: 40, y: 425, kind: 'cause', title: 'Rain catches her at the door', description: 'A small cloud sends her back upstairs for an umbrella.' },
  { id: 'train', lane: 'route', x: 355, y: 425, kind: 'step', title: 'She misses her train', description: 'Rather than wait, she walks to work along the café street.' },
  { id: 'pavement', lane: 'route', x: 355, y: 575, kind: 'cause', title: 'Her usual sidewalk is closed', description: 'A repair crew redirects her along the café side of the street.' },
  { id: 'woman', lane: 'route', x: 725, y: 500, kind: 'condition', title: 'She passes the café corner', description: 'At 08:42, her path crosses the café doorway.', incoming: 'EITHER PATH', number: '02' },

  { id: 'empty', lane: 'coffee', x: 40, y: 755, kind: 'cause', title: 'The coffee jar is empty', description: 'He cannot make his usual coffee before leaving home.' },
  { id: 'takeaway', lane: 'coffee', x: 355, y: 755, kind: 'step', title: 'He buys a takeaway coffee', description: 'The café has run out of lids. He carries the cup carefully.' },
  { id: 'mixup', lane: 'coffee', x: 355, y: 905, kind: 'cause', title: 'A barista hands him a sample', description: 'A mistaken order leaves him holding a small, open cup as he exits.' },
  { id: 'cup', lane: 'coffee', x: 725, y: 830, kind: 'condition', title: 'He carries an open coffee', description: 'There is liquid to spill, and no lid to contain it.', incoming: 'EITHER PATH', number: '03' },

  { id: 'crumbs', lane: 'motion', x: 40, y: 1085, kind: 'cause', title: 'Crumbs land by the doorway', description: 'Someone shakes a tablecloth. A pigeon comes down to investigate.' },
  { id: 'bird', lane: 'motion', x: 355, y: 1085, kind: 'step', title: 'A pigeon takes flight', description: 'As he steps outside, a flutter of wings makes him jerk his hand.' },
  { id: 'cyclist', lane: 'motion', x: 355, y: 1235, kind: 'cause', title: 'A cyclist rings a bell', description: 'A bicycle cuts close to the doorway. He flinches at the sudden sound.' },
  { id: 'jolt', lane: 'motion', x: 725, y: 1160, kind: 'condition', title: 'His cup tilts as she passes', description: 'The small disruption happens exactly as their paths cross.', incoming: 'EITHER PATH', number: '04' },

  { id: 'spill', x: 1325, y: 430, kind: 'outcome', title: 'He spills coffee on her dress.', description: 'A startled apology. A borrowed napkin. Two strangers finally notice each other.', note: 'A meeting becomes possible. What happens next is still theirs.' },
];

export const edges = [
  ['clock', 'early'], ['early', 'man'], ['bus', 'man'],
  ['rain', 'train'], ['train', 'woman'], ['pavement', 'woman'],
  ['empty', 'takeaway'], ['takeaway', 'cup'], ['mixup', 'cup'],
  ['crumbs', 'bird'], ['bird', 'jolt'], ['cyclist', 'jolt'],
];

export const required = ['man', 'woman', 'cup', 'jolt'];
