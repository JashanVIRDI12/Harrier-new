/** Optimized WebP assets (converted from hf_* source images) */
export const images = {
  heroFleet: "/images/hero-fleet.webp",
  highwayMotion: "/images/highway-motion.webp",
  highwaySunset: "/images/highway-sunset.webp",
  borderCrossing: "/images/border-crossing.webp",
  warehouseLoading: "/images/warehouse-loading.webp",
  coldChain: "/images/cold-chain.webp",
  borderFlags: "/images/border-flags.webp",
  warehouseInterior: "/images/warehouse-interior.webp",
  safetyInspection: "/images/safety-inspection.webp",
  dockNight: "/images/dock-night.webp",
  handshake: "/images/handshake.webp",
  truckDetail: "/images/truck-detail.webp",
  team: "/images/team.webp",
  mountainConvoy: "/images/mountain-convoy.webp",
  cityNight: "/images/city-night.webp",
  snowHighway: "/images/snow-highway.webp",
} as const;

export type ImageKey = keyof typeof images;
