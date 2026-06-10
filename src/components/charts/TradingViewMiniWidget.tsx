'use client';

import { useEffect, useRef } from 'react';

interface TradingViewMiniWidgetProps {
  symbol?: string;
  theme?: 'light' | 'dark';
  width?: string | number;
  height?: number;
  color?: string;
  autosize?: boolean;
}

export default function TradingViewMiniWidget({
  symbol = 'FX:EURUSD',
  theme = 'dark',
  width = '100%',
  height = 220,
  color = '#0ea5e9',
  autosize = true,
}: TradingViewMiniWidgetProps) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol,
      width,
      height,
      locale: 'en',
      dateRange: '1D',
      colorTheme: theme,
      isTransparent: false,
      autosize: autosize,
      largeChartUrl: '',
    });

    container.current.innerHTML = '';
    container.current.appendChild(script);

    return () => {
      if (container.current) {
        container.current.innerHTML = '';
      }
    };
  }, [symbol, theme, width, height, autosize]);

  return (
    <div
      ref={container}
      style={{ width, height }}
      className="tradingview-widget-container"
    >
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}
