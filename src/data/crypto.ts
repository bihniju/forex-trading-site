export interface CryptoAsset {
  rank: number;
  symbol: string;
  name: string;
  price: string;
  change24h: string;
  changePercent: string;
  volume: string;
  marketCap: string;
  icon: string;
}

export const cryptoAssets: CryptoAsset[] = [
  {
    rank: 1,
    symbol: 'BTC',
    name: 'Bitcoin',
    price: '61,492.52',
    change24h: '-1,283.29',
    changePercent: '-2.05',
    volume: '38.73B',
    marketCap: '1.23T',
    icon: '₿'
  },
  {
    rank: 2,
    symbol: 'ETH',
    name: 'Ethereum',
    price: '1,629.32',
    change24h: '-34.63',
    changePercent: '-2.08',
    volume: '14.03B',
    marketCap: '196.67B',
    icon: 'Ξ'
  },
  {
    rank: 3,
    symbol: 'USDT',
    name: 'Tether',
    price: '0.9977',
    change24h: '-0.0002',
    changePercent: '-0.02',
    volume: '58.58B',
    marketCap: '186.81B',
    icon: '₮'
  },
  {
    rank: 4,
    symbol: 'BNB',
    name: 'BNB',
    price: '585.63',
    change24h: '-10.24',
    changePercent: '-1.71',
    volume: '715.14M',
    marketCap: '79.18B',
    icon: 'B'
  },
  {
    rank: 5,
    symbol: 'SOL',
    name: 'Solana',
    price: '64.62',
    change24h: '-1.11',
    changePercent: '-1.69',
    volume: '2.92B',
    marketCap: '37.44B',
    icon: 'S'
  },
  {
    rank: 6,
    symbol: 'XRP',
    name: 'XRP',
    price: '1.12',
    change24h: '-0.0312',
    changePercent: '-2.71',
    volume: '1.86B',
    marketCap: '69.54B',
    icon: 'X'
  },
  {
    rank: 7,
    symbol: 'ADA',
    name: 'Cardano',
    price: '0.1615',
    change24h: '-0.0041',
    changePercent: '-2.49',
    volume: '426.19M',
    marketCap: '6.02B',
    icon: '₳'
  },
  {
    rank: 8,
    symbol: 'DOGE',
    name: 'Dogecoin',
    price: '0.0841',
    change24h: '-0.0009',
    changePercent: '-1.10',
    volume: '676.95M',
    marketCap: '12.99B',
    icon: 'Ð'
  },
  {
    rank: 9,
    symbol: 'AVAX',
    name: 'Avalanche',
    price: '28.45',
    change24h: '+0.89',
    changePercent: '+3.24',
    volume: '542.31M',
    marketCap: '11.23B',
    icon: 'A'
  },
  {
    rank: 10,
    symbol: 'DOT',
    name: 'Polkadot',
    price: '6.78',
    change24h: '-0.23',
    changePercent: '-3.28',
    volume: '312.45M',
    marketCap: '9.87B',
    icon: '●'
  },
];
