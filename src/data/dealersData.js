import { BRANDS_DATA } from './brandsData';
import { CARS_DATA } from './carsData';

// Maruti Suzuki sells through NEXA (premium) and Arena channels
const NEXA_MODEL_IDS = new Set([
  'fronx', 'grand-vitara', 'e-vitara', 'baleno', 'jimny', 'xl6', 'invicto', 'ciaz',
  'toyota-hyryder' // example fallback; maruti-suzuki models check below
]);

export function getModelChannel(car) {
  if (!car) return '';
  if (car.brand?.toLowerCase().includes('maruti')) {
    return NEXA_MODEL_IDS.has(car.id) ? 'NEXA' : 'Arena';
  }
  return '';
}

// Representative showroom photography copied to /public/dealers/
export const DEALER_SHOWROOM_PHOTOS = {
  'maruti-suzuki|NEXA': [
    { src: '/dealers/nexa-kollam.jpg', label: 'NEXA Lounge Exterior' }
  ],
  'maruti-suzuki|Arena': [
    { src: '/dealers/maruti-eluru.jpg', label: 'Maruti Suzuki Arena Showroom' }
  ],
  hyundai: [
    { src: '/dealers/hyundai-bhubaneswar.jpg', label: 'Hyundai Signature Showroom' }
  ],
  toyota: [
    { src: '/dealers/toyota-cuttack.jpg', label: 'Toyota Authorised Dealership' }
  ],
  honda: [
    { src: '/dealers/honda-showroom-inside.jpg', label: 'Showroom Display Floor' },
    { src: '/dealers/honda-lounge.jpg', label: 'Customer Hospitality Lounge' }
  ],
  skoda: [
    { src: '/dealers/skoda-johnsons.jpg', label: 'Skoda Dealership Front' },
    { src: '/dealers/skoda-vindis.jpg', label: 'Skoda Delivery Forecourt' }
  ],
  byd: [
    { src: '/dealers/byd-berlin.jpg', label: 'BYD EV Experience Center' }
  ]
};

const FULL_SERVICES = ['Sales', 'Service', 'Test drive'];
const SALES_SERVICES = ['Sales', 'Test drive'];

// Curated flagship dealers per major city
const KNOWN_DEALERS = [
  ['hyundai', '', 'Hyderabad', 'Lakshmi Hyundai', 'Banjara Hills', FULL_SERVICES],
  ['tata', '', 'Hyderabad', 'Sai Tata Motors', 'Kukatpally', FULL_SERVICES],
  ['mahindra', '', 'Hyderabad', 'Kun Mahindra', 'LB Nagar', FULL_SERVICES],
  ['maruti-suzuki', 'Arena', 'Hyderabad', 'Varun Arena', 'Secunderabad', FULL_SERVICES],
  ['maruti-suzuki', 'NEXA', 'Hyderabad', 'Saboo NEXA', 'Begumpet', FULL_SERVICES],
  ['toyota', '', 'Hyderabad', 'Harsha Toyota', 'Madhapur', FULL_SERVICES],
  ['kia', '', 'Hyderabad', 'Pride Kia', 'Kondapur', FULL_SERVICES],
  ['honda', '', 'Hyderabad', 'Metro Honda', 'Jubilee Hills', FULL_SERVICES],
  ['skoda', '', 'Hyderabad', 'Prime Skoda', 'Gachibowli', FULL_SERVICES],
  ['mg', '', 'Hyderabad', 'Green MG', 'Hitech City', FULL_SERVICES],

  ['tata', '', 'Delhi (NCT)', 'Sagar Tata Motors', 'Okhla Phase II', FULL_SERVICES],
  ['mahindra', '', 'Delhi (NCT)', 'Koncept Mahindra', 'Moti Nagar', FULL_SERVICES],
  ['hyundai', '', 'Delhi (NCT)', 'Capital Hyundai', 'Lajpat Nagar', FULL_SERVICES],
  ['maruti-suzuki', 'Arena', 'Delhi (NCT)', 'Rohan Arena', 'Mayapuri', FULL_SERVICES],
  ['maruti-suzuki', 'NEXA', 'Delhi (NCT)', 'Magic Auto NEXA', 'Saket', FULL_SERVICES],
  ['toyota', '', 'Delhi (NCT)', 'Galaxy Toyota', 'Rajouri Garden', FULL_SERVICES],

  ['tata', '', 'Mumbai', 'Wasan Tata Motors', 'Chembur', FULL_SERVICES],
  ['mahindra', '', 'Mumbai', 'NBC Mahindra', 'Worli', FULL_SERVICES],
  ['hyundai', '', 'Mumbai', 'Modi Hyundai', 'Andheri East', FULL_SERVICES],
  ['maruti-suzuki', 'Arena', 'Mumbai', 'Sai Service Arena', 'Goregaon', FULL_SERVICES],
  ['maruti-suzuki', 'NEXA', 'Mumbai', 'Vitesse NEXA', 'Bandra West', FULL_SERVICES],
  ['toyota', '', 'Mumbai', 'Lakozy Toyota', 'Malad West', FULL_SERVICES],

  ['tata', '', 'Bangalore', 'KHT Tata Motors', 'Whitefield', FULL_SERVICES],
  ['mahindra', '', 'Bangalore', 'Sireesh Mahindra', 'Koramangala', FULL_SERVICES],
  ['hyundai', '', 'Bangalore', 'Advaith Hyundai', 'Indiranagar', FULL_SERVICES],
  ['maruti-suzuki', 'Arena', 'Bangalore', 'Pratham Arena', 'HSR Layout', FULL_SERVICES],
  ['maruti-suzuki', 'NEXA', 'Bangalore', 'Mandovi NEXA', 'Jayanagar', FULL_SERVICES],
  ['toyota', '', 'Bangalore', 'Nandi Toyota', 'Hebbal', FULL_SERVICES],
];

