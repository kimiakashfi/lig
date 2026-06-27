import React, { useState } from 'react';
import { 
  Zap, 
  Award, 
  TrendingUp, 
  Star, 
  Rocket, 
  Megaphone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ChevronLeft,
  X,
  Plus
} from 'lucide-react';
import { Activity, TabType } from '../types';

interface HomeViewProps {
  setActiveTab: (tab: TabType) => void;
  activities: Activity[];
  setActivities: React.Dispatch<React.SetStateAction<Activity[]>>;
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function HomeView({ setActiveTab, activities, setActivities, addToast }: HomeViewProps) {
  const [chartPeriod, setChartPeriod] = useState<'weekly' | 'monthly'>('weekly');
  const [activeChallengesCount, setActiveChallengesCount] = useState(3);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  
  // Custom states for new challenge form
  const [challengeTitle, setChallengeTitle] = useState('');
  const [challengeDifficulty, setChallengeDifficulty] = useState('متوسط');
  const [challengeScore, setChallengeScore] = useState(250);

  const [alerts, setAlerts] = useState([
    {
      id: 'alert-1',
      title: 'چالش "توسعه سریع" تا ۳ ساعت دیگر به پایان می‌رسد.',
      actionText: 'بررسی فوری',
      type: 'error',
      bgColor: 'bg-red-500/10 border-red-500/30 text-red-500',
    },
    {
      id: 'alert-2',
      title: 'تیم شما به رده "نقره‌ای" صعود کرد!',
      desc: 'پاداش ویژه برای همه اعضا فعال شد.',
      type: 'secondary',
      bgColor: 'bg-amber-500/10 border-amber-500/30 text-amber-500',
    },
    {
      id: 'alert-3',
      title: 'گزارش ماهانه آماده است.',
      desc: 'تحلیل دقیق نقاط قوت و ضعف عملکرد شما.',
      type: 'primary',
      bgColor: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    }
  ]);

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!challengeTitle.trim()) {
      addToast('لطفاً عنوان چالش را وارد کنید.', 'warning');
      return;
    }
    setActiveChallengesCount(prev => prev + 1);
    
