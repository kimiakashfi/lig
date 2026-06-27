import React, { useState } from 'react';
import { 
  Bell, 
  Trash2, 
  Check, 
  Send, 
  AlertTriangle, 
  Info, 
  Sparkles, 
  CheckCircle2, 
  Filter, 
  MessageSquarePlus,
  BarChart,
  Trash
} from 'lucide-react';
import { AlertNotification } from '../types';

interface NotificationsProps {
  notifications: AlertNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AlertNotification[]>>;
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function NotificationsView({ notifications, setNotifications, addToast }: NotificationsProps) {
  const [filterType, setFilterType] = useState<'all' | 'unread' | 'critical'>('all');
  
  // States for sending new message
  const [recipient, setRecipient] = useState('کل اعضای تیم توسعه');
  const [messageTitle, setMessageTitle] = useState('');
  const [messageBody, setMessageBody] = useState('');

  // Count types
  const criticalCount = notifications.filter(n => n.priority === 'بحرانی').length;
  const warningCount = notifications.filter(n => n.type === 'secondary').length;
  const infoCount = notifications.filter(n => n.type === 'primary').length;
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkAllRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    setNotifications(updated);
    addToast('همه اعلان‌ها به عنوان خوانده شده علامت‌گذاری شدند.', 'success');
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
    addToast('اعلان با موفقیت حذف شد.', 'info');
  };

  const handleToggleRead = (id: string) => {
    const updated = notifications.map(n => {
      if (n.id === id) {
        return { ...n, isRead: !n.isRead };
      }
      return n;
    });
    setNotifications(updated);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageTitle.trim() || !messageBody.trim()) {
      addToast('لطفاً عنوان و متن پیام خود را وارد نمایید.', 'warning');
      return;
    }

    // Create a new notification item represent sending it
    const newNotif: AlertNotification = {
      id: `not-${Date.now()}`,
      title: `پیام فرستاده شده به ${recipient}: ${messageTitle}`,
      description: messageBody,
      type: 'primary',
      category: 'پیام تیمی',
      time: 'هم‌اکنون',
      isRead: false,
      priority: 'عادی'
    };

