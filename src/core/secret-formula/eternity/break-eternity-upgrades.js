export const breakEternityUpgrades = {
  memoryChunksMult: {
    id: 1,
    cost: 1e40,
    description: () => `Memory chunks are more efficient based on Time Shards.`,
    effect: () => Currency.timeShards.value.max(1).log10().max(1).log2().add(1),
    formatEffect: value => formatX(value, 2, 2),
  },
  tickspeedSoftcapIncrease: {
    id: 2,
    cost: 1e40,
    description: () => `Free tickspeed softcap threshold is increased by Reality Machines.`,
    effect: () => Currency.realityMachines.value.max(1).log10().pow(1.5).floor(),
    formatEffect: value => `+${format(value, 3)}`,
  },
  dtFromUniFragments: {
    id: 3,
    cost: 1e40,
    description: () => `Universal Fragments affects Dilated Time gain at an increased rate.`,
    effect: () => Currency.universeFragments.value.max(1).pow(10),
    formatEffect: value => formatX(value, 2, 2),
  },
  imaginaryCapFromTickspeed: {
    id: 4,
    cost: 1e40,
    description: () => `Free tickspeed upgrades multiply the Imaginary Machine cap.`,
    effect: () => FreeTickspeed.amount.max(1),
    formatEffect: value => formatX(value, 2, 2),
  },
  realityCapFromEternities: {
    id: 5,
    cost: 1e40,
    description: () => `Reality Machine cap is multiplied by your Eternity count.`,
    effect: () => Currency.eternities.value.max(1),
    formatEffect: value => formatX(value, 2, 2),
  },
  dimBoostTickspeedSoftcapIncrease: {
    id: 6,
    cost: 1e40,
    description: () => `Dimension Boosts increase the free tickspeed threshold softcap.`,
    effect: () => DimBoost.totalBoosts,
    formatEffect: value => `+${format(value, 3)}`,
  }
};