const CITY_AREAS = {
  'delhi (nct)': ['Okhla Phase II', 'Moti Nagar', 'Rajouri Garden', 'Karol Bagh', 'Mayapuri', 'Saket', 'Pitampura', 'Lajpat Nagar'],
  delhi: ['Okhla Phase II', 'Moti Nagar', 'Rajouri Garden', 'Karol Bagh', 'Mayapuri', 'Saket', 'Pitampura', 'Lajpat Nagar'],
  mumbai: ['Andheri East', 'Worli', 'Goregaon', 'Powai', 'Malad West', 'Chembur', 'Bandra West', 'Kandivali'],
  bangalore: ['Koramangala', 'Whitefield', 'Indiranagar', 'Jayanagar', 'Hebbal', 'Yeshwanthpur', 'Electronic City', 'HSR Layout'],
  hyderabad: ['Banjara Hills', 'Jubilee Hills', 'Madhapur', 'Kukatpally', 'Gachibowli', 'Begumpet', 'Ameerpet', 'LB Nagar', 'Kondapur'],
  chennai: ['Guindy', 'Anna Nagar', 'Thoraipakkam', 'Ambattur', 'Porur', 'Teynampet', 'Velachery', 'T. Nagar'],
  pune: ['Baner', 'Hadapsar', 'Wakad', 'Kothrud', 'Viman Nagar', 'Pimpri', 'Aundh', 'Bund Garden Road'],
  kolkata: ['Salt Lake', 'Park Street', 'EM Bypass', 'Rajarhat', 'Behala', 'Topsia', 'Dum Dum', 'Howrah'],
  ahmedabad: ['SG Highway', 'Prahlad Nagar', 'Naroda', 'Bopal', 'Navrangpura', 'Vastrapur', 'Maninagar', 'Chandkheda'],
  jaipur: ['Tonk Road', 'Ajmer Road', 'Malviya Nagar', 'Vaishali Nagar', 'Sitapura', 'Jhotwara', 'Mansarovar', 'C-Scheme'],
  lucknow: ['Gomti Nagar', 'Kanpur Road', 'Faizabad Road', 'Aliganj', 'Hazratganj', 'Sitapur Road', 'Indira Nagar'],
  kochi: ['Edappally', 'Vyttila', 'Kalamassery', 'Kakkanad', 'Aroor', 'Palarivattom', 'MG Road'],
  bhopal: ['MP Nagar', 'Hoshangabad Road', 'Arera Colony', 'Kolar Road', 'Habibganj', 'Bairagarh'],
  indore: ['Vijay Nagar', 'AB Road', 'Palasia', 'Rau', 'Scheme 54', 'Geeta Bhawan']
};

const FALLBACK_AREAS = ['MG Road', 'Station Road', 'Ring Road', 'Auto Nagar', 'Bypass Highway', 'Civil Lines'];
const DEALER_PREFIXES = ['Harbor', 'Sunrise', 'Crestline', 'Northstar', 'Riverside', 'Keystone', 'Silverline', 'Evergreen', 'Summit', 'Meridian', 'Apex', 'Orbit'];

export const SHOWROOM_HOURS = {
  week: [570, 1170], // 9:30 AM - 7:30 PM
  sun: [600, 1080]   // 10:00 AM - 6:00 PM
};

