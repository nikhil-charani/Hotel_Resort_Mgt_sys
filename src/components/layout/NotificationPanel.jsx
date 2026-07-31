import React from 'react';
import { X, Bell, CheckCircle2, AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function NotificationPanel({ isOpen, onClose }) {
  const { notifications, markAllNotificationsRead } = useSimulation();

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-amber-400" />;
      case 'danger':
        return <ShieldAlert className="h-5 w-5 text-rose-400" />;
      default:
        return <Info className="h-5 w-5 text-blue-400" />;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      ></div>

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 glass-panel border-l border-white/10 shadow-2xl p-6 flex flex-col animate-fade-in animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-gold-500" />
            <h2 className="text-lg font-semibold text-white tracking-wide">Notifications</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Action Button */}
        {notifications.length > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="text-xs text-gold-400 hover:text-gold-300 font-semibold mb-4 text-right transition-colors"
          >
            Mark all as read
          </button>
        )}

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-slate-500">
              <Bell className="h-10 w-10 mb-2 opacity-50" />
              <p className="text-sm">No new notifications</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  notification.read
                    ? 'bg-white/[0.01] border-white/5 opacity-70'
                    : 'bg-white/[0.04] border-white/10 shadow-lg'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5">{getIcon(notification.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold text-white ${!notification.read && 'text-gold-200'}`}>
                      {notification.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{notification.message}</p>
                    <p className="text-[10px] text-slate-500 mt-2">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
