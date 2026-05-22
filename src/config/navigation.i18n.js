/**
 * Build navigation structures from translation function `t`.
 */
export function buildTopNavLinks(t) {
  return [
    { id: 'experience', label: t('nav.experience'), href: '/#experiences' },
    { id: 'brands', label: t('nav.brands'), href: '/#lifestyle' },
    { id: 'about', label: t('nav.about'), href: '/#story' },
  ];
}

export function buildMenuPrimary(t) {
  return [
    {
      id: 'experience',
      label: t('nav.experience'),
      href: '/#experiences',
      sub: [
        { label: t('nav.hotelExperience'), href: '/#experiences' },
        { label: t('nav.lifestyleCulture'), href: '/#lifestyle' },
        { label: t('nav.gallery'), href: '/#gallery' },
      ],
    },
    {
      id: 'brands',
      label: t('nav.brands'),
      href: '/#lifestyle',
      sub: [
        { label: t('nav.signatureStyle'), href: '/#story' },
        { label: t('nav.singularSpaces'), to: '/suites' },
        { label: t('nav.localArtisans'), href: '/#lifestyle' },
      ],
    },
    {
      id: 'about',
      label: t('nav.about'),
      href: '/#story',
      sub: [
        { label: t('nav.ourStory'), href: '/#story' },
        { label: t('nav.community'), href: '/#story' },
        { label: t('nav.auroraHospitality'), href: '/#story' },
      ],
    },
  ];
}

export function buildMenuSecondary(t) {
  return [
    { label: t('nav.hotels'), to: '/suites' },
    { label: t('nav.destinations'), href: '/#destinations' },
    { label: t('nav.careers'), href: '/#partner' },
    { label: t('nav.contact'), href: '/#partner' },
    { label: t('nav.reserveStay'), href: '/#booking-section', accent: true },
    { label: t('nav.globalReservations'), href: '/#booking-section' },
  ];
}

export const MENU_SOCIAL = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Facebook', href: '#' },
];

export const MENU_CONTACT = {
  email: 'concierge@aurora-hotels.com',
};

export const MENU_VISUAL = {
  image:
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
  video:
    'https://assets.mixkit.co/videos/preview/mixkit-elegant-hotel-lobby-with-chandeliers-4305-large.mp4',
};
