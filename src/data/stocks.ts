export interface Stock {
  symbol: string;
  name: string;
  sector: string;
  exchange: string;
  price: string;
  change: string;
  marketCap: string;
  pe: string;
  dividend: string;
}

export const stocks: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    sector: 'Technology',
    exchange: 'NASDAQ',
    price: '178.52',
    change: '+2.34',
    marketCap: '2.78T',
    pe: '28.5',
    dividend: '0.52%'
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    sector: 'Technology',
    exchange: 'NASDAQ',
    price: '378.91',
    change: '+4.12',
    marketCap: '2.81T',
    pe: '34.2',
    dividend: '0.73%'
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    sector: 'Technology',
    exchange: 'NASDAQ',
    price: '141.80',
    change: '-1.23',
    marketCap: '1.78T',
    pe: '24.8',
    dividend: '0%'
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    sector: 'Consumer Cyclical',
    exchange: 'NASDAQ',
    price: '178.25',
    change: '+3.45',
    marketCap: '1.85T',
    pe: '58.3',
    dividend: '0%'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    sector: 'Technology',
    exchange: 'NASDAQ',
    price: '875.28',
    change: '+12.56',
    marketCap: '2.16T',
    pe: '65.4',
    dividend: '0.03%'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    sector: 'Consumer Cyclical',
    exchange: 'NASDAQ',
    price: '248.42',
    change: '-5.67',
    marketCap: '789.34B',
    pe: '42.1',
    dividend: '0%'
  },
  {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    sector: 'Technology',
    exchange: 'NASDAQ',
    price: '505.75',
    change: '+8.92',
    marketCap: '1.29T',
    pe: '28.9',
    dividend: '0.35%'
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    sector: 'Financial Services',
    exchange: 'NYSE',
    price: '198.45',
    change: '+1.23',
    marketCap: '571.23B',
    pe: '11.2',
    dividend: '2.34%'
  },
  {
    symbol: 'V',
    name: 'Visa Inc.',
    sector: 'Financial Services',
    exchange: 'NYSE',
    price: '279.82',
    change: '+2.89',
    marketCap: '568.45B',
    pe: '30.5',
    dividend: '0.78%'
  },
  {
    symbol: 'WMT',
    name: 'Walmart Inc.',
    sector: 'Consumer Defensive',
    exchange: 'NYSE',
    price: '165.23',
    change: '+0.45',
    marketCap: '445.67B',
    pe: '25.8',
    dividend: '1.42%'
  },
  {
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    sector: 'Healthcare',
    exchange: 'NYSE',
    price: '156.78',
    change: '-0.89',
    marketCap: '378.45B',
    pe: '15.6',
    dividend: '2.98%'
  },
  {
    symbol: 'XOM',
    name: 'Exxon Mobil Corporation',
    sector: 'Energy',
    exchange: 'NYSE',
    price: '104.56',
    change: '+1.67',
    marketCap: '418.92B',
    pe: '12.8',
    dividend: '3.42%'
  },
];

export const commodities = [
  { symbol: 'XAU/USD', name: 'Gold', price: '2,345.67', change: '+12.34', unit: 'oz' },
  { symbol: 'XAG/USD', name: 'Silver', price: '28.45', change: '+0.34', unit: 'oz' },
  { symbol: 'WTI', name: 'US Crude Oil', price: '78.92', change: '-1.23', unit: 'bbl' },
  { symbol: 'BRENT', name: 'Brent Crude', price: '82.45', change: '-0.89', unit: 'bbl' },
  { symbol: 'NGAS', name: 'Natural Gas', price: '2.34', change: '+0.12', unit: 'MMBtu' },
  { symbol: 'COPPER', name: 'Copper', price: '4.12', change: '+0.05', unit: 'lb' },
];

export const indices = [
  { symbol: 'US30', name: 'Dow Jones', price: '39,125.67', change: '+156.78', region: 'Americas' },
  { symbol: 'SPX500', name: 'S&P 500', price: '5,234.12', change: '+23.45', region: 'Americas' },
  { symbol: 'NAS100', name: 'NASDAQ 100', price: '18,456.78', change: '+89.12', region: 'Americas' },
  { symbol: 'UK100', name: 'FTSE 100', price: '8,123.45', change: '-12.34', region: 'Europe' },
  { symbol: 'GER40', name: 'DAX 40', price: '18,234.56', change: '+45.67', region: 'Europe' },
  { symbol: 'FRA40', name: 'CAC 40', price: '7,890.12', change: '+12.34', region: 'Europe' },
  { symbol: 'JP225', name: 'Nikkei 225', price: '39,567.89', change: '-234.56', region: 'Asia' },
  { symbol: 'HK50', name: 'Hang Seng', price: '17,890.12', change: '-123.45', region: 'Asia' },
  { symbol: 'CHN50', name: 'China A50', price: '12,345.67', change: '+67.89', region: 'Asia' },
];
