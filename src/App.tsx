import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ProfileView from './components/ProfileView';
import RankingsView from './components/RankingsView';
import LeaguesView from './components/LeaguesView';
import NotificationsView from './components/NotificationsView';
import { TabType, Activity, AlertNotification } from './types';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Initial mock activities (fully reactive)
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 'act-1',
      title: 'تکمیل وظیفه: بازبینی کد زیرساخت سیستم حسابداری شعب',
      time: '۳ ساعت پیش',
      points: '+۱۵۰',
      type: 'task',
    },
    {
      id: 'act-2',
      title: 'دریافت نشان گران‌بهای: ناجی پروژه فصلی کلاینت',
      time: 'دیروز',
      points: '+۵۰۰',
      type: 'badge',
    },
    {
      id: 'act-3',
      title: 'پیروزی تیمی در ماراتن عملکرد هفتگی فروش منطقه غرب',
      time: '۳ روز پیش',
      points: '+۳۰۰',
      type: 'team_win',
    }
  ]);

  // Initial mock notifications (fully reactive)
  const [notifications, setNotifications] = useState<AlertNotification[]>([
    {
      id: 'not-1',
      title: 'چالش حیاتی "توسعه سریع معماری" رو به پایان است.',
      description: 'فقط ۳ ساعت فرصت باقی مانده تا کدهای بهینه‌سازی را بدون خطاهای ساختاری ثبت و امتیاز متمایز را کسب کنید.',
      type: 'error',
      time: 'هم‌اکنون',
      isRead: false,
      category: 'سیستم',
      priority: 'بحرانی'
    },
    {
      id: 'not-2',
      title: 'رتبه تیمی شما به سطح نقره‌ای ارتقا یافت!',
      description: 'با صعود مقتدرانه به لیگ پلاتینیوم، پاداش‌ها و تسهیلات متمایز عملکرد سازمانی برای اعضا گشوده شد.',
      type: 'secondary',
      time: '۴ ساعت پیش',
      isRead: false,
      category: 'لیگ‌ها',
      priority: 'مهم'
    },
    {
      id: 'not-3',
      title: 'گزارش ارزیابی شاخص‌های عملکرد فنی صادر گردید.',
      description: 'گزارش تفصیلی مربوط به میزان تحقق اهداف و ثبات عملکرد شغلی در کارتابل شما بارگذاری شده است.',
      type: 'primary',
      time: 'دیروز',
      isRead: true,
      category: 'گزارش‌ها',
      priority: 'عادی'
    }
  ]);

  // Handle HTML document body theme class application
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.remove('light');
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
      html.classList.add('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      addToast(
        newTheme === 'dark' ? 'حالت تاریک فعال شد.' : 'حالت روشن فعال شد.',
        'info'
      );
      return newTheme;
    });
  };

  // Toast dispatch helper
  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, message, type }]);

    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-bg-base transition-colors duration-300">
      {/* Right Sidebar navigation panel */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        unreadNotificationsCount={unreadNotificationsCount}
      />

      {/* Main Container Wrapper */}
      <div className="mr-64 min-h-screen pt-16 transition-all duration-300">
        {/* Header Action controls */}
        <Header 
          theme={theme} 
          toggleTheme={toggleTheme} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          unreadNotificationsCount={unreadNotificationsCount}
          onOpenNotifications={() => setActiveTab('notifications')}
        />

        {/* Content Stages */}
        <main className="p-8">
          {activeTab === 'home' && (
            <HomeView 
              setActiveTab={setActiveTab} 
              activities={activities}
              setActivities={setActivities}
              addToast={addToast}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView addToast={addToast} />
          )}

          {activeTab === 'rankings' && (
            <RankingsView addToast={addToast} />
          )}

          {activeTab === 'leagues' && (
            <LeaguesView addToast={addToast} />
          )}

          {activeTab === 'notifications' && (
            <NotificationsView 
              notifications={notifications}
              setNotifications={setNotifications}
              addToast={addToast}
            />
          )}
        </main>
      </div>

      {/* Toast Notification Container Overlay */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3 max-w-sm w-full font-sans pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-2xl flex items-center justify-between border gap-3 animate-in slide-in-from-left-4 duration-300 ${
              toast.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500'
                : toast.type === 'warning'
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
                : 'bg-blue-500/10 border-blue-500/30 text-blue-400'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              ) : toast.type === 'warning' ? (
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <Info className="w-5 h-5 flex-shrink-0" />
              )}
              <span className="text-xs font-bold leading-relaxed">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-full hover:bg-black/10 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