    // Add activity
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      title: `پذیرش چالش جدید: ${challengeTitle} (${challengeDifficulty})`,
      time: 'هم‌اکنون',
      points: `+${challengeScore}`,
      type: 'task',
    };
    setActivities([newActivity, ...activities]);
    addToast(`چالش "${challengeTitle}" با موفقیت پذیرفته شد!`, 'success');
    setShowChallengeModal(false);
    setChallengeTitle('');
  };

  const dismissAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
    addToast('اعلان با موفقیت بایگانی شد.', 'info');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Welcome Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-on-surface mb-2">سلام، قهرمان!</h2>
          <p className="text-on-surface-variant text-sm font-sans">عملکرد شما در هفته اخیر ۱۳٪ بهبود یافته است.</p>
        </div>
        <button
          onClick={() => setShowChallengeModal(true)}
          className="bg-brand-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-lg shadow-primary/20 cursor-pointer"
        >
          <Zap className="w-5 h-5 animate-bounce" />
          <span>چالش جدید</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Rتبه فعلی */}
        <div className="glass-card p-6 rounded-2xl shadow-sm border-r-4 border-brand-primary transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <span className="p-2 bg-brand-primary/10 text-brand-primary rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-emerald-500 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              +۲ پله
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-sans mb-1">رتبه فعلی در لیگ</p>
          <h3 className="text-3xl font-black text-on-surface font-mono">#۱۲</h3>
        </div>

        {/* Card 2: کل امتیازات */}
        <div className="glass-card p-6 rounded-2xl shadow-sm border-r-4 border-brand-secondary transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <span className="p-2 bg-brand-secondary-container/20 text-brand-secondary-container rounded-xl">
              <Star className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-brand-primary flex items-center gap-1 bg-brand-primary/10 px-2 py-0.5 rounded-full">
              +۴۵۰ امتیاز
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-sans mb-1">کل امتیازات تجمیعی</p>
          <h3 className="text-3xl font-black text-on-surface font-mono">۸,۴۲۰</h3>
        </div>

        {/* Card 3: رشد عملکرد */}
        <div className="glass-card p-6 rounded-2xl shadow-sm border-r-4 border-brand-tertiary transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <span className="p-2 bg-brand-tertiary/10 text-brand-tertiary rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-brand-primary flex items-center gap-1 bg-brand-primary/10 px-2 py-0.5 rounded-full">
              ۱۳٪ افزایش
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-sans mb-1">رشد شاخص کل عملکرد</p>
          <h3 className="text-3xl font-black text-on-surface font-mono">۸۸٪</h3>
        </div>

        {/* Card 4: چالش‌های فعال */}
        <div className="glass-card p-6 rounded-2xl shadow-sm border-r-4 border-red-500 transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <span className="p-2 bg-red-500/10 text-red-500 rounded-xl">
              <Rocket className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-red-500 flex items-center gap-1 bg-red-500/10 px-2 py-0.5 rounded-full">
              ۴ فعال در این ماه
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-sans mb-1">چالش‌های فعال پذیرفته شده</p>
          <h3 className="text-3xl font-black text-on-surface font-mono">{activeChallengesCount}</h3>
        </div>
      </div>

      {/* Center Layout: Chart & Alerts */}
      <div className="grid grid-cols-12 gap-8">
        {/* Score Trends Line Chart */}
        <div className="col-span-12 lg:col-span-8 bg-surface-lowest p-6 rounded-2xl border border-outline-var shadow-sm flex flex-col transition-all duration-300">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="font-sans font-bold text-lg text-on-surface">روند تغییرات امتیاز</h4>
              <p className="text-xs text-on-surface-variant/70">مقایسه عملکرد و امتیازات در دوره‌های زمانی اخیر</p>
            </div>
            <div className="flex gap-1 bg-surface-low p-1 rounded-xl">
              <button
                onClick={() => setChartPeriod('weekly')}
                className={`px-4 py-1.5 text-xs rounded-lg font-bold transition-all duration-300 ${
                  chartPeriod === 'weekly'
                    ? 'bg-brand-primary text-white shadow'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                هفتگی
              </button>
              <button
                onClick={() => setChartPeriod('monthly')}
                className={`px-4 py-1.5 text-xs rounded-lg font-bold transition-all duration-300 ${
                  chartPeriod === 'monthly'
                    ? 'bg-brand-primary text-white shadow'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                ماهانه
              </button>
            </div>
          </div>

          <div className="flex-1 relative min-h-[300px] flex items-end">
            <svg className="w-full h-64 overflow-visible" viewBox="0 0 800 240">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3"></stop>
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0"></stop>
                </linearGradient>
              </defs>

              {/* Dynamic Path lines depending on Period */}
              {chartPeriod === 'weekly' ? (
                <>
                  <path
                    className="sparkline-path"
                    d="M 50,180 Q 150,160 250,190 T 450,120 T 650,90 T 750,50 L 750,230 L 50,230 Z"
                    fill="url(#chartGradient)"
                    style={{ transition: 'd 0.5s ease-in-out' }}
                  ></path>
                  <path
                    className="sparkline-path"
                    d="M 50,180 Q 150,160 250,190 T 450,120 T 650,90 T 750,50"
                    fill="none"
                    stroke="var(--primary)"
                    strokeLinecap="round"
                    strokeWidth="4"
                    style={{ transition: 'd 0.5s ease-in-out' }}
                  ></path>
                  <circle cx="250" cy="190" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۲,۵۰۰ امتیاز</title></circle>
                  <circle cx="450" cy="120" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۵,۲۰۰ امتیاز</title></circle>
                  <circle cx="650" cy="90" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۷,۴۰۰ امتیاز</title></circle>
                  <circle cx="750" cy="50" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۹,۸۰۰ امتیاز</title></circle>
                </>
              ) : (
                <>
                  <path
                    className="sparkline-path"
                    d="M 50,200 Q 150,220 250,140 T 450,170 T 650,80 T 750,30 L 750,230 L 50,230 Z"
                    fill="url(#chartGradient)"
                    style={{ transition: 'd 0.5s ease-in-out' }}
                  ></path>
                  <path
                    className="sparkline-path"
                    d="M 50,200 Q 150,220 250,140 T 450,170 T 650,80 T 750,30"
                    fill="none"
                    stroke="var(--primary)"
                    strokeLinecap="round"
                    strokeWidth="4"
                    style={{ transition: 'd 0.5s ease-in-out' }}
                  ></path>
                  <circle cx="250" cy="140" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۴,۰۰۰ امتیاز</title></circle>
                  <circle cx="450" cy="170" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۳,۵۰۰ امتیاز</title></circle>
                  <circle cx="650" cy="80" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۸,۰۰۰ امتیاز</title></circle>
                  <circle cx="750" cy="30" fill="var(--bg-base)" r="6" stroke="var(--primary)" strokeWidth="3" className="cursor-pointer hover:scale-150 transition-transform"><title>۱۱,۵۰۰ امتیاز</title></circle>
                </>
              )}
            </svg>
            
            {/* Guide labels */}
            <div className="absolute right-0 top-0 h-full flex flex-col justify-between text-[10px] text-on-surface-variant/40 pr-2 pointer-events-none font-mono">
              <span>12,000</span>
              <span>9,000</span>
              <span>6,000</span>
              <span>3,000</span>
              <span>0</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between px-12 text-[10px] text-on-surface-variant/60 font-medium">
            <span>{chartPeriod === 'weekly' ? 'هفته ۱' : 'فروردین'}</span>
            <span>{chartPeriod === 'weekly' ? 'هفته ۲' : 'اردیبهشت'}</span>
            <span>{chartPeriod === 'weekly' ? 'هفته ۳' : 'خرداد'}</span>
            <span>{chartPeriod === 'weekly' ? 'هفته ۴' : 'تیر'}</span>
          </div>
        </div>

        {/* Important alerts & Quick Actions */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          {/* Alerts panel list */}
          <div className="bg-surface-lowest p-6 rounded-2xl border border-outline-var shadow-sm flex-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-red-500">
                <Megaphone className="w-5 h-5 text-red-500 animate-pulse" />
                <h4 className="font-sans font-bold text-lg text-on-surface">اطلاعیه‌های مهم</h4>
              </div>
              <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full font-sans">
                {alerts.length} اعلان
              </span>
            </div>

            {alerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-center bg-surface-low/30 rounded-xl p-4 border border-dashed border-outline-var/50">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-2" />
                <p className="text-xs text-on-surface-variant">هیچ اعلان جدیدی وجود ندارد.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`p-4 border border-transparent rounded-xl relative ${alert.bgColor} hover:border-outline-var/30 transition-all`}>
                    <button
                      onClick={() => dismissAlert(alert.id)}
                      className="absolute left-2 top-2 p-1 rounded-full hover:bg-black/10 transition-colors text-on-surface-variant/80 hover:text-on-surface"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <p className="text-xs font-bold font-sans mb-1 pr-4">{alert.title}</p>
                    {alert.desc && <p className="text-[11px] text-on-surface-variant mb-2 pr-4">{alert.desc}</p>}
                    {alert.actionText && (
                      <button 
                        onClick={() => {
                          addToast(`بخش "${alert.title}" در حال بررسی است.`, 'info');
                        }}
                        className="text-xs font-black flex items-center gap-1 hover:underline text-red-500 mt-2"
                      >
                        <span>{alert.actionText}</span>
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions grids */}
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setActiveTab('rankings')}
              className="flex flex-col items-center justify-center p-4 bg-surface-lowest border border-outline-var rounded-2xl hover:border-brand-primary hover:text-brand-primary transition-all duration-300 group shadow-sm"
            >
              <Award className="w-6 h-6 mb-2 text-on-surface-variant group-hover:text-brand-primary group-hover:scale-110 transition-transform duration-300" />
              <span className="text-xs font-bold font-sans">رتبه‌ها</span>
            </button>
            <button
              onClick={() => setActiveTab('leagues')}
              className="flex flex-col items-center justify-center p-4 bg-surface-lowest border border-outline-var rounded-2xl hover:border-brand-primary hover:text-brand-primary transition-all duration-300 group shadow-sm"
            >
              <Rocket className="w-6 h-6 mb-2 text-on-surface-variant group-hover:text-brand-primary group-hover:scale-110 transition-transform duration-300" />
              <span className="text-xs font-bold font-sans">لیگ‌ها</span>
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className="flex flex-col items-center justify-center p-4 bg-surface-lowest border border-outline-var rounded-2xl hover:border-brand-primary hover:text-brand-primary transition-all duration-300 group shadow-sm"
            >
              <Megaphone className="w-6 h-6 mb-2 text-on-surface-variant group-hover:text-brand-primary group-hover:scale-110 transition-transform duration-300" />
              <span className="text-xs font-bold font-sans">پیام‌ها</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Timeline Activities & Badges */}
      <div className="grid grid-cols-12 gap-8">
        {/* Recent Activities list timeline */}
        <div className="col-span-12 lg:col-span-8 bg-surface-lowest p-6 rounded-2xl border border-outline-var shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-sans font-bold text-lg text-on-surface">فعالیت‌های اخیر شما</h4>
            <button 
              onClick={() => {
                setActivities([]);
                addToast('تاریخچه فعالیت‌ها با موفقیت بازنشانی شد.', 'info');
              }}
              className="text-xs text-brand-primary hover:underline font-sans"
            >
              پاک کردن تاریخچه
            </button>
          </div>

          {activities.length === 0 ? (
            <div className="text-center py-12 text-on-surface-variant">هیچ فعالیت ثبت شده‌ای یافت نشد.</div>
          ) : (
            <div className="space-y-6 relative before:absolute before:right-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-outline-var/30">
              {activities.map((activity, idx) => (
                <div key={activity.id} className="relative pr-10 flex items-center justify-between group animate-in slide-in-from-right-3 duration-200">
                  <div className={`absolute right-0 w-8 h-8 rounded-full flex items-center justify-center text-white z-10 border-4 border-surface-lowest transition-transform group-hover:scale-110 ${
                    activity.type === 'task' ? 'bg-brand-primary' : activity.type === 'badge' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}>
                    {activity.type === 'task' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    ) : activity.type === 'badge' ? (
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <Star className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface font-sans group-hover:text-brand-primary transition-colors">{activity.title}</p>
                    <p className="text-xs text-on-surface-variant/70 mt-1 font-mono">{activity.time}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-xl text-xs font-mono font-bold ${
                    typeof activity.points === 'string' && activity.points.startsWith('-')
                      ? 'bg-red-500/10 text-red-500'
                      : 'bg-brand-primary/10 text-brand-primary'
                  }`}>
                    {activity.points}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* New Badges layout list */}
        <div className="col-span-12 lg:col-span-4 bg-surface-lowest p-6 rounded-2xl border border-outline-var shadow-sm">
          <h4 className="font-sans font-bold text-lg text-on-surface mb-6">نشان‌های تازه دریافت شده</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center p-4 bg-surface-low/50 rounded-2xl text-center border border-outline-var/25 hover:border-brand-primary/30 transition-all duration-300">
              <div className="w-16 h-16 mb-2 relative flex items-center justify-center">
                {/* SVG circular spin line */}
                <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="45" stroke="var(--primary)" strokeDasharray="10 5" strokeWidth="2"></circle>
                </svg>
                <Star className="w-8 h-8 text-brand-primary" fill="var(--primary)" />
              </div>
              <p className="text-xs font-black font-sans text-on-surface">نابغه کد</p>
              <p className="text-[10px] text-on-surface-variant/70 mt-1 font-sans">۱۰۰٪ پروژه‌ها بدون خطا</p>
            </div>

            <div className="flex flex-col items-center p-4 bg-surface-low/50 rounded-2xl text-center border border-outline-var/25 hover:border-brand-primary/30 transition-all duration-300">
              <div className="w-16 h-16 mb-2 flex items-center justify-center bg-brand-secondary/10 rounded-full">
                <Rocket className="w-8 h-8 text-brand-secondary" />
              </div>
              <p className="text-xs font-black font-sans text-on-surface">سرعت نور</p>
              <p className="text-[10px] text-on-surface-variant/70 mt-1 font-sans">تحویل ۲ هفته زودتر از موعد</p>
            </div>
          </div>
          <button 
            onClick={() => {
              addToast('ورود به تالار افتخارات ممکن است چند ثانیه زمان ببرد...', 'info');
              alert('تالار افتخارات در کدهای پیشرفته بعدی پیاده‌سازی خواهد شد.');
            }}
            className="w-full mt-6 py-3 border border-outline-var rounded-xl text-xs text-on-surface-variant hover:bg-surface-low hover:text-brand-primary transition-all duration-300 font-bold font-sans"
          >
            مشاهده کل تالار افتخارات و نشان‌ها
          </button>
        </div>
      </div>

      {/* Interactive Modal for adding new challenge */}
      {showChallengeModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-surface-low border border-outline-var/50 max-w-md w-full rounded-2xl p-6 relative shadow-2xl animate-in scale-in duration-300">
            <button
              onClick={() => setShowChallengeModal(false)}
              className="absolute left-4 top-4 p-2 rounded-full hover:bg-surface-high text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface">تعریف و پذیرش چالش جدید</h3>
            </div>

            <form onSubmit={handleCreateChallenge} className="space-y-4 font-sans">
              <div>
                <label className="text-xs font-bold text-on-surface block mb-1">عنوان چالش عملکردی:</label>
                <input
                  type="text"
                  placeholder="مثلاً: طراحی پنل ادمین یا تست کیفیت کد"
                  value={challengeTitle}
                  onChange={(e) => setChallengeTitle(e.target.value)}
                  className="w-full bg-surface-lowest text-sm border border-outline-var/30 p-3 rounded-xl focus:ring-2 focus:ring-brand-primary/50 focus:outline-none text-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-on-surface block mb-1">سطح دشواری:</label>
                  <select
                    value={challengeDifficulty}
                    onChange={(e) => setChallengeDifficulty(e.target.value)}
                    className="w-full bg-surface-lowest text-xs border border-outline-var/30 p-3 rounded-xl focus:ring-2 focus:ring-brand-primary/50 text-on-surface focus:outline-none"
                  >
                    <option value="آسان">ساده (۱۰۰ امتیاز)</option>
                    <option value="متوسط">متوسط (۲۵۰ امتیاز)</option>
                    <option value="سخت">دشوار (۵۰۰ امتیاز)</option>
                    <option value="بسیار سخت">سطح بحرانی (۸۰۰ امتیاز)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-on-surface block mb-1">پاداش چالش (امتیاز):</label>
                  <input
                    type="number"
                    value={challengeScore}
                    onChange={(e) => setChallengeScore(Number(e.target.value))}
                    className="w-full bg-surface-lowest text-xs border border-outline-var/30 p-3 rounded-xl focus:ring-2 focus:ring-brand-primary/50 focus:outline-none text-on-surface"
                  />
                </div>
              </div>

              <div className="bg-brand-primary/5 border border-brand-primary/10 p-4 rounded-xl text-[11px] text-on-surface-variant leading-relaxed">
                <span className="font-bold text-brand-primary block mb-1">قوانین پذیرش چالش:</span>
                با پذیرش این چالش متعهد می‌شوید ظرف بازه زمانی ۴۸ ساعت آینده وظیفه محوله را با درصد خطای کمتر از ۵٪ به اتمام برسانید. در غیر این صورت ۵۰ امتیاز از حساب شما کسر می‌گردد.
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-outline-var/30">
                <button
                  type="submit"
                  className="bg-brand-primary hover:brightness-110 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all"
                >
                  پذیرش و شروع چالش
                </button>
                <button
                  type="button"
                  onClick={() => setShowChallengeModal(false)}
                  className="bg-surface-high hover:bg-surface-container-highest text-on-surface-variant font-bold text-xs px-5 py-2.5 rounded-xl transition-all"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
