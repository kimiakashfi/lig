import { useState, useEffect } from 'react';
import { 
  Trophy, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Download, 
  Sparkles, 
  Plus, 
  HelpCircle,
  FileText,
  UserCheck
} from 'lucide-react';

interface Player {
  rank: number;
  name: string;
  avatar: string;
  team: string;
  points: number;
  sparkline: string;
  change: string;
  direction: 'up' | 'down' | 'none';
  isCurrentUser?: boolean;
}

interface RankingsProps {
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function RankingsView({ addToast }: RankingsProps) {
  // Filter states
  const [selectedLeague, setSelectedLeague] = useState('لیگ پلاتینیوم');
  const [selectedTeam, setSelectedTeam] = useState('همه تیم‌ها');
  const [selectedRegion, setSelectedRegion] = useState('خاورمیانه');
  const [selectedPeriod, setSelectedRegionPeriod] = useState('ماه جاری');

  // Interactive search state
  const [searchQuery, setSearchQuery] = useState('');

  // Initial ranking data
  const initialPlayers: Player[] = [
    {
      rank: 4,
      name: 'مریم تهرانی',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB20RybV6TdhSvIMKRLZFzkUUIhI-TPPkusd8BkhXXgREnmmhagAAIGXnNj0zcfwR1WEtQ2l4_lvP75m081wosuWEFquDz8rk7eMjwcFTVh-4JLJ7q1pgOqTcWq34y6VRVb1Lw3YZE79-BdFJu__U6SELK9GjfmaRauZSabX5pOikktBVcJ3S_WN0BNcdAgs5FVCxyGRqyIjJf4FkHVLui9RxuDbYL2Q_-W0eH9bVKDF29RUdQ4V96YOMkoXnfjQS8JS_Op8s7MMA',
      team: 'تحقیق و توسعه',
      points: 3950,
      sparkline: 'M0 25 L10 20 L20 22 L30 15 L40 18 L50 10 L60 12 L70 5 L80 8',
      change: '۲ پله',
      direction: 'up'
    },
    {
      rank: 12,
      name: 'سهراب احمدی (شما)',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtF0xaR1V5aphjrXi0XmQmsSABu0W2cwc60r8xo8-8qp9v-NNmxQW7SmZUfohSz_8qW8PUwGlvXHs9q5HhGjYUeKWW1EO-lq_BuiLxB-A6w1JUsS67wgLZQ3j9AhupEMKVKc34IQrLsLpm-UQ4sQAif7AF8iux4s2q8-ZOEzWBdm_hwBRJ9EwU98hwKkFvho3cMYY4l8idyJ6KGqsjZrOIp2fUFVBjKOOhDe4qfq6LLR0tPHi_SNTJeAKNMsU6mJyI_b8w5RyP6w',
      team: 'توسعه محصول',
      points: 3210,
      sparkline: 'M0 25 L10 22 L20 18 L30 20 L40 15 L50 17 L60 10 L70 12 L80 5',
      change: '۵ پله',
      direction: 'up',
      isCurrentUser: true
    },
    {
      rank: 5,
      name: 'نیما حسینی',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZM34KnQUv2UC3G6Mqf8pV_0YbQD4XRt6EQ9iJiZ3N8um6lWUNXxTn9jcpr4KeSwwUvZz6ru6_APdhN6AJ14yVaSwr25dAlZE5eYLQVBh4QWyxPAPo3PheSwmcXBioNcdtN-z0uOUwy77zUjPkcY0lELL-hqNr2XoioA8Dyey_LcEbxExA44GRjE2qG0KQDPn9j_8qYrW1vuwQtVAkmp8h0eHCAUWgq_A6tsDBXOtGoYsnwt4QP2Wl09_sK91PTEpXVDcgZffWAA',
      team: 'فروش',
      points: 3800,
      sparkline: 'M0 5 L10 8 L20 5 L30 15 L40 12 L50 20 L60 18 L70 25 L80 22',
      change: '۱ پله',
      direction: 'down'
    },
    {
      rank: 6,
      name: 'یلدا رستمی',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBq5XDLejAgkUkN-Y6uZNLjypYo3ME7NL5oLrPaSTQWg3e4esN0hv5Ezw8Rw04zU0zJdN0L2_F_Kj3BC0rz4y-7ZGr880z46BfrmUNEh-opFnGZGEOP2ZQHZyKvHBMCz3zp0DIU-dY97e2HtDgxhQH_Ie3lHwGnWPIkN0PXdvIDX-ubfDHDTAhoJVGMTvJ2GJFAN0Yr-3R-H0QKApG8Jc7qoGi8MF4YNYdMjzXR6AiDngbKCKvB-Bj2L9mNAcaYvU0QBKgIvG4HHg',
      team: 'مارکتینگ',
      points: 3720,
      sparkline: 'M0 25 L10 20 L20 22 L30 15 L40 18 L50 10 L60 12 L70 5 L80 8',
      change: 'بدون تغییر',
      direction: 'none'
    }
  ];

  const [players, setPlayers] = useState<Player[]>(initialPlayers);

  // Dynamic filtering simulation based on drop downs and search
  const filteredPlayers = players.filter(player => {
    // Basic match query
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = player.name.toLowerCase().includes(query) || player.team.toLowerCase().includes(query);
    
    // Simulate drop down filters reducing/changing points or listing different matches
    if (selectedTeam !== 'همه تیم‌ها') {
      return matchesSearch && player.team.includes(selectedTeam);
    }
    return matchesSearch;
  });

  // Export report action
  const handleExport = () => {
    addToast('دریافت خروجی اکسل در حال آماده‌سازی است...', 'success');
    setTimeout(() => {
      alert('گزارش عملکرد رتبه‌بندی اکسل با موفقیت دانلود شد.');
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      {/* Filter Section */}
      <section className="bg-surface-lowest p-6 rounded-2xl border border-outline-var/30 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label className="text-xs text-on-surface-variant font-sans font-bold block mb-1">لیگ</label>
            <select
              value={selectedLeague}
              onChange={(e) => {
                setSelectedLeague(e.target.value);
                addToast(`فیلتر لیگ به "${e.target.value}" تغییر یافت.`, 'info');
              }}
              className="bg-surface-mid border border-outline-var/30 rounded-xl px-3 py-2 text-xs text-on-surface focus:ring-2 focus:ring-brand-primary/50 focus:outline-none"
            >
              <option value="لیگ پلاتینیوم">لیگ پلاتینیوم</option>
              <option value="لیگ طلایی">لیگ طلایی</option>
              <option value="لیگ نقره‌ای">لیگ نقره‌ای</option>
            </select>
          </div>

          <div className="flex flex-col gap-1 min-w-[140px]">
            <label className="text-xs text-on-surface-variant font-sans font-bold block mb-1">تیم</label>
            <select
              value={selectedTeam}
              onChange={(e) => {
                setSelectedTeam(e.target.value);
                addToast(`تیم فیلتر شده: "${e.target.value}"`, 'info');
              }}
              className="bg-surface-mid border border-outline-var/30 rounded-xl px-3 py-2 text-xs text-on-surface focus:ring-2 focus:ring-brand-primary/50 focus:outline-none"
            >
              <option value="همه تیم‌ها">همه تیم‌ها</option>
              <option value="توسعه محصول">توسعه محصول</option>
              <option value="تحقیق و توسعه">تحقیق و توسعه</option>
              <option value="فروش">فروش</option>
              <option value="مارکتینگ">مارکتینگ</option>
            </select>
          </div>

          <div className="flex flex-col gap-1 min-w-[140px]">
            <label className="text-xs text-on-surface-variant font-sans font-bold block mb-1">منطقه سازمانی</label>
            <select
              value={selectedRegion}
              onChange={(e) => {
                setSelectedRegion(e.target.value);
                addToast(`منطقه فیلتر شده: "${e.target.value}"`, 'info');
              }}
              className="bg-surface-mid border border-outline-var/30 rounded-xl px-3 py-2 text-xs text-on-surface focus:ring-2 focus:ring-brand-primary/50 focus:outline-none"
            >
              <option value="خاورمیانه">خاورمیانه</option>
              <option value="اروپا">اروپا</option>
              <option value="آسیا">آسیا</option>
            </select>
          </div>

          <div className="flex flex-col gap-1 min-w-[140px]">
            <label className="text-xs text-on-surface-variant font-sans font-bold block mb-1">دوره زمانی</label>
            <select
              value={selectedPeriod}
              onChange={(e) => {
                setSelectedRegionPeriod(e.target.value);
                addToast(`دوره زمانی فیلتر شده: "${e.target.value}"`, 'info');
              }}
              className="bg-surface-mid border border-outline-var/30 rounded-xl px-3 py-2 text-xs text-on-surface focus:ring-2 focus:ring-brand-primary/50 focus:outline-none"
            >
              <option value="ماه جاری">ماه جاری</option>
              <option value="فصل گذشته">فصل گذشته</option>
              <option value="سالانه">سالانه</option>
            </select>
          </div>
        </div>

        <div>
          <button 
            onClick={handleExport}
            className="bg-brand-primary hover:brightness-110 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>دریافت گزارش اکسل</span>
          </button>
        </div>
      </section>

      {/* Main podium layout & table grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Podium & Table Column */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Podium Section */}
          <div className="bg-surface-lowest border border-outline-var/30 rounded-2xl p-8 relative overflow-hidden shadow-sm flex flex-col justify-end">
            <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent pointer-events-none" />
            
            <div className="relative z-10 grid grid-cols-3 items-end gap-4 h-[320px] font-sans">
              
              {/* Rank 2 (Sara Noori) */}
              <div 
                onClick={() => addToast('سارا نوری (تیم فروش - منطقه شمال) دارای ۴,۸۲۰ امتیاز است.', 'info')}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-full border-4 border-slate-300 shadow-md overflow-hidden ring-4 ring-slate-300/10 transition-transform group-hover:scale-105">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBI1JHIA83PyxVABHeJx4Xvip9zw-0nfaQL1Oi9JmsOSs1XrdW-Z-OsfPaG1hWXyVGXZoPcGc-eIswAEGWQEWC8LzFSQnTD_FMatWA7N1CjKBuGA1u2lPZ_HOKVNsGPbSi7T058hADbJIwGPC-ekxo56sP-2QMCw6SEr9_uPVah8r48rlbvPn9bCq24KsyQH0-bUEYKaKwbJiK-vpdTPl_lErXPIDbDpbbudczqHcDcAOyy6QXqZGQuLsTYuyAFNdqMSYg97uF7Lg"
                      alt="Avatar 2"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-slate-400 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-surface-lowest">
                    ۲
                  </div>
                </div>
                <div className="w-full bg-surface-low rounded-t-xl p-4 text-center h-32 flex flex-col justify-end group-hover:bg-surface-mid transition-all duration-300 border border-outline-var/20 border-b-0">
                  <p className="font-bold text-sm mb-1 text-on-surface">سارا نوری</p>
                  <p className="text-[11px] text-brand-primary font-bold">۴,۸۲۰ امتیاز</p>
                </div>
              </div>

              {/* Rank 1 (Arash Rad) */}
              <div 
                onClick={() => addToast('آرش راد (تیم بازاریابی - منطقه غرب) پیشتاز مسابقات دارای ۵,۲۴۰ امتیاز است.', 'success')}
                className="flex flex-col items-center group cursor-pointer -mt-8"
              >
                <div className="relative mb-4">
                  <Trophy className="absolute -top-8 left-1/2 -translate-x-1/2 text-amber-500 w-7 h-7 animate-bounce" />
                  <div className="w-24 h-24 rounded-full border-4 border-amber-400 shadow-xl overflow-hidden ring-4 ring-amber-400/20 scale-110 transition-transform group-hover:scale-115">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_kM6OL20MTC781ihDREhwfjN5J4UF7c1U-zBTEyh28jlhNNgr8PTD58bcBGHOdxEq7F5pwin3MIXxe6-jtgteVsWIkNj9AqwP2IsARJAIM57h10nS9ILo8O9yotnxxowo4bn7CemyNUdrkAypAUxAd4FPVI5IslGAIGbChQYEtKLFTW30ks5Muu4cFBsrSH3npkqoqRK8yliOrSKkEnHVHFOFOBDVx__6ppeb-TZb6KCBfB21v3sbRz8dXwE2_ujkuWCkgu5zVQ"
                      alt="Avatar 1"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-amber-400 text-amber-900 text-xs font-black w-8 h-8 rounded-full flex items-center justify-center border-2 border-surface-lowest">
                    ۱
                  </div>
                </div>
                <div className="w-full bg-brand-primary text-white rounded-t-xl p-6 text-center h-48 flex flex-col justify-end group-hover:brightness-110 transition-all duration-300">
                  <p className="font-bold text-base mb-2">آرش راد</p>
                  <p className="text-xs text-white/90 font-medium">۵,۲۴۰ امتیاز</p>
                </div>
              </div>

              {/* Rank 3 (Omid Rezaei) */}
              <div 
                onClick={() => addToast('امید رضایی (تیم تحقیق و توسعه) دارای ۴,۱۰۰ امتیاز است.', 'info')}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative mb-4">
                  <div className="w-14 h-14 rounded-full border-4 border-amber-600 shadow-md overflow-hidden ring-4 ring-amber-600/10 transition-transform group-hover:scale-105">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTJVpsXYr1bKJ3oiKRhy9EELj7HLIaFmNRzkoJY5k8A99GyxClOfTKsgz-m5lupAuOLgsSmumdU_szTJoyGSniU_spf-fg4uIC2-JVL_gZ5110PKLYIxFa3Gb5Pe54C4d3mEfErM2E7srqvRTLA7bFZgNZt5hPo9q9dL1Mop7CwqtQw1mNPFdBR_XAPRu2z0rAndpQQnNlbkdxEztmiFlfMFotkistZsDWWm8cmfJCT4lFkI7pWl5epyZ6DEC2exchAAdtunz0YQ"
                      alt="Avatar 3"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-amber-700 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface-lowest">
                    ۳
                  </div>
                </div>
                <div className="w-full bg-surface-low rounded-t-xl p-4 text-center h-24 flex flex-col justify-end group-hover:bg-surface-mid transition-all duration-300 border border-outline-var/20 border-b-0">
                  <p className="font-bold text-xs mb-1 text-on-surface">امید رضایی</p>
                  <p className="text-[11px] text-brand-primary font-bold">۴,۱۰۰ امتیاز</p>
                </div>
              </div>

            </div>
          </div>

          {/* Ranking Table List */}
          <div className="bg-surface-lowest rounded-2xl shadow-sm border border-outline-var/30 overflow-hidden transition-all duration-300">
            <div className="p-6 border-b border-outline-var/30 flex justify-between items-center bg-surface-low/30">
              <h2 className="font-sans font-bold text-lg text-on-surface">جدول کامل رتبه‌بندی برترین‌ها</h2>
              <div className="flex gap-2 relative">
                <input
                  type="text"
                  placeholder="جستجو نام بازیکن..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-surface-lowest border border-outline-var/30 text-xs px-3 py-1.5 rounded-lg focus:ring-1 focus:ring-brand-primary"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-surface-low text-on-surface-variant/80 text-right text-xs font-sans">
                    <th className="px-6 py-4 font-bold">رتبه</th>
                    <th className="px-6 py-4 font-bold">نام کاربر</th>
                    <th className="px-6 py-4 font-bold">تیم کاری</th>
                    <th className="px-6 py-4 font-bold text-center">روند هفتگی (۷ روز اخیر)</th>
                    <th className="px-6 py-4 font-bold">امتیاز کل</th>
                    <th className="px-6 py-4 font-bold">تغییر جایگاه</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-var/15 font-sans">
                  {filteredPlayers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-on-surface-variant">هیچ کاربری با فیلترها و کلمات جستجو شده همخوانی ندارد.</td>
                    </tr>
                  ) : (
                    filteredPlayers.map((player) => (
                      <tr 
                        key={player.rank}
                        className={`transition-all duration-200 group ${
                          player.isCurrentUser 
                            ? 'bg-brand-primary/10 border-r-4 border-brand-primary hover:bg-brand-primary/15' 
                            : 'hover:bg-surface-low/50'
                        }`}
                      >
                        <td className={`px-6 py-4 font-black text-sm ${player.isCurrentUser ? 'text-brand-primary' : 'text-on-surface-variant'}`}>
                          {player.rank}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img 
                              className={`w-10 h-10 rounded-full object-cover ${player.isCurrentUser ? 'border-2 border-brand-primary ring-2 ring-brand-primary/10' : ''}`}
                              src={player.avatar} 
                              alt={player.name} 
                            />
                            <span className={`text-xs ${player.isCurrentUser ? 'font-black text-brand-primary' : 'font-semibold text-on-surface'}`}>
                              {player.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs text-on-surface-variant">
                          {player.team}
                        </td>
                        <td className="px-6 py-4 flex justify-center">
                          {/* Sparkline line dynamic SVG rendering */}
                          <svg className="sparkline-svg text-brand-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 80 30">
                            <path 
                              d={player.sparkline} 
                              className="sparkline-path"
                            />
                          </svg>
                        </td>
                        <td className={`px-6 py-4 text-xs font-bold ${player.isCurrentUser ? 'text-brand-primary' : 'text-on-surface'}`}>
                          {player.points.toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className={`flex items-center gap-1 text-xs font-bold ${
                            player.direction === 'up' 
                              ? 'text-emerald-500' 
                              : player.direction === 'down' 
                              ? 'text-red-500' 
                              : 'text-on-surface-variant/60'
                          }`}>
                            {player.direction === 'up' ? (
                              <TrendingUp className="w-4 h-4 text-emerald-500" />
                            ) : player.direction === 'down' ? (
                              <TrendingDown className="w-4 h-4 text-red-500" />
                            ) : (
                              <Minus className="w-4 h-4" />
                            )}
                            <span>{player.change}</span>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Sidebar Status Column */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* User Status Card info */}
          <div className="bg-surface-lowest rounded-2xl p-6 border border-outline-var/30 shadow-sm space-y-6">
            <h3 className="font-sans font-bold text-base text-on-surface border-r-4 border-brand-primary pr-3">
              وضعیت جایگاهی شما
            </h3>
            
            <div className="grid grid-cols-2 gap-4 text-center font-sans">
              <div className="bg-surface-low rounded-xl p-4 flex flex-col gap-1 border border-outline-var/20">
                <span className="text-[10px] text-on-surface-variant">رتبه فعلی شما</span>
                <div className="flex items-baseline justify-center gap-1.5 mt-1">
                  <span className="text-3xl font-black text-brand-primary">۱۲</span>
                  <span className="text-[9px] text-on-surface-variant">از ۸۴۰</span>
                </div>
              </div>
              <div className="bg-surface-low rounded-xl p-4 flex flex-col gap-1 border border-outline-var/20">
                <span className="text-[10px] text-on-surface-variant">امتیاز کل فعلی</span>
                <div className="flex items-baseline justify-center mt-1">
                  <span className="text-2xl font-black text-on-surface">۳,۲۱۰</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 font-sans text-xs">
              <div className="flex justify-between items-center bg-surface-low/50 rounded-xl p-3 border border-outline-var/20">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span className="text-on-surface-variant">فاصله تا رتبه یازدهم:</span>
                </div>
                <span className="font-bold text-brand-primary">۸۵ امتیاز</span>
              </div>
              
              <div className="flex justify-between items-center bg-brand-primary/5 rounded-xl p-3 border border-brand-primary/10">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-brand-primary animate-pulse" />
                  <span className="text-on-surface">هدف ماهانه (رتبه ۱۰):</span>
                </div>
                <span className="font-bold text-brand-primary">۲۴۰ امتیاز مانده</span>
              </div>
            </div>
          </div>

          {/* Competitor Comparison Timeline layout */}
          <div className="bg-surface-lowest rounded-2xl p-6 border border-outline-var/30 shadow-sm flex flex-col">
            <h3 className="font-sans font-bold text-base text-on-surface mb-6">رقبای مستقیم شما</h3>
            
            <div className="space-y-8 relative pb-4 font-sans text-xs">
              {/* Connecting line */}
              <div className="absolute right-[21px] top-10 bottom-10 w-0.5 bg-outline-var/20 z-0" />
              
              {/* Competitor above */}
              <div 
                onClick={() => addToast('پریا امینی در رتبه یازدهم با ۳,۲۹۵ امتیاز است.', 'info')}
                className="relative z-10 flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-full border-2 border-outline-var bg-surface-low flex items-center justify-center p-0.5 overflow-hidden group-hover:border-brand-primary transition-colors">
                  <img 
                    className="w-full h-full rounded-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFZCRIuCT3OWuyiHjz0zVll8uBXhtZmKHjjWWh66ARwuiDhYIcZUhFwStntQyr6W6X2G5dzMTxGz-d2ungnn4tBasyLfe-vBQk_tZcECgTj1okiwuHB1oQ6dwt09lCnU5_11K2G2TRewdbSuTvEtnkWQ4J4_a8snFx0FdMivDrpCpGgLOWOtim94Cb41Oe82k2vrl9jpG6KhTCmwVu-bKCebufZ9swZr5H68IIg-DDYuMCC-fWfEuvMiY_4oZ9UQGMNVAah6kIwg"
                    alt="Prer"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-on-surface">پریا امینی (رتبه ۱۱)</span>
                    <span className="text-[10px] text-red-500 font-bold">-۸۵</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-low rounded-full overflow-hidden">
                    <div className="h-full bg-slate-300 w-[92%]"></div>
                  </div>
                </div>
              </div>

              {/* Current User */}
              <div className="relative z-10 flex items-center gap-4 bg-brand-primary/10 p-3 -mx-3 rounded-xl border border-brand-primary/20 shadow-md">
                <div className="w-11 h-11 rounded-full border-2 border-brand-primary bg-white flex items-center justify-center p-0.5 overflow-hidden">
                  <img 
                    className="w-full h-full rounded-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtF0xaR1V5aphjrXi0XmQmsSABu0W2cwc60r8xo8-8qp9v-NNmxQW7SmZUfohSz_8qW8PUwGlvXHs9q5HhGjYUeKWW1EO-lq_BuiLxB-A6w1JUsS67wgLZQ3j9AhupEMKVKc34IQrLsLpm-UQ4sQAif7AF8iux4s2q8-ZOEzWBdm_hwBRJ9EwU98hwKkFvho3cMYY4l8idyJ6KGqsjZrOIp2fUFVBjKOOhDe4qfq6LLR0tPHi_SNTJeAKNMsU6mJyI_b8w5RyP6w"
                    alt="Sohrab"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-black text-brand-primary">سهراب احمدی (شما)</span>
                    <span className="font-bold text-on-surface font-mono">۳,۲۱۰</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-low rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary w-[85%]"></div>
                  </div>
                </div>
              </div>

              {/* Competitor below */}
              <div 
                onClick={() => addToast('حامد کاظمی در رتبه سیزدهم با ۳,۱۶۸ امتیاز قرار دارد.', 'info')}
                className="relative z-10 flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-full border-2 border-outline-var bg-surface-low flex items-center justify-center p-0.5 overflow-hidden group-hover:border-brand-primary transition-colors">
                  <img 
                    className="w-full h-full rounded-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCZarWfsL-1qRS4-6j2hDQLncV5qYJ0XgmnySzAHWSxJEUG4Et89jjVKSHDJs789J-qIrQxd6KUIUPhVQMC53Y7faWLw8HRQPGgUZV3_hHotAhnCfXwaZKSlLUciheK5lvlHeRN5riSkUBLn02dlTHJYS7JNK5xk7XxUeIyx8Gt-X0zI-Ke7Z6-PVqCvHOci3EKv7PDJiSOJQ1gKAE20qjt3kp6ZSk-ZaZGzKlHb4YD36qPijg4pKYMGMaoh6bFrb44zrZHn6F_Q"
                    alt="Hamed"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-on-surface">حامد کاظمی (رتبه ۱۳)</span>
                    <span className="text-[10px] text-brand-primary font-bold">+۴۲</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-low rounded-full overflow-hidden">
                    <div className="h-full bg-slate-300 w-[82%]"></div>
                  </div>
                </div>
              </div>

            </div>

            <button 
              onClick={() => alert('تحلیل رقبا فعال شد. پریا امینی در هفته اخیر تلاش زیادی انجام داده است.')}
              className="w-full mt-6 py-3 border border-outline border-dashed rounded-xl text-on-surface-variant hover:bg-surface-low hover:text-brand-primary transition-all duration-300 font-bold"
            >
              مشاهده تحلیل دقیق مقایسه با رقبا
            </button>
          </div>

          {/* Smart recommendation card */}
          <div className="bg-brand-primary-container/20 rounded-2xl p-6 border border-brand-primary/30 relative overflow-hidden group shadow-lg">
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-brand-primary/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            <div className="relative z-10 font-sans">
              <div className="flex items-center gap-2 mb-2 text-brand-primary">
                <Sparkles className="w-5 h-5 text-brand-primary animate-pulse" />
                <h4 className="font-bold text-sm text-on-surface">پیشنهاد هوشمند سیستم</h4>
              </div>
              <p className="text-xs text-on-surface-variant/90 leading-relaxed mb-4">
                با تکمیل و ثبت سریع تسک‌های معوق مربوط به «امنیت شبکه و عیب‌یابی کلاینت» می‌توانید در شروع هفته آینده ۱۲۰ امتیاز ارتقا یافته کسب کرده و سریعاً به رتبه ۱۰ صعود کنید!
              </p>
              <button 
                onClick={() => {
                  addToast('مشاهده لیست تسک‌های هوشمند در داشبورد تعاملی', 'success');
                  alert('لیست تسک‌های مهندسی امنیت شبکه باز شد.');
                }}
                className="bg-brand-primary hover:brightness-110 text-white text-[11px] font-bold px-4 py-2 rounded-xl transition-all shadow"
              >
                مشاهده تسک‌های پیشنهادی
              </button>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
}
