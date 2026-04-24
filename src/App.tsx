import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, TrendingDown, LayoutDashboard, Globe, Search, 
  Bell, User, Menu, ChevronRight, BarChart3, Newspaper, Clock
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';
import { 
  mockWatchlist, mockFinancials, mockNews, generateStockData, Company 
} from './mockData';

const App: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState<Company>(mockWatchlist[0]);
  const [activeMarket, setActiveMarket] = useState<'KOSPI' | 'NASDAQ' | 'ETF'>('KOSPI');
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y'>('1M');

  const chartData = useMemo(() => generateStockData(selectedStock.price, 30), [selectedStock]);

  const filteredWatchlist = useMemo(() => {
    return mockWatchlist.filter(item => {
      if (activeMarket === 'KOSPI') return item.market === 'KOSPI' || item.market === 'KOSDAQ';
      return item.market === activeMarket;
    });
  }, [activeMarket]);

  return (
    <div className="flex flex-col h-full bg-dark-bg text-gray-300 overflow-hidden">
      {/* Top Navigation */}
      <header className="h-14 border-b border-dark-border flex items-center justify-between px-4 bg-dark-card shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-white hidden sm:block">StockBoard<span className="text-indigo-500">Pro</span></h1>
        </div>
        
        <div className="flex-1 max-w-xl mx-8 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="종목명 또는 심볼 검색" 
              className="w-full bg-dark-bg border border-dark-border rounded-full py-1.5 pl-10 pr-4 focus:outline-none focus:border-indigo-500 text-sm transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-dark-border rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-dark-card"></span>
          </button>
          <div className="flex items-center gap-2 pl-4 border-l border-dark-border cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-indigo-900 flex items-center justify-center text-indigo-200 font-medium group-hover:bg-indigo-800 transition-colors">
              JD
            </div>
            <span className="text-sm font-medium hidden sm:block">John Doe</span>
          </div>
          <button className="md:hidden p-2 hover:bg-dark-border rounded-lg">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Market & Watchlist */}
        <aside className="w-80 border-r border-dark-border flex flex-col bg-dark-card shrink-0 hidden lg:flex">
          <div className="p-4 border-b border-dark-border">
            <div className="flex p-1 bg-dark-bg rounded-lg">
              {(['KOSPI', 'NASDAQ', 'ETF'] as const).map((market) => (
                <button
                  key={market}
                  onClick={() => setActiveMarket(market)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    activeMarket === market 
                      ? 'bg-dark-card text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {market === 'KOSPI' ? '국내' : market === 'NASDAQ' ? '해외' : 'ETF'}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2">
            <div className="px-3 py-2 flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
              <span>관심종목</span>
              <span className="bg-dark-bg px-1.5 py-0.5 rounded">{filteredWatchlist.length}</span>
            </div>
            <div className="space-y-1 mt-1">
              {filteredWatchlist.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => setSelectedStock(stock)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                    selectedStock.symbol === stock.symbol 
                      ? 'bg-indigo-600/10 border border-indigo-500/20' 
                      : 'hover:bg-dark-bg border border-transparent'
                  }`}
                >
                  <div className="flex flex-col items-start">
                    <span className={`font-bold ${selectedStock.symbol === stock.symbol ? 'text-indigo-400' : 'text-gray-200'}`}>
                      {stock.name}
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono uppercase">{stock.symbol}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-mono text-sm font-bold text-white">
                      {typeof stock.price === 'number' ? stock.price.toLocaleString() : stock.price}
                    </span>
                    <div className={`flex items-center text-xs font-medium ${stock.change >= 0 ? 'text-stock-red' : 'text-stock-blue'}`}>
                      {stock.change >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {Math.abs(stock.changePercent)}%
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Center: Detailed Analysis */}
        <section className="flex-1 flex flex-col overflow-y-auto bg-dark-bg">
          {/* Stock Header */}
          <div className="p-6 border-b border-dark-border bg-dark-card/50">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 bg-indigo-600/20 text-indigo-400 text-[10px] font-bold rounded uppercase">
                    {selectedStock.market}
                  </span>
                  <span className="text-gray-500 text-xs font-mono">{selectedStock.symbol}</span>
                </div>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">{selectedStock.name}</h2>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-white font-mono tracking-tighter">
                  {typeof selectedStock.price === 'number' ? selectedStock.price.toLocaleString() : selectedStock.price}
                </div>
                <div className={`flex items-center justify-end text-lg font-bold ${selectedStock.change >= 0 ? 'text-stock-red' : 'text-stock-blue'}`}>
                  {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toLocaleString()} ({selectedStock.changePercent}%)
                </div>
              </div>
            </div>

            {/* Timeframe Select */}
            <div className="flex gap-2 mt-6">
              {(['1D', '1W', '1M', '1Y'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all border ${
                    timeframe === tf 
                      ? 'bg-white text-black border-white shadow-lg' 
                      : 'text-gray-400 border-dark-border hover:bg-dark-border hover:text-gray-200'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Main Chart */}
          <div className="p-6">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-4 h-[400px]">
              <div className="flex items-center gap-2 mb-4 text-xs font-bold text-gray-500 uppercase">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                주가 추이 ({timeframe})
              </div>
              <ResponsiveContainer width="100%" height="90%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2e39" vertical={false} />
                  <XAxis dataKey="time" stroke="#4a4d5e" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e222d', border: '1px solid #363c4e', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="price" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Financials Section */}
          <div className="px-6 pb-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
              <BarChart3 className="w-5 h-5 text-indigo-500" />
              핵심 재무제표 요약
            </h3>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="bg-dark-card border border-dark-border rounded-2xl p-6 h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockFinancials}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2e39" vertical={false} />
                    <XAxis dataKey="year" stroke="#4a4d5e" fontSize={12} />
                    <YAxis stroke="#4a4d5e" fontSize={12} unit="조" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e222d', border: '1px solid #363c4e', borderRadius: '8px' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    <Bar dataKey="revenue" name="매출액" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profit" name="영업이익" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-dark-card border border-dark-border rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="text-gray-500 text-xs font-bold uppercase mb-4 tracking-wider">주요 투자 지표 (FY 2023)</div>
                  <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    <div>
                      <div className="text-gray-500 text-[10px] font-bold uppercase mb-1">PER (주가수익비율)</div>
                      <div className="text-2xl font-black text-white">12.45<span className="text-xs ml-1 font-normal text-gray-500">배</span></div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[10px] font-bold uppercase mb-1">PBR (주가순자산비율)</div>
                      <div className="text-2xl font-black text-white">1.12<span className="text-xs ml-1 font-normal text-gray-500">배</span></div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[10px] font-bold uppercase mb-1">ROE (자기자본이익률)</div>
                      <div className="text-2xl font-black text-emerald-500">15.8<span className="text-xs ml-1 font-normal text-gray-500">%</span></div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[10px] font-bold uppercase mb-1">배당수익률</div>
                      <div className="text-2xl font-black text-white">2.4<span className="text-xs ml-1 font-normal text-gray-500">%</span></div>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-dark-border">
                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2">
                    상세 재무 분석 보고서 보기 <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Sidebar: News & Insights */}
        <aside className="w-80 border-l border-dark-border bg-dark-card flex flex-col shrink-0 hidden xl:flex">
          <div className="p-4 border-b border-dark-border flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-tight">
              <Newspaper className="w-4 h-4 text-indigo-500" />
              실시간 마켓 뉴스
            </h3>
            <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase">모두보기</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {mockNews.map((news) => (
              <div key={news.id} className="group cursor-pointer">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 bg-dark-bg text-gray-400 rounded">
                    {news.category}
                  </span>
                  <div className="flex items-center text-[10px] text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    {news.time}
                  </div>
                </div>
                <h4 className="text-sm font-bold text-gray-200 group-hover:text-indigo-400 transition-colors leading-snug line-clamp-2">
                  {news.title}
                </h4>
                <div className="mt-2 text-[10px] text-gray-500 font-medium">소스: {news.source}</div>
              </div>
            ))}
          </div>
          <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-xl shadow-indigo-500/20">
            <h4 className="font-bold text-sm mb-1">프리미엄 인사이트</h4>
            <p className="text-[10px] text-indigo-100 mb-3 leading-relaxed">AI가 분석한 내일의 관심 종목과 시장 예측 리포트를 확인하세요.</p>
            <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-[10px] font-bold py-2 rounded-lg transition-all border border-white/20">
              지금 업그레이드
            </button>
          </div>
        </aside>

      </main>

      {/* Footer / Mobile Nav */}
      <footer className="h-12 border-t border-dark-border bg-dark-card flex items-center justify-around px-4 shrink-0 lg:hidden">
        <button className="flex flex-col items-center gap-0.5 text-indigo-500">
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-bold">홈</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 text-gray-500">
          <Globe className="w-5 h-5" />
          <span className="text-[10px] font-bold">마켓</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 text-gray-500">
          <Newspaper className="w-5 h-5" />
          <span className="text-[10px] font-bold">뉴스</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 text-gray-500">
          <User className="w-5 h-5" />
          <span className="text-[10px] font-bold">MY</span>
        </button>
      </footer>
    </div>
  );
};

export default App;
