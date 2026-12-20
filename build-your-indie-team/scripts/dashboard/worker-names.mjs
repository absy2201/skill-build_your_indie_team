export const workerNames = [
  'Aarav', 'Ada', 'Adele', 'Adrian', 'Akira', 'Alba', 'Alex', 'Alina', 'Amara', 'Amir',
  'Ana', 'Anika', 'Ansel', 'Aria', 'Ari', 'Arjun', 'Asha', 'Atlas', 'Aya', 'Bea',
  'Bodhi', 'Bryn', 'Calla', 'Camille', 'Carmen', 'Cato', 'Cleo', 'Cora', 'Cosmo', 'Dalia',
  'Dante', 'Dara', 'Dax', 'Delia', 'Dev', 'Dima', 'Drew', 'Eden', 'Eiko', 'Eli',
  'Elio', 'Elise', 'Ember', 'Emil', 'Emi', 'Enzo', 'Erin', 'Esme', 'Ezra', 'Farah',
  'Felix', 'Fia', 'Finn', 'Freya', 'Gael', 'Gio', 'Hana', 'Haru', 'Hazel', 'Hiro',
  'Idris', 'Imani', 'Inez', 'Ingrid', 'Iris', 'Ivo', 'Jade', 'Jae', 'Jasper', 'Jaya',
  'Jin', 'Jules', 'Jun', 'Juno', 'Kai', 'Kaya', 'Kei', 'Kenji', 'Kian', 'Kira',
  'Kofi', 'Lana', 'Lea', 'Leif', 'Leo', 'Lina', 'Liv', 'Luca', 'Lumi', 'Luz',
  'Mae', 'Mako', 'Malik', 'Mara', 'Mei', 'Mika', 'Milo', 'Mina', 'Mira', 'Mona',
  'Nadia', 'Nell', 'Nia', 'Nico', 'Nila', 'Noa', 'Noor', 'Nova', 'Omar', 'Orla',
  'Otis', 'Paloma', 'Pax', 'Petra', 'Priya', 'Quinn', 'Rafi', 'Rami', 'Remi', 'Ren',
  'Rhea', 'Rina', 'Rio', 'Robin', 'Rowan', 'Rue', 'Rumi', 'Sage', 'Salma', 'Sam',
  'Sana', 'Sasha', 'Selin', 'Shay', 'Sia', 'Sofia', 'Sol', 'Sora', 'Tala', 'Tariq',
  'Tess', 'Téo', 'Tova', 'Uma', 'Val', 'Vera', 'Vik', 'Wren', 'Xavi', 'Yara',
  'Yuki', 'Yuna', 'Zain', 'Zara', 'Zia', 'Zuri', 'Moss', 'Nori', 'Suki', 'Zev',
];

export function pickWorkerName(excludedNames, random = Math.random) {
  const key = name => name.trim().normalize('NFC').toLowerCase();
  const excluded = new Set(excludedNames.map(key));
  const available = workerNames.filter(name => !excluded.has(key(name)));
  return available[Math.floor(random() * available.length)];
}
