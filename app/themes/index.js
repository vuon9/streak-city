// Cities on the page, in order, grouped by area on the City tab. at: latitude and longitude.
export const AREAS = ['Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'];
export const CITIES = [
  { id: 'tokyo', city: 'Tokyo', country: 'JP', area: 'Asia', at: [35.68, 139.69] },
  { id: 'kyoto', city: 'Kyoto', country: 'JP', area: 'Asia', at: [35.01, 135.77] },
  { id: 'osaka', city: 'Osaka', country: 'JP', area: 'Asia', at: [34.69, 135.5] },
  { id: 'ho-chi-minh-city', city: 'Ho Chi Minh City', country: 'VN', area: 'Asia', at: [10.78, 106.7] },
  { id: 'hanoi', city: 'Hanoi', country: 'VN', area: 'Asia', at: [21.03, 105.85] },
  { id: 'da-nang', city: 'Da Nang', country: 'VN', area: 'Asia', at: [16.07, 108.22] },
  { id: 'ban-me-thuot', city: 'Ban Me Thuot', country: 'VN', area: 'Asia', at: [12.67, 108.04] },
  { id: 'singapore', city: 'Singapore', country: 'SG', area: 'Asia', at: [1.29, 103.85] },
  { id: 'paris', city: 'Paris', country: 'FR', area: 'Europe', at: [48.86, 2.35] },
  { id: 'new-york', city: 'New York', country: 'US', area: 'North America', at: [40.71, -74.01] },
  { id: 'miami', city: 'Miami', country: 'US', area: 'North America', at: [25.76, -80.19] },
  { id: 'los-angeles', city: 'Los Angeles', country: 'US', area: 'North America', at: [34.05, -118.24] },
  { id: 'bangkok', city: 'Bangkok', country: 'TH', area: 'Asia', at: [13.75, 100.5] },
  { id: 'beijing', city: 'Beijing', country: 'CN', area: 'Asia', at: [39.9, 116.4] },
  { id: 'taipei', city: 'Taipei', country: 'TW', area: 'Asia', at: [25.03, 121.56] },
  { id: 'manila', city: 'Manila', country: 'PH', area: 'Asia', at: [14.6, 120.98] },
  { id: 'seoul', city: 'Seoul', country: 'KR', area: 'Asia', at: [37.55, 126.98] },
  { id: 'shanghai', city: 'Shanghai', country: 'CN', area: 'Asia', at: [31.23, 121.47] },
  { id: 'guangzhou', city: 'Guangzhou', country: 'CN', area: 'Asia', at: [23.12, 113.3] },
  { id: 'jakarta', city: 'Jakarta', country: 'ID', area: 'Asia', at: [-6.19, 106.82] },
  { id: 'delhi', city: 'Delhi', country: 'IN', area: 'Asia', at: [28.63, 77.22] },
  { id: 'dhaka', city: 'Dhaka', country: 'BD', area: 'Asia', at: [23.76, 90.39] },
];
export const loadTheme = async (id) => (await import(`./${id}.js`)).default;