    setNotifications([newNotif, ...notifications]);
    addToast(`پیام شما به "${recipient}" با موفقیت ارسال شد!`, 'success');
    setMessageTitle('');
    setMessageBody('');
  };

  // Filter list
  const filteredNotifs = notifications.filter(notif => {
    if (filterType === 'unread') return !notif.isRead;
    if (filterType === 'critical') return notif.priority === 'بحرانی';
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300 font-sans">
      
      {/* Title section */}
      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-on-surface">مرکز مدیریت اعلان‌ها</h2>
          <p className="text-on-surface-variant text-sm mt-1">مدیریت هشدارهای بحرانی سیستم، اطلاعیه‌ها، موفقیت‌های تیمی و ارسال پیام</p>
        </div>
        <button 
          onClick={handleMarkAllRead}
          className="bg-brand-primary/10 text-brand-primary border border-brand-primary/20 hover:bg-brand-primary/20 transition-all font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>همه خوانده شدند</span>
        </button>
      </section>

      {/* Summary KPI Count Cards */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono">
        {/* Critical Card */}
        <div className="glass-card p-5 rounded-2xl border-r-4 border-red-500 shadow-sm">
          <p className="text-on-surface-variant text-xs mb-1 font-sans">بحرانی</p>
          <div className="flex justify-between items-baseline">
            <h3 className="text-2xl font-black text-on-surface">{criticalCount}</h3>
            <span className="p-1.5 bg-red-500/10 text-red-500 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Warnings Card */}
        <div className="glass-card p-5 rounded-2xl border-r-4 border-amber-500 shadow-sm">
          <p className="text-on-surface-variant text-xs mb-1 font-sans">هشدارها</p>
          <div className="flex justify-between items-baseline">
            <h3 className="text-2xl font-black text-on-surface">{warningCount}</h3>
            <span className="p-1.5 bg-amber-500/10 text-amber-500 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Alerts Card */}
        <div className="glass-card p-5 rounded-2xl border-r-4 border-blue-500 shadow-sm">
          <p className="text-on-surface-variant text-xs mb-1 font-sans">اطلاعیه‌ها</p>
          <div className="flex justify-between items-baseline">
            <h3 className="text-2xl font-black text-on-surface">{infoCount}</h3>
            <span className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg">
              <Info className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Achievements / Success Card */}
        <div className="glass-card p-5 rounded-2xl border-r-4 border-emerald-500 shadow-sm">
          <p className="text-on-surface-variant text-xs mb-1 font-sans">موفقیت‌ها</p>
          <div className="flex justify-between items-baseline">
            <h3 className="text-2xl font-black text-on-surface">{unreadCount} خوانده نشده</h3>
            <span className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
        </div>
      </section>

      {/* Main Layout Area: Filter & Lists vs Message Creation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Table & Lists */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-lowest rounded-2xl border border-outline-var/30 shadow-sm overflow-hidden">
            {/* Filter buttons bar */}
            <div className="p-6 border-b border-outline-var/25 flex flex-wrap gap-4 justify-between items-center bg-surface-low/30">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-brand-primary" />
                <span className="text-xs font-bold text-on-surface">فیلتر نمایش:</span>
              </div>
              <div className="flex gap-1.5 bg-surface-low p-1 rounded-xl">
                <button
                  onClick={() => setFilterType('all')}
                  className={`px-4 py-1.5 text-xs rounded-lg font-bold transition-all ${
                    filterType === 'all' ? 'bg-brand-primary text-white shadow' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  همه اعلان‌ها
                </button>
                <button
                  onClick={() => setFilterType('unread')}
                  className={`px-4 py-1.5 text-xs rounded-lg font-bold transition-all relative ${
                    filterType === 'unread' ? 'bg-brand-primary text-white shadow' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  خوانده نشده‌ها
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -left-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setFilterType('critical')}
                  className={`px-4 py-1.5 text-xs rounded-lg font-bold transition-all ${
                    filterType === 'critical' ? 'bg-brand-primary text-white shadow' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  اولویت بحرانی
                </button>
              </div>
            </div>

            {/* List entries */}
            <div className="divide-y divide-outline-var/15 font-sans">
              {filteredNotifs.length === 0 ? (
                <div className="text-center py-16 text-on-surface-variant flex flex-col items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-2" />
                  <p className="font-bold text-sm">هیچ اعلانی یافت نشد.</p>
                  <p className="text-xs text-on-surface-variant/75 mt-1">کلیه کارهای روزانه شما به خوبی انجام شده است.</p>
                </div>
              ) : (
                filteredNotifs.map((item) => (
                  <div 
                    key={item.id} 
                    className={`p-6 transition-all flex justify-between items-start gap-4 hover:bg-surface-low/30 ${
                      !item.isRead ? 'bg-brand-primary/5 border-r-4 border-brand-primary' : ''
                    }`}
                  >
                    <div className="flex gap-4 flex-1">
                      {/* Left icon wrapper */}
                      <button 
                        onClick={() => handleToggleRead(item.id)}
                        className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                          item.priority === 'بحرانی' 
                            ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' 
                            : item.type === 'secondary' 
                            ? 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20'
                            : 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
                        }`}
                        title={item.isRead ? 'نشانه‌گذاری به عنوان خوانده نشده' : 'نشانه‌گذاری به عنوان خوانده شده'}
                      >
                        {item.priority === 'بحرانی' ? (
                          <AlertTriangle className="w-5 h-5 animate-pulse" />
                        ) : item.type === 'secondary' ? (
                          <AlertTriangle className="w-5 h-5" />
                        ) : (
                          <Info className="w-5 h-5" />
                        )}
                      </button>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`text-sm ${!item.isRead ? 'font-black text-on-surface' : 'text-on-surface-variant/90'}`}>
                            {item.title}
                          </h4>
                          <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                            item.priority === 'بحرانی' 
                              ? 'bg-red-500/10 text-red-500' 
                              : 'bg-surface-low text-on-surface-variant'
                          }`}>
                            {item.priority}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant leading-relaxed">
                          {item.description}
                        </p>
                        <div className="flex gap-3 text-[10px] text-on-surface-variant/60 pt-1">
                          <span className="font-bold">{item.category}</span>
                          <span>•</span>
                          <span>{item.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleRead(item.id)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          item.isRead 
                            ? 'text-on-surface-variant hover:bg-surface-low' 
                            : 'bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20'
                        }`}
                      >
                        {item.isRead ? 'خوانده نشده' : 'تایید خواندن'}
                      </button>
                      <button
                        onClick={() => handleDeleteNotification(item.id)}
                        className="p-1.5 text-on-surface-variant hover:text-red-500 rounded-lg hover:bg-red-500/10 transition-all cursor-pointer"
                        title="حذف اعلان"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Message draft panel & Stats */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Create & Send new message to team */}
          <div className="bg-surface-lowest rounded-2xl p-6 border border-outline-var/30 shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-6 border-b border-outline-var/15 pb-4">
              <MessageSquarePlus className="w-5 h-5 text-brand-primary" />
              <h3 className="font-sans font-bold text-base text-on-surface">ارسال پیام تیمی جدید</h3>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-4 font-sans">
              <div>
                <label className="text-[11px] font-bold text-on-surface-variant block mb-1">گیرندگان پیام تیمی:</label>
                <select
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-surface-mid border border-outline-var/30 text-xs rounded-xl p-3 focus:ring-1 focus:ring-brand-primary text-on-surface focus:outline-none"
                >
                  <option value="کل اعضای تیم توسعه">کل اعضای تیم توسعه (محصول)</option>
                  <option value="سرپرستان فروش">سرپرستان فروش کل مناطق</option>
                  <option value="مدیر منطقه غرب">مدیران منطقه غرب کشور</option>
                  <option value="لیگ الماس">اعضای تالار الماس</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-on-surface-variant block mb-1">عنوان پیام:</label>
                <input
                  type="text"
                  placeholder="موضوع بیانیه تیمی خود را بنویسید..."
                  value={messageTitle}
                  onChange={(e) => setMessageTitle(e.target.value)}
                  className="w-full bg-surface-mid border border-outline-var/30 text-xs rounded-xl p-3 focus:ring-1 focus:ring-brand-primary text-on-surface focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-on-surface-variant block mb-1">متن تفصیلی پیام:</label>
                <textarea
                  placeholder="پیشنهادات، تسک‌های معوقه تیمی یا پیام انگیزشی خود را اینجا قرار دهید..."
                  rows={4}
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  className="w-full bg-surface-mid border border-outline-var/30 text-xs rounded-xl p-3 focus:ring-1 focus:ring-brand-primary text-on-surface focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary hover:brightness-110 text-white font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>ثبت و ارسال پیام به تیم</span>
              </button>
            </form>
          </div>

          {/* Graphical Messages Trend (SVG) */}
          <div className="bg-surface-lowest rounded-2xl p-6 border border-outline-var/30 shadow-sm flex flex-col">
            <h3 className="font-sans font-bold text-sm text-on-surface mb-4 flex items-center gap-2">
              <BarChart className="w-4 h-4 text-brand-primary" />
              آمار حجم پیام‌های دریافتی روزانه
            </h3>
            
            {/* SVG bar grid representing trend */}
            <div className="h-32 flex items-end justify-between gap-3 px-2 pt-4">
              {[4, 8, 12, 6, 9, 15, 10].map((val, idx) => {
                const heightPercent = (val / 18) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative cursor-pointer">
                    <div className="absolute bottom-full mb-1 bg-on-surface text-white text-[9px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      {val} عدد
                    </div>
                    <div 
                      className="w-full bg-brand-primary/20 hover:bg-brand-primary rounded-t transition-colors"
                      style={{ height: `${heightPercent}%` }}
                    />
                    <span className="text-[9px] text-on-surface-variant/50 font-mono">
                      {['ش', '۱ش', '۲ش', '۳ش', '۴ش', '۵ش', 'ج'][idx]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
