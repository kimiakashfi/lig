import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  TrendingDown, 
  Star, 
  Zap, 
  Lock,
  Lightbulb,
  Plus
} from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  score: number;
}

interface ProfileProps {
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function ProfileView({ addToast }: ProfileProps) {
  const [weeklyView, setWeeklyView] = useState(true);
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);
  
  // Interactive skills assessment
  const [strengths, setStrengths] = useState<Skill[]>([
    { id: 'str-1', name: 'رهبری تیم در بحران‌های فنی', score: 4 },
    { id: 'str-2', name: 'تحلیل داده‌های کلان عملکردی', score: 5 },
  ]);

  const [growthAreas, setGrowthAreas] = useState<Skill[]>([
    { id: 'gro-1', name: 'مدیریت زمان در پروژه‌های موازی با اهمیت بالا', score: 2 },
    { id: 'gro-2', name: 'ارائه گزارش‌های فنی اثربخش به مدیران ارشد', score: 3 },
  ]);

  // Daily scores list for bar charts
  const dailyScores = [
    { day: 'شنبه', score: 980 },
    { day: '۱شنبه', score: 1120 },
    { day: '۲شنبه', score: 1040 },
    { day: '۳شنبه', score: 1350 },
    { day: '۴شنبه', score: 1280 },
    { day: '۵شنبه', score: 1640 },
    { day: 'جمعه', score: 1420 },
  ];

  // Adjust interactive skill score
  const adjustScore = (id: string, type: 'strength' | 'growth', dotIdx: number) => {
    const list = type === 'strength' ? strengths : growthAreas;
    const updated = list.map(item => {
      if (item.id === id) {
        const newScore = dotIdx + 1;
        addToast(`مهارت "${item.name}" به سطح ${newScore} از ۵ تغییر یافت.`, 'info');
        return { ...item, score: newScore };
      }
      return item;
    });
    if (type === 'strength') setStrengths(updated);
    else setGrowthAreas(updated);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Profile Header (Asymmetric Layout) */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface-lowest border border-outline-var/30 rounded-2xl p-8 flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden shadow-sm">
          {/* Subtle graphic accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-bl-full pointer-events-none" />
          
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-lg border-4 border-surface-low ring-4 ring-brand-primary/20">
              <img 
                alt="Profile Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSgdxH8QZ_Puqj5hfL8GNe5Z51kRQSiHDdBn8WVDEU38MhJQvz1q07xkWyQNGfWPm5_OupvQ7wPg6ZASjRNNXIS_oBuShBdN06Q0N03NBeav-RizKPK5-S7RrnHNiDsfZ3vf6ohU6ro_8mwBtraj9G5BiMmsq9Lnj7nV6XbhTBSPy7wkSbkyWoLgpxnW0VWS0WIWYHfovt5tYQAVB5bpVCcXo_c5TQWSIJ6jEHwi0JfAmP8rvdzvogRgr99N2YB7OxDvrZBXONAg"
              />
            </div>
            {/* Verified icon badge */}
            <div className="absolute -bottom-3 -right-3 bg-brand-primary text-white w-10 h-10 rounded-full flex items-center justify-center border-4 border-surface-lowest shadow-md">
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
          </div>

          <div className="flex-1 space-y-4 text-center md:text-right">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-on-surface">آریا راد</h2>
              <p className="text-sm font-semibold text-brand-primary mt-1">تیم استراتژی - منطقه غرب</p>
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <div className="bg-surface-mid px-4 py-2 rounded-full flex items-center gap-2 border border-outline-var/20">
                <Award className="w-4 h-4 text-brand-primary" />
                <span className="text-xs font-bold text-on-surface-variant font-sans">رتبه ۱۲ کل سازمانی</span>
              </div>
              <div className="bg-surface-mid px-4 py-2 rounded-full flex items-center gap-2 border border-outline-var/20">
                <Star className="w-4 h-4 text-amber-500" fill="currentColor" />
                <span className="text-xs font-bold text-on-surface-variant font-sans">لیگ الماس</span>
              </div>
            </div>
          </div>
        </div>

        {/* Current Score Progress card */}
        <div className="md:col-span-4 bg-brand-primary text-white rounded-2xl p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
          <div>
            <p className="text-xs opacity-80 font-sans">امتیاز کل این فصل شما</p>
            <h3 className="text-[44px] font-black leading-none tracking-tight font-mono mt-1">۱۲,۸۴۰</h3>
          </div>
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] opacity-90 font-sans">پیشرفت تا سطح شغلی بعدی</span>
              <span className="text-xs font-bold font-mono">۸۵٪</span>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-white h-full transition-all duration-1000" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Metric 1 */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="bg-brand-primary/10 p-2.5 rounded-xl text-brand-primary">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-emerald-500 font-bold text-xs bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
              <TrendingUp className="w-3.5 h-3.5" /> +۱۲٪
            </span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant/70 font-sans">تحقق شاخص‌های هدف</p>
            <h4 className="text-2xl font-black text-on-surface font-mono mt-1">۹۴.۲٪</h4>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="bg-brand-secondary-container/20 p-2.5 rounded-xl text-brand-secondary">
              <Star className="w-5 h-5" />
            </div>
            <span className="text-emerald-500 font-bold text-xs bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
              <TrendingUp className="w-3.5 h-3.5" /> +۵٪
            </span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant/70 font-sans">بهره‌وری مشارکتی تیمی</p>
            <h4 className="text-2xl font-black text-on-surface font-mono mt-1">۸۸.۵٪</h4>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="bg-amber-500/10 p-2.5 rounded-xl text-amber-500">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-red-500 font-bold text-xs bg-red-500/10 px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
              <TrendingDown className="w-3.5 h-3.5" /> -۲٪
            </span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant/70 font-sans">ثبات و استمرار عملکرد</p>
            <h4 className="text-2xl font-black text-on-surface font-mono mt-1">۹۱٪</h4>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="bg-red-500/10 p-2.5 rounded-xl text-red-500">
              <Lightbulb className="w-5 h-5" />
            </div>
            <span className="text-emerald-500 font-bold text-xs bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
              <TrendingUp className="w-3.5 h-3.5" /> +۱۸٪
            </span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant/70 font-sans">خلاقیت و تفکر نوآورانه</p>
            <h4 className="text-2xl font-black text-on-surface font-mono">۷۶.۴</h4>
          </div>
        </div>
      </section>

