// Documentary photographs only. Full provenance and derivative licences: assets/README.md.
export const FARM_PHOTOS = [
  {src:'assets/kenya-dairy.webp',smallSrc:'assets/kenya-dairy-480.webp',width:1600,height:1067,alt:'photoAlt',caption:'photoCaption',author:'LishaBora2017',url:'https://commons.wikimedia.org/wiki/File:Smallholder_Dairy_Farmer.jpg'},
  {src:'assets/kenya-bomet.webp',smallSrc:'assets/kenya-bomet-480.webp',width:1000,height:750,alt:'bometAlt',caption:'bometCaption',author:'Korirhilla',url:'https://commons.wikimedia.org/wiki/File:Dairy_Farming_in_Bomet,_Kenya.jpg'},
  {src:'assets/kenya-muranga.webp',smallSrc:'assets/kenya-muranga-480.webp',width:1000,height:750,alt:'murangaAlt',caption:'murangaCaption',author:'Maina Pat Mbae',url:'https://commons.wikimedia.org/wiki/File:A_man_milks_a_cow_in_the_agricultural_rich_Murang%27a_county_Kenya.jpg'}
];

// Retire the seasonal welcome after January, using Kenya's date wherever visitors are.
export function isNewYearSeason(now = new Date()) {
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) return false;
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Nairobi',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const part = type => parts.find(item => item.type === type).value;
  const day = `${part('year')}-${part('month')}-${part('day')}`;
  return day >= '2026-12-24' && day < '2027-02-01';
}
