// Where every tree and plant of the Ancient World museum stands: [x, y, z, turn, size]. greenery.js plants them, the scene builder makes the trunks solid.
export const rnd = s => { let a = s * 7919 + 13; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
export function planting() { const r = rnd(17), pine = [], oak = [], ced = []; for (const s of [-1, 1]) for (const [x, z, k, t] of [[14.5, 77, .9, 0], [21.5, 72.5, 1.0, 1], [33.5, 44, 1.1, 0], [41, 51, 1.2, 1], [34.5, 59, 1.05, 2], [47, 63, 1.2, 0], [36, 73, 1.1, 1], [50, 78, 1.15, 2], [55, 47, 1.15, 0], [57, 30, 1.0, 2]]) [pine, oak, ced][t].push([s * (x + r() * .8), -1.6, z + r() * .8, r() * 6.28, k]);
  return [['pine', 'P', pine], ['oak2', 'P', oak], ['cedar', 'P', ced], ['shrub', 'P', POTS.P.map(([x, z], i) => [x, .72, z, i * 1.7, .62])], ['pachira', 'V', POTS.V.map(([x, z], i) => [x, .6, z, i * 1.7, .95])]]; }
export const POTS = { P: [[-12.2, 24.4], [12.2, 24.4]], V: [[-4.4, 14.0], [-9.0, 21.0], [4.6, 20.9], [-4.4, 20.9]] };
// how thick a trunk is where people walk, for size 1
export const TRUNK = { pine: .2, oak2: .24, cedar: .35 };
