export interface StockData {
  time: string;
  price: number;
  volume: number;
}

export interface FinancialData {
  year: string;
  revenue: number;
  profit: number;
  income: number;
}

export interface NewsItem {
  id: number;
  title: string;
  source: string;
  time: string;
  category: string;
}

export interface Company {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  market: 'KOSPI' | 'KOSDAQ' | 'NASDAQ' | 'ETF';
  type?: string;
}

export const generateStockData = (basePrice: number, points: number = 30): StockData[] => {
  const data: StockData[] = [];
  let currentPrice = basePrice;
  const now = new Date();

  for (let i = 0; i < points; i++) {
    const time = new Date(now.getTime() - (points - i) * 24 * 60 * 60 * 1000);
    currentPrice = currentPrice + (Math.random() - 0.5) * (basePrice * 0.05);
    data.push({
      time: time.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }),
      price: Math.round(currentPrice),
      volume: Math.floor(Math.random() * 1000000)
    });
  }
  return data;
};

export const mockWatchlist: Company[] = [
  { symbol: '005930', name: '삼성전자', price: 78500, change: 1200, changePercent: 1.55, market: 'KOSPI' },
  { symbol: '000660', name: 'SK하이닉스', price: 185200, change: -2300, changePercent: -1.23, market: 'KOSPI' },
  { symbol: '035420', name: 'NAVER', price: 192000, change: 500, changePercent: 0.26, market: 'KOSPI' },
  { symbol: '068270', name: '셀트리온', price: 178000, change: 3500, changePercent: 2.01, market: 'KOSPI' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 182.52, change: 1.25, changePercent: 0.69, market: 'NASDAQ' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', price: 175.22, change: -4.32, changePercent: -2.41, market: 'NASDAQ' },
  { symbol: '069500', name: 'KODEX 200', price: 36500, change: 450, changePercent: 1.25, market: 'ETF', type: '지수추종' },
  { symbol: '305720', name: 'TIGER 2차전지테마', price: 28400, change: -120, changePercent: -0.42, market: 'ETF', type: '테마' },
];

export const mockFinancials: FinancialData[] = [
  { year: '2021', revenue: 279.6, profit: 51.6, income: 39.9 },
  { year: '2022', revenue: 302.2, profit: 43.4, income: 55.6 },
  { year: '2023', revenue: 258.9, profit: 6.5, income: 15.4 },
  { year: '2024(E)', revenue: 310.5, profit: 35.2, income: 28.1 },
];

export const mockNews: NewsItem[] = [
  { id: 1, title: '삼성전자, 차세대 반도체 공정 가속화... 점유율 확대 기대', source: '경제일보', time: '10분 전', category: '기술' },
  { id: 2, title: '금통위 금리 동결 결정... 시장 반응은 "예상대로"', source: '금융뉴스', time: '30분 전', category: '거시경제' },
  { id: 3, title: '나스닥 선물 상승세, 기술주 중심 매수세 유입', source: '글로벌마켓', time: '1시간 전', category: '해외주식' },
  { id: 4, title: '2차전지 관련주, 업황 개선 기대감에 동반 강세', source: '증권인사이트', time: '2시간 전', category: '테마' },
  { id: 5, title: '애플, 신제품 발표 앞두고 목표 주가 상향 조정', source: 'IT미디어', time: '3시간 전', category: '해외주식' },
];
