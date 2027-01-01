// The studio brief: the numbers everything in a race is made against. Change one here and it changes everywhere.
// In words, with the reasons: STUDIO.md. Held to it by: test/rig.py
export const RIG = {
  // one unit is one metre, y is up, a ship points along +z and its origin rides HOVER above the road
  ship: { long: [7, 9.5], wide: [4, 6.3], tall: [0.8, 4.3] }, clear: 0.6,
  // millimetres on a full-frame camera, going by the height of the picture. The cameras you drive with are not here: they are the driving feel
  show: 26, wide: 21,
  // key light against fill, on the ships. Kelvin, and how much cooler the fill must be, is for tracks in daylight; the rest keep their own colours
  ratio: [2, 5], kelvin: [3400, 6800], cooler: 200,
  // seconds. Anything built that pulses or turns is back where it began after this long. Sea, smoke, cloth and weather never repeat
  loop: 12,
};
export const fovOf = mm => Math.atan(12 / mm) * 360 / Math.PI;
export const SHOW = fovOf(RIG.show), WIDE = fovOf(RIG.wide);
// the nearest speed, in radians a second, that makes whole turns in one loop
export const beat = w => +(Math.max(1, Math.round(w * RIG.loop / 6.283185)) * 6.283185 / RIG.loop).toFixed(6);
// tracks whose own surroundings push the balance outside the brief: how strong to hang the key and fill panels instead
export const LAMPS = { city: { key: 1.5, fill: 0.5 }, loud: { key: 1.4, fill: 0.6 }, sun: { key: 1.4, fill: 0.6 }, station: { fill: 2.4 }, fleet: { fill: 1.3 } };
