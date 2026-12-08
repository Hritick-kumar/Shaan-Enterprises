const APPLIANCE_IMAGES = {
  ac: '/images/hero-care.jpg',
  'air-cooler': '/images/appliances/cooler.svg',
  refrigerator: '/images/appliances/fridge.svg',
  'washing-machine': '/images/wm-cover.jpg',
  microwave: '/images/appliances/microwave.svg',
  geyser: '/images/appliances/geyser.svg',
  'water-purifier': '/images/appliances/ro-purifier.svg',
  speaker: '/images/appliances/speaker.svg',
};

export default function ApplianceLogo({ id, alt = 'Appliance', className = 'w-full h-full' }) {
  const src = APPLIANCE_IMAGES[id] || '/images/workshop-repair.jpg';
  return (
    <img
      src={src}
      alt={alt}
      className={`${className} object-cover`}
      loading="lazy"
    />
  );
}
