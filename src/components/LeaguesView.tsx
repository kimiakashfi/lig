import React, { useState } from 'react';
import { 
  Users, 
  Layers, 
  ChevronLeft, 
  X, 
  Star, 
  Activity, 
  TrendingUp,
  Target,
  Send,
  Sliders,
  Award
} from 'lucide-react';
import { LeagueLevel } from '../types';

interface LeaguesProps {
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function LeaguesView({ addToast }: LeaguesProps) {
  const [selectedLeague, setSelectedLeague] = useState<LeagueLevel | null>(null);
  
  // Custom slider values in the league details modal
  const [targetSalesPercent, setTargetSalesPercent] = useState(82);
  const [participationRate, setParticipationRate] = useState(94);

  const leagueData: LeagueLevel[] = [
    {
      id: 'l-1',
      name: 'مدیر لاین',
      level: 'سطح ۲',
      membersCount: 12,
      colorTheme: 'blue',
      icon: 'UserCheck',
      description: 'مدیریت و نظارت ارشد بر کلیه لاین‌های سازمان و زنجیره تأمین',
    },
    {
      id: 'l-2',
      name: 'مدیر منطقه',
      level: 'سطح ۳',
      membersCount: 24,
      colorTheme: 'emerald',
      icon: 'MapPin',
      description: 'مدیریت شعب منطقه‌ای و هماهنگی فروش سراسری نقاط هدف',
    },
    {
      id: 'l-3',
      name: 'مدیر شعبه',
      level: 'سطح ۵',
      membersCount: 56,
      colorTheme: 'orange',
      icon: 'Home',
      description: 'سرپرستی امور مالی، انسانی و لجستیک شعب استانی',
    },
    {
      id: 'l-4',
      name: 'سرپرست فروش',
      level: 'سطح ۸',
      membersCount: 92,
      colorTheme: 'rose',
      icon: 'Target',
      description: 'هدایت تیم‌های فروش، مذاکرات مشتریان بزرگ و تحقق تارگت‌ها',
    },
    {
      id: 'l-5',
      name: 'فروشنده',
      level: 'سطح ۱۲',
      membersCount: 240,
      colorTheme: 'purple',
      icon: 'ShoppingBag',
      description: 'پاسخگویی مستقیم به مشتریان، ثبت سفارشات و پشتیبانی لجستیک خرد',
    },
    {
      id: 'l-6',
      name: 'سرپرست توزیع',
      level: 'سطح ۴',
      membersCount: 45,
      colorTheme: 'teal',
      icon: 'Truck',
      description: 'برنامه‌ریزی مسیرهای ترابری و نظارت بر بارگیری کالاها',
    },
    {
      id: 'l-7',
      name: 'موزع',
      level: 'سطح ۹',
      membersCount: 130,
      colorTheme: 'pink',
      icon: 'Package',
      description: 'تحویل کالا به مشتریان، انطباق فاکتورها و تسویه‌ حساب شعب',
    },
    {
      id: 'l-8',
      name: 'راننده',
      level: 'سطح ۱۰',
      membersCount: 180,
      colorTheme: 'slate',
      icon: 'Navigation',
      description: 'حمل و نقل ایمن کالاها در بسترهای ترابری درون و برون شهری',
    },
    {
      id: 'l-9',
      name: 'سرپرست انبار',
      level: 'سطح ۲',
      membersCount: 15,
      colorTheme: 'amber',
      icon: 'Archive',
      description: 'انبارگردانی مستمر، نظارت بر ورود و خروج کالا و تضمین کیفیت فیزیکی',
    },
    {
      id: 'l-10',
      name: 'مسئول حسابداری شعبه',
      level: 'سطح ۳',
      membersCount: 28,
      colorTheme: 'sky',
      icon: 'Calculator',
      description: 'ثبت مغایرت‌های مالی، تراز آزمایشی و مغایرت بانکی روزانه شعب',
    }
  ];

  const themeColorsMap = {
    blue: { border: 'border-blue-500/30', bg: 'bg-blue-500/10', text: 'text-blue-500', bar: 'bg-blue-500' },
    emerald: { border: 'border-emerald-500/30', bg: 'bg-emerald-500/10', text: 'text-emerald-500', bar: 'bg-emerald-500' },
    orange: { border: 'border-orange-500/30', bg: 'bg-orange-500/10', text: 'text-orange-500', bar: 'bg-orange-500' },
    rose: { border: 'border-rose-500/30', bg: 'bg-rose-500/10', text: 'text-rose-500', bar: 'bg-rose-500' },
    purple: { border: 'border-purple-500/30', bg: 'bg-purple-500/10', text: 'text-purple-500', bar: 'bg-purple-500' },
    teal: { border: 'border-teal-500/30', bg: 'bg-teal-500/10', text: 'text-teal-500', bar: 'bg-teal-500' },
    pink: { border: 'border-pink-500/30', bg: 'bg-pink-500/10', text: 'text-pink-500', bar: 'bg-pink-500' },
    slate: { border: 'border-slate-500/30', bg: 'bg-slate-500/10', text: 'text-slate-500', bar: 'bg-slate-500' },
    amber: { border: 'border-amber-500/30', bg: 'bg-amber-500/10', text: 'text-amber-500', bar: 'bg-amber-500' },
    sky: { border: 'border-sky-500/30', bg: 'bg-sky-500/10', text: 'text-sky-500', bar: 'bg-sky-500' }
  };

  const mockTopMembers = [
    { name: 'سینا محمدی', points: '۴,۲۰۰', rank: 'رتبه ۱' },
    { name: 'عاطفه رضوی', points: '۳,۹۵۰', rank: 'رتبه ۲' },
    { name: 'محمدرضا کریمی', points: '۳,۸۰۰', rank: 'رتبه ۳' }
  ];

  const handleSendBroadcast = () => {
    addToast(`پیام انگیزشی به کل ${selectedLeague?.membersCount} عضو لیگ ارسال شد!`, 'success');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      {/* Page Title & Stats Bar */}
      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-on-surface">مدیریت و ساختار لیگ‌ها</h2>
          <p className="text-on-surface-variant text-sm font-sans mt-1">ساختار سلسله‌مراتب شغلی، تعداد اعضا و پایش فعالیت در لیگ‌ها</p>
        </div>
        <div className="flex gap-4 font-sans text-xs bg-surface-lowest p-3 border border-outline-var/25 rounded-xl shadow-sm">
          <div>
            <span className="text-on-surface-variant">مجموع کل اعضا:</span>
            <span className="font-bold text-brand-primary mr-1.5">۸۲۲ نفر</span>
          </div>
          <div className="w-[1px] bg-outline-var/30" />
          <div>
            <span className="text-on-surface-variant">تعداد کل لیگ‌ها:</span>
            <span className="font-bold text-brand-primary mr-1.5">۱۰ رده شغلی</span>
          </div>
        </div>
      </section>

      {/* Grid Cards of different levels */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 font-sans">
        {leagueData.map(league => {
          const style = themeColorsMap[league.colorTheme];
          return (
            <div 
              key={league.id} 
              className={`glass-card p-6 rounded-2xl flex flex-col justify-between hover:scale-[1.02] hover:shadow-lg transition-all duration-300 relative border-r-4 ${style.border}`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2 rounded-xl ${style.bg} ${style.text}`}>
                    <Users className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>
                    {league.level}
                  </span>
                </div>
                
                <h3 className="font-display text-lg font-extrabold text-on-surface mb-2">{league.name}</h3>
                <p className="text-xs text-on-surface-variant/80 line-clamp-2 leading-relaxed mb-4 min-h-[32px]">{league.description}</p>
              </div>

              <div className="pt-4 border-t border-outline-var/20 space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-on-surface-variant" />
                    تعداد اعضا:
                  </span>
                  <span className="font-bold text-on-surface">{league.membersCount} نفر</span>
                </div>

                <button 
                  onClick={() => {
                    setSelectedLeague(league);
                    addToast(`جزئیات عملکرد "${league.name}" باز شد.`, 'info');
                  }}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all border ${style.bg} ${style.text} ${style.border} hover:brightness-110`}
                >
                  <span>مشاهده جزئیات عملکرد</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Popups / Modals for displaying detailed league metrics */}
      {selectedLeague && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-surface-low border border-outline-var/50 max-w-2xl w-full rounded-2xl p-8 relative shadow-2xl animate-in scale-in duration-300 font-sans">
            <button
              onClick={() => setSelectedLeague(null)}
              className="absolute left-6 top-6 p-2 rounded-full hover:bg-surface-high text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* League info header */}
            <div className="flex items-start gap-4 mb-6 border-b border-outline-var/20 pb-6">
              <div className={`p-4 rounded-xl ${themeColorsMap[selectedLeague.colorTheme].bg} ${themeColorsMap[selectedLeague.colorTheme].text}`}>
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-black text-on-surface">{selectedLeague.name}</h3>
                <p className="text-xs text-on-surface-variant mt-1">تعداد اعضای فعال: {selectedLeague.membersCount} نفر - {selectedLeague.level}</p>
              </div>
            </div>

            {/* Interactive Grid of metric adjustments & mock values */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
              {/* Sliders panel */}
              <div className="space-y-6">
                <h4 className="font-bold text-sm text-on-surface flex items-center gap-2 mb-3">
                  <Sliders className="w-4 h-4 text-brand-primary" />
                  شبیه‌سازی اهداف و عملکرد
                </h4>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant">تحقق هدف کل:</span>
                    <span className="font-bold text-brand-primary">{targetSalesPercent}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={targetSalesPercent} 
                    onChange={(e) => setTargetSalesPercent(Number(e.target.value))}
                    className="w-full h-1 bg-surface-lowest rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant">میزان مشارکت فعال:</span>
                    <span className="font-bold text-brand-primary">{participationRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={participationRate} 
                    onChange={(e) => setParticipationRate(Number(e.target.value))}
                    className="w-full h-1 bg-surface-lowest rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                </div>

                <div className="bg-brand-primary/5 p-4 rounded-xl border border-brand-primary/10 text-xs text-on-surface-variant leading-relaxed">
                  <div className="font-bold text-brand-primary flex items-center gap-1 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    تحلیل تخمینی سیستم:
                  </div>
                  با این درصد از عملکرد، مجموع پاداش‌های فصلی کل لیگ با ضریب <span className="font-bold text-on-surface">۱.۴۵ برابر</span> پرداخت شده و ۴ نفر جدید به لیست نامزدهای الماس ارتقا می‌یابند.
                </div>
              </div>

              {/* Mock top members list */}
              <div className="bg-surface-lowest p-6 rounded-2xl border border-outline-var/20">
                <h4 className="font-bold text-sm text-on-surface flex items-center gap-2 mb-4">
                  <Target className="w-4 h-4 text-amber-500" />
                  برترین‌های هفته در این لیگ
                </h4>
                
                <div className="space-y-4">
                  {mockTopMembers.map((member, i) => (
                    <div key={i} className="flex justify-between items-center text-xs border-b border-outline-var/10 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 bg-amber-500/10 text-amber-500 font-bold rounded-full flex items-center justify-center text-[10px]">
                          {i+1}
                        </span>
                        <span className="font-bold text-on-surface">{member.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-brand-primary">{member.points} امتیازی</span>
                        <span className="text-[10px] text-on-surface-variant/70 block">{member.rank}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions for modal */}
            <div className="flex flex-wrap gap-3 justify-end pt-4 border-t border-outline-var/25">
              <button
                onClick={handleSendBroadcast}
                className="bg-brand-primary hover:brightness-110 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>ارسال پیام انگیزشی به کل اعضا</span>
              </button>
              <button
                onClick={() => setSelectedLeague(null)}
                className="bg-surface-high hover:bg-surface-container-highest text-on-surface-variant font-bold text-xs px-5 py-3 rounded-xl transition-all"
              >
                بستن پنجره جزئیات
              </button>
            </div>

          </div>
        </div>
      )}
      
    </div>
  );
}