      {/* Analytics Column & Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Weekly column bar chart */}
        <div className="md:col-span-8 bg-surface-lowest border border-outline-var p-8 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-sans font-bold text-lg text-on-surface">روند امتیازات روزانه این هفته</h3>
            <div className="flex gap-1 bg-surface-low p-1 rounded-xl">
              <button
                onClick={() => setWeeklyView(true)}
                className={`px-3 py-1 text-xs rounded-lg font-bold transition-all ${
                  weeklyView ? 'bg-brand-primary text-white shadow' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                هفتگی
              </button>
              <button
                onClick={() => setWeeklyView(false)}
                className={`px-3 py-1 text-xs rounded-lg font-bold transition-all ${
                  !weeklyView ? 'bg-brand-primary text-white shadow' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                ماهانه
              </button>
            </div>
          </div>

          {/* Graphical columns */}
          <div className="h-64 flex items-end justify-between gap-4 px-4 relative mt-4">
            {dailyScores.map((item, index) => {
              // Calculate percentage height
              const heightPercent = Math.round((item.score / 1800) * 100);
              const isHovered = hoveredBarIndex === index;
              return (
                <div 
                  key={item.day} 
                  className="flex-1 flex flex-col items-center group relative cursor-pointer"
                  onMouseEnter={() => setHoveredBarIndex(index)}
                  onMouseLeave={() => setHoveredBarIndex(null)}
                >
                  {/* Tooltip score hover */}
                  <div className={`absolute bottom-full mb-2 bg-on-surface text-white text-[10px] py-1 px-2.5 rounded-lg shadow-md transition-opacity duration-200 pointer-events-none ${
                    isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}>
                    {item.score} امتیاز
                  </div>
                  
                  {/* Column Bar with conditional coloring */}
                  <div 
                    onClick={() => addToast(`روز ${item.day} با امتیاز ${item.score} بررسی شد.`, 'info')}
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      isHovered 
                        ? 'bg-brand-primary shadow-lg shadow-primary/20 scale-x-105' 
                        : 'bg-brand-primary/20 hover:bg-brand-primary/40'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  
                  <span className="text-[11px] text-on-surface-variant/80 mt-3 font-sans font-bold">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements checklists */}
        <div className="md:col-span-4 bg-surface-lowest border border-outline-var p-8 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-sans font-bold text-lg text-on-surface mb-6">افتخارات و دستاوردها</h3>
            <div className="space-y-4">
              <div 
                onClick={() => addToast('شما در ماه فروردین قهرمان کل سازمان شدید.', 'success')}
                className="flex items-center gap-4 p-3 hover:bg-surface-low rounded-xl transition-all cursor-pointer border border-transparent hover:border-outline-var/30 group"
              >
                <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Star className="w-6 h-6" fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface font-sans">قهرمان ماه</p>
                  <p className="text-[10px] text-on-surface-variant/85 font-sans mt-0.5">بیشترین امتیاز در کل ماه فروردین</p>
                </div>
              </div>

              <div 
                onClick={() => addToast('پروژه ارزیابی ریسک با تاخیر صفر و زودتر پایان یافت.', 'success')}
                className="flex items-center gap-4 p-3 hover:bg-surface-low rounded-xl transition-all cursor-pointer border border-transparent hover:border-outline-var/30 group"
              >
                <div className="w-12 h-12 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface font-sans">سرعت عمل بالا</p>
                  <p className="text-[10px] text-on-surface-variant/85 font-sans mt-0.5">پایان به موقع پروژه ۲ هفته زودتر</p>
                </div>
              </div>

              {/* Locked item */}
              <div className="flex items-center gap-4 p-3 opacity-40 grayscale pointer-events-none">
                <div className="w-12 h-12 bg-surface-mid rounded-xl flex items-center justify-center border-2 border-dashed border-outline/50">
                  <Lock className="w-5 h-5 text-on-surface-variant" />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface font-sans">استاد مذاکره</p>
                  <p className="text-[10px] text-on-surface-variant/85 font-sans mt-0.5">نیازمند امضای ۳ قرارداد تجاری بزرگ جدید</p>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => alert('نشان‌های بیشتر به زودی پس از ارزیابی نهایی فعال خواهند شد.')}
            className="w-full mt-6 py-3 text-brand-primary font-bold text-xs border-t border-outline-var/30 hover:bg-brand-primary/5 transition-all duration-300 font-sans"
          >
            مشاهده همه نشان‌ها
          </button>
        </div>
      </div>

      {/* Strengths & Growth Areas */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
        {/* Strengths */}
        <div className="bg-surface-lowest border border-outline-var/30 p-8 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-r-4 border-brand-secondary pr-3 text-brand-secondary">
            <TrendingUp className="w-5 h-5" />
            <h3 className="font-sans font-bold text-lg text-on-surface">نقاط قوت توسعه یافته</h3>
          </div>
          <ul className="space-y-4 font-sans text-sm">
            {strengths.map(skill => (
              <li key={skill.id} className="flex items-center justify-between">
                <span className="text-on-surface text-xs font-medium">{skill.name}</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => adjustScore(skill.id, 'strength', idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all hover:scale-125 ${
                        idx < skill.score ? 'bg-brand-secondary' : 'bg-outline-var/40'
                      }`}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Growth opportunities */}
        <div className="bg-surface-lowest border border-outline-var/30 p-8 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-r-4 border-amber-500 pr-3 text-amber-500">
            <Lightbulb className="w-5 h-5 animate-pulse" />
            <h3 className="font-sans font-bold text-lg text-on-surface">فرصت‌های رشد و بهبود شغلی</h3>
          </div>
          <ul className="space-y-4 font-sans text-sm">
            {growthAreas.map(skill => (
              <li key={skill.id} className="flex items-center justify-between">
                <span className="text-on-surface text-xs font-medium">{skill.name}</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => adjustScore(skill.id, 'growth', idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all hover:scale-125 ${
                        idx < skill.score ? 'bg-amber-500' : 'bg-outline-var/40'
                      }`}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