function hashString(str) {
  let h = 7;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(h, 31) + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatClockMinutes(min) {
  const h = Math.floor(min / 60);
  const mm = min % 60;
  return `${h % 12 || 12}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${h < 12 ? 'AM' : 'PM'}`;
}

export function getShowroomOpenState(now = new Date()) {
  const isSun = now.getDay() === 0;
  const [openMin, closeMin] = isSun ? SHOWROOM_HOURS.sun : SHOWROOM_HOURS.week;
  const currentMin = now.getHours() * 60 + now.getMinutes();

  if (currentMin >= openMin && currentMin < closeMin) {
    return {
      open: true,
      shortText: 'Open now',
      text: `Open now · closes ${formatClockMinutes(closeMin)}`
    };
  }
  const nextText =
    currentMin < openMin
      ? `today ${formatClockMinutes(openMin)}`
      : `tomorrow ${formatClockMinutes(now.getDay() === 6 ? SHOWROOM_HOURS.sun[0] : SHOWROOM_HOURS.week[0])}`;
  return {
    open: false,
    shortText: 'Closed',
    text: `Closed · opens ${nextText}`
  };
}

// Map brand slug to cars sold from CARS_DATA
export function getCarsForDealerBrand(brandSlug, channel = '') {
  const normalized = brandSlug.toLowerCase();
  return CARS_DATA.filter((car) => {
    const carBrandSlug = car.brand.toLowerCase().replace(/\s+/g, '-');
    if (normalized === 'maruti-suzuki') {
      const isMaruti = car.brand.toLowerCase().includes('maruti');
      if (!isMaruti) return false;
      if (channel) return getModelChannel(car) === channel;
      return true;
    }
    return carBrandSlug === normalized || car.brand.toLowerCase() === normalized;
  });
}

// Get brands that have showrooms in the directory (catalog brands + popular brands)
export const DEALER_BRANDS = BRANDS_DATA.filter((b) =>
  ['tata', 'mahindra', 'hyundai', 'maruti-suzuki', 'toyota', 'kia', 'honda', 'skoda', 'mg', 'volkswagen', 'byd'].includes(b.slug)
);

/**
 * Deterministic roster of authorised dealers for a given brand + channel + city
 */
export function getBrandRoster(brandSlug, channel = '', cityName = 'Delhi (NCT)') {
  const brand = BRANDS_DATA.find((b) => b.slug === brandSlug);
  if (!brand) return [];

  const cleanCity = cityName.trim() || 'Delhi (NCT)';
  const cityKey = cleanCity.toLowerCase();
  const shortCity = cleanCity.split(' ')[0];

  // 1. Curated listed dealers first
  const list = KNOWN_DEALERS.filter(
    ([bs, ch, ci]) =>
      bs === brandSlug &&
      ch === channel &&
      (ci.toLowerCase() === cityKey || ci.toLowerCase().split(' ')[0] === shortCity.toLowerCase())
  ).map(([, , , name, area, services]) => ({
    name,
    area,
    services,
    listed: true
  }));

  // 2. Top up deterministically to 2-3 showrooms per brand
  const seed = hashString(`${brandSlug}|${channel}|${shortCity.toLowerCase()}`);
  const areas =
    CITY_AREAS[cityKey] ||
    CITY_AREAS[shortCity.toLowerCase()] ||
    FALLBACK_AREAS.map((a) => `${shortCity} ${a}`);

  const wantCount = Math.max(list.length, 2 + (seed % 2));

  for (let i = 0; list.length < wantCount && i < areas.length; i++) {
    const area = areas[(seed + i * 5) % areas.length];
    if (list.some((d) => d.area === area)) continue;
    const prefix = DEALER_PREFIXES[(seed + i * 7) % DEALER_PREFIXES.length];
    const name = `${prefix} ${channel || brand.name}`;
    if (list.some((d) => d.name === name)) continue;
    list.push({
      name,
      area,
      services: (seed >> i) & 1 ? FULL_SERVICES : SALES_SERVICES,
      listed: false
    });
  }

  return list.map((d) => {
    const id = slugify(d.name);
    const cars = getCarsForDealerBrand(brandSlug, channel);
    // Compute best active offer across cars sold here
    const bestCarWithOffer = [...cars]
      .filter((c) => c.discountAmount > 0)
      .sort((a, b) => b.discountAmount - a.discountAmount)[0] || null;

    const photoKey = channel ? `${brandSlug}|${channel}` : brandSlug;
    const photos = DEALER_SHOWROOM_PHOTOS[photoKey] || [];
    const mapsQuery = `${d.name} ${brand.name} showroom ${d.area} ${shortCity}`;

    return {
      ...d,
      id,
      brand,
      brandSlug,
      channel,
      city: shortCity,
      fullCity: cleanCity,
      cars,
      bestOfferCar: bestCarWithOffer,
      photos,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
      mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`,
      storePath: `/dealer/${brandSlug}/${encodeURIComponent(shortCity)}/${id}${channel ? `?ch=${channel}` : ''}`
    };
  });
}

/**
 * All authorised dealers across all supported brands in a city
 */
export function getAllDealersInCity(cityName = 'Delhi (NCT)') {
  return DEALER_BRANDS.flatMap((b) => {
    const channels = b.slug === 'maruti-suzuki' ? ['Arena', 'NEXA'] : [''];
    return channels.flatMap((ch) => getBrandRoster(b.slug, ch, cityName));
  });
}

/**
 * Resolve a single dealer storefront from URL params
 */
export function findDealerByParams({ brandSlug, city, dealerId, channel = '' }) {
  if (!brandSlug || !dealerId) return null;
  const targetCity = city || 'Delhi';
  const channels = brandSlug === 'maruti-suzuki' && !channel ? ['Arena', 'NEXA'] : [channel];

  for (const ch of channels) {
    const roster = getBrandRoster(brandSlug, ch, targetCity);
    const found = roster.find((d) => d.id === dealerId);
    if (found) return found;
  }
  return null;
}
