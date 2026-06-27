import React, { useState } from 'react';
import { Search, Sun, Moon, Calendar, Bell, HelpCircle } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  unreadNotificationsCount: number;
  onOpenNotifications: () => void;
}

export default function Header({
  theme,
  toggleTheme,
  searchQuery,
  setSearchQuery,
  unreadNotificationsCount,
  onOpenNotifications,
}: HeaderProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startDate, setDatePickerStart] = useState('1402/01/01');
  const [endDate, setDatePickerEnd] = useState('1402/12/29');

  return (
    <header className="fixed top-0 left-0 right-64 h-16 bg-surface-low/80 backdrop-blur-md border-b border-outline-var/30 flex items-center justify-between px-8 z-30 transition-all duration-300">
      {/* Search Input Bar (Right align in RTL) */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-80 group">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-mid border border-outline-var/30 rounded-full py-2 px-10 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-sm text-on-surface placeholder:text-on-surface-variant/50 transition-all duration-300"
            placeholder="جستجو در عملکرد، تیم‌ها و چالش‌ها..."
          />
          <Search className="w-4 h-4 absolute right-3.5 top-3 text-on-surface-variant group-focus-within:text-brand-primary transition-colors" />
        </div>
      </div>

      {/* Action Controls & Profile (Left align in RTL) */}
      <div className="flex items-center gap-4">
        {/* Toggle Theme Mode */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-surface-high text-on-surface-variant hover:text-on-surface transition-all duration-300 relative group"
          title={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-amber-400 animate-pulse" />
          ) : (
            <Moon className="w-5 h-5 text-indigo-600" />
          )}
          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-surface-lowest border border-outline-var/30 text-on-surface text-[10px] px-2 py-1 rounded shadow-md whitespace-nowrap transition-transform duration-200">
            {theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
          </span>
        </button>

        {/* Date Time Picker Selector */}
        <div className="relative">
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-mid border border-outline-var/20 text-on-surface text-xs font-semibold hover:bg-surface-high hover:border-brand-primary/50 transition-all duration-300 shadow-sm"
          >
            <Calendar className="w-4 h-4 text-brand-primary" />
            <span>انتخاب بازه زمانی</span>
          </button>
          
          {showDatePicker && (
            <div className="absolute left-0 mt-2 w-72 bg-surface-low border border-outline-var/40 rounded-2xl p-4 shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <h4 className="text-xs font-bold text-on-surface mb-3 border-b border-outline-var/20 pb-2">فیلتر بازه زمانی</h4>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-[10px] text-on-surface-variant block mb-1">از تاریخ:</label>
                  <input 
                    type="text" 
                    value={startDate} 
                    onChange={(e) => setDatePickerStart(e.target.value)}
                    className="w-full bg-surface-lowest text-xs border border-outline-var/30 p-2 rounded-lg text-center focus:ring-1 focus:ring-brand-primary"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-on-surface-variant block mb-1">تا تاریخ:</label>
                  <input 
                    type="text" 
                    value={endDate} 
                    onChange={(e) => setDatePickerEnd(e.target.value)}
                    className="w-full bg-surface-lowest text-xs border border-outline-var/30 p-2 rounded-lg text-center focus:ring-1 focus:ring-brand-primary"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => setShowDatePicker(false)}
                  className="px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-lg text-xs hover:bg-brand-primary/20 transition-colors"
                >
                  اعمال فیلتر
                </button>
                <button 
                  onClick={() => setShowDatePicker(false)}
                  className="px-3 py-1 bg-surface-high text-on-surface-variant rounded-lg text-xs hover:bg-surface-container-highest transition-colors"
                >
                  انصراف
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Notifications Alert Center Icon */}
        <button
          onClick={onOpenNotifications}
          className="p-2 rounded-full hover:bg-surface-high text-on-surface-variant hover:text-on-surface transition-all duration-300 relative group"
        >
          <Bell className="w-5 h-5" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
          )}
        </button>

        {/* Help Portal Indicator */}
        <button
          onClick={() => alert('لیگ قهرمانان: سامانه هوشمند مدیریت عملکرد و پایش رتبه‌بندی کارکنان و رده‌های شغلی سازمان.')}
          className="p-2 rounded-full hover:bg-surface-high text-on-surface-variant hover:text-on-surface transition-all duration-300"
        >
          <HelpCircle className="w-5 h-5" />
        </button>

        <div className="h-8 w-[1px] bg-outline-var/30 mx-1" />

        {/* User Status Bar profile info and avatar */}
        <div className="flex items-center gap-3 pr-1">
          <div className="text-right">
            <p className="text-sm font-bold leading-none text-on-surface">سهراب احمدی</p>
            <p className="text-[10px] text-on-surface-variant font-medium mt-1">تیم توسعه محصول</p>
          </div>
          <div className="relative group cursor-pointer">
            <img
              alt="User"
              className="w-10 h-10 rounded-xl object-cover border-2 border-brand-primary/60 group-hover:border-brand-primary transition-all duration-300 shadow-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtF0xaR1V5aphjrXi0XmQmsSABu0W2cwc60r8xo8-8qp9v-NNmxQW7SmZUfohSz_8qW8PUwGlvXHs9q5HhGjYUeKWW1EO-lq_BuiLxB-A6w1JUsS67wgLZQ3j9AhupEMKVKc34IQrLsLpm-UQ4sQAif7AF8iux4s2q8-ZOEzWBdm_hwBRJ9EwU98hwKkFvho3cMYY4l8idyJ6KGqsjZrOIp2fUFVBjKOOhDe4qfq6LLR0tPHi_SNTJeAKNMsU6mJyI_b8w5RyP6w"
            />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-brand-primary border-2 border-surface-low rounded-full" />
          </div>
        </div>
      </div>
    </header>
  );
}
