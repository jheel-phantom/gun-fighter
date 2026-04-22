export const TWEAK_DEFAULTS = {
  gravity:      35,
  spinMult:     1,
  recoil:       210,
  bulletSpeed:  480,
  bounce:       1.55,
  maxHp:        5,
  fireCooldown: 0.35,
};

export const TWEAK_META = [
  { key: 'gravity',      label: 'GRAVITY',      min: 0,    max: 150,  step: 1,    fmt: v => `${Math.round(v)}` },
  { key: 'spinMult',     label: 'SPIN SPEED',   min: 0.2,  max: 4,    step: 0.1,  fmt: v => `${(+v).toFixed(1)}×` },
  { key: 'recoil',       label: 'RECOIL',       min: 50,   max: 600,  step: 1,    fmt: v => `${Math.round(v)}` },
  { key: 'bulletSpeed',  label: 'BULLET SPEED', min: 100,  max: 900,  step: 1,    fmt: v => `${Math.round(v)}` },
  { key: 'bounce',       label: 'WALL BOUNCE',  min: 0.1,  max: 2.0,  step: 0.05, fmt: v => `${(+v).toFixed(2)}` },
  { key: 'maxHp',        label: 'HP PER GUN',   min: 1,    max: 20,   step: 1,    fmt: v => `${Math.round(v)}` },
  { key: 'fireCooldown', label: 'FIRE RATE',    min: 0.05, max: 1.5,  step: 0.05, fmt: v => `${(+v).toFixed(2)}s` },
];
