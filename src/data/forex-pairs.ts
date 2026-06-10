export interface ForexPair {
  symbol: string;
  name: string;
  category: 'major' | 'minor' | 'exotic';
  spread: string;
  leverage: string;
  minSize: string;
  swapLong: string;
  swapShort: string;
  description: string;
}

export const forexPairs: ForexPair[] = [
  {
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    category: 'major',
    spread: '0.1',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '5.23',
    swapShort: '-8.45',
    description: 'The most traded currency pair in the world, representing the Eurozone and US economies.'
  },
  {
    symbol: 'GBP/USD',
    name: 'British Pound / US Dollar',
    category: 'major',
    spread: '0.2',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '3.15',
    swapShort: '-11.20',
    description: 'Known as "Cable", this pair reflects UK and US economic relations.'
  },
  {
    symbol: 'USD/JPY',
    name: 'US Dollar / Japanese Yen',
    category: 'major',
    spread: '0.1',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '8.92',
    swapShort: '-12.34',
    description: 'One of the most traded pairs, sensitive to BoJ and Fed policies.'
  },
  {
    symbol: 'USD/CHF',
    name: 'US Dollar / Swiss Franc',
    category: 'major',
    spread: '0.2',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '6.45',
    swapShort: '-9.87',
    description: 'A safe-haven pair often inversely correlated with EUR/USD.'
  },
  {
    symbol: 'AUD/USD',
    name: 'Australian Dollar / US Dollar',
    category: 'major',
    spread: '0.2',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '4.32',
    swapShort: '-7.65',
    description: 'Reflects Australian economy and commodity prices.'
  },
  {
    symbol: 'USD/CAD',
    name: 'US Dollar / Canadian Dollar',
    category: 'major',
    spread: '0.3',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '5.67',
    swapShort: '-8.92',
    description: 'Heavily influenced by oil prices and US-Canada trade relations.'
  },
  {
    symbol: 'NZD/USD',
    name: 'New Zealand Dollar / US Dollar',
    category: 'major',
    spread: '0.3',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '3.89',
    swapShort: '-6.54',
    description: 'Known as the "Kiwi", sensitive to dairy prices and RBNZ policy.'
  },
  {
    symbol: 'EUR/GBP',
    name: 'Euro / British Pound',
    category: 'minor',
    spread: '0.3',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '2.34',
    swapShort: '-5.67',
    description: 'Reflects Eurozone vs UK economic dynamics.'
  },
  {
    symbol: 'EUR/JPY',
    name: 'Euro / Japanese Yen',
    category: 'minor',
    spread: '0.4',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '7.89',
    swapShort: '-10.23',
    description: 'Popular cross pair reflecting risk sentiment.'
  },
  {
    symbol: 'GBP/JPY',
    name: 'British Pound / Japanese Yen',
    category: 'minor',
    spread: '0.8',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '9.12',
    swapShort: '-13.45',
    description: 'High volatility pair, popular with day traders.'
  },
  {
    symbol: 'AUD/JPY',
    name: 'Australian Dollar / Japanese Yen',
    category: 'minor',
    spread: '0.5',
    leverage: '1:1000',
    minSize: '0.01',
    swapLong: '6.78',
    swapShort: '-9.12',
    description: 'Risk-sensitive cross pair tied to commodity markets.'
  },
  {
    symbol: 'USD/SGD',
    name: 'US Dollar / Singapore Dollar',
    category: 'exotic',
    spread: '1.2',
    leverage: '1:200',
    minSize: '0.01',
    swapLong: '4.56',
    swapShort: '-7.89',
    description: 'Reflects Asian trade hub dynamics.'
  },
  {
    symbol: 'USD/MXN',
    name: 'US Dollar / Mexican Peso',
    category: 'exotic',
    spread: '18.5',
    leverage: '1:100',
    minSize: '0.01',
    swapLong: '156.23',
    swapShort: '-234.56',
    description: 'High-yield emerging market pair.'
  },
  {
    symbol: 'USD/ZAR',
    name: 'US Dollar / South African Rand',
    category: 'exotic',
    spread: '25.0',
    leverage: '1:100',
    minSize: '0.01',
    swapLong: '189.45',
    swapShort: '-312.67',
    description: 'Emerging market pair with high volatility.'
  },
  {
    symbol: 'EUR/TRY',
    name: 'Euro / Turkish Lira',
    category: 'exotic',
    spread: '35.0',
    leverage: '1:100',
    minSize: '0.01',
    swapLong: '245.67',
    swapShort: '-389.12',
    description: 'Emerging market pair with significant carry.'
  },
];

export const getForexByCategory = (category: ForexPair['category']) =>
  forexPairs.filter(pair => pair.category === category);

export const majorPairs = getForexByCategory('major');
export const minorPairs = getForexByCategory('minor');
export const exoticPairs = getForexByCategory('exotic');
