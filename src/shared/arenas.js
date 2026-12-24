// The dogfight arenas, as the server and the menus need to know them. Shared.
// Each has its own shape of cover and its own thing at the bottom of the bowl
export const ARENAS = [
  { id: 'cauldron', arena: 1, name: 'The Cauldron', theme: 'cauldron', place: 'A foundry’s melting pot, long since retired', tip: 'The metal in the middle still boils over. Stay clear when it glows. Hit the rim flat out to fly.', core: 'lava', laps: 1, R: 190 },
  { id: 'eyewall', arena: 1, name: 'Eye of the Storm', theme: 'eyewall', place: 'A dish hung in the middle of a hurricane', tip: 'Ride the updraught at the bottom to fly right across, or hit the rim flat out to go over the top.', core: 'draft', laps: 1, R: 205 },
  { id: 'crown', arena: 1, name: 'The Crown', theme: 'crown', place: 'In orbit round a black hole', tip: 'The gate at the bottom throws you out near the rim. Hit the rim flat out to go over the top.', core: 'gate', laps: 1, R: 200 },
];
for (const a of ARENAS) a.pit = [0, 0];
export const isArena = id => ARENAS.some(a => a.id === id);
