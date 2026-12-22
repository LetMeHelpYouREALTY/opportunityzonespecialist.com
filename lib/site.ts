export const site = {
  name: "Dr. Jan Duffy - Berkshire Hathaway HomeServices Nevada Properties",
  shortName: "Dr. Jan Duffy",
  agentTitle: "Las Vegas REALTOR®",
  brand: "Opportunity Zone Specialist",
  tagline: "Las Vegas homes for sale with Opportunity Zone expertise",
  domain: "opportunityzonespecialist.com",
  url: "https://www.opportunityzonespecialist.com",
  email: "homes@heyberkshire.com",
  license: "S.0197614.LLC",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
  realscoutPortal: "http://drjanduffy.realscout.com/",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() ||
    "https://calendly.com/drjanduffy/showing",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dr+Jan+Duffy+Berkshire+Hathaway+HomeServices+Las+Vegas",
  agentPhotoSrc: "/realty/dr-jan-duffy.jpg",
  agentPhotoAlt:
    "Dr. Jan Duffy, REALTOR®",
  city: "Las Vegas",
  state: "NV",
  region: "Greater Las Vegas Valley",

  phone: {
    display: "(702) 500-1955",
    tel: "+17025001955",
    href: "tel:+17025001955",
  },

  address: {
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    addressCountry: "US",
  },

  hours: {
    monday: "09:00-18:00",
    tuesday: "09:00-18:00",
    wednesday: "09:00-18:00",
    thursday: "09:00-18:00",
    friday: "09:00-18:00",
    saturday: "10:00-16:00",
    sunday: "By Appointment",
  },

  serviceAreas: [
    "Las Vegas, NV",
    "Summerlin, NV",
    "Henderson, NV",
    "North Las Vegas, NV",
    "Clark County, NV",
  ],

  rating: {
    value: "5.0",
    count: "50",
  },
} as const;

export const navLinks = [
  { label: "Homes for Sale", href: "/las-vegas-homes-for-sale" },
  { label: "Opportunity Zones", href: "/cities/las-vegas-nevada" },
  { label: "Listings", href: "/listings" },
  { label: "Neighborhoods", href: "/neighborhoods" },
  { label: "Buyers", href: "/buyers" },
  { label: "Sellers", href: "/sellers" },
  { label: "Contact", href: "/contact" },
] as const;

export function getRealscoutAgentId(): string {
  return (
    process.env.NEXT_PUBLIC_REALSCOUT_AGENT_ID?.trim() || "QWdlbnQtMjI1MDUw"
  );
}

export function getCloudinaryCloudName(): string {
  return process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "";
}

export function getCloudinaryFolder(): string {
  return process.env.CLOUDINARY_FOLDER?.trim() || "";
}

export function getOpenHousesMapEmbedUrl(): string {
  return process.env.NEXT_PUBLIC_OPEN_HOUSES_MAP_EMBED_URL?.trim() || "";
}

export function getGoogleMapsApiKey(): string {
  return process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() || "";
}

/** 15-minute call with Dr. Jan Duffy (replaces the old office Directions button). */
export function getBookCallUrl(): string {
  return "https://calendly.com/drjanduffy/15min?utm_source=opportunityzonespecialist-com&utm_medium=website&utm_campaign=book-a-call";
}

export function getOfficeMapEmbedUrl(): string {
  // Open-houses map only; no office street address on this site.
  return getOpenHousesMapEmbedUrl();
}

/** No office street address on this site: show brokerage and license instead. */
export function formatFullAddress(): string {
  return `${site.brokerage} · License ${site.license}`;
}

export function cloudinaryUrl(
  publicId: string,
  options: { width?: number; height?: number; crop?: string } = {}
): string | null {
  const cloud = getCloudinaryCloudName();
  if (!cloud || !publicId) return null;
  const folder = getCloudinaryFolder();
  const path = folder ? `${folder}/${publicId}` : publicId;
  const { width = 1600, height = 900, crop = "fill" } = options;
  return `https://res.cloudinary.com/${cloud}/image/upload/c_${crop},w_${width},h_${height},q_auto,f_auto/${path}`;
}

export const FALLBACK_HERO_IMAGE = "/realty/heroes/hero-homes-for-sale.jpg";
