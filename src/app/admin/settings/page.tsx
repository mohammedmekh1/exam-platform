"use client";
import { Settings, Save, Bell, Shield, Globe, CreditCard, MapPin } from 'lucide-react';

export default function AdminSettingsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">إعدادات المنصة</h1>
        <p className="text-gray-500 text-sm mt-1">تكوين إعدادات النظام العامة</p>
      </div>

      {/* General Settings */}
      <div className="exam-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">الإعدادات العامة</h3>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              اسم المنصة
            </label>
            <input 
              type="text" 
              defaultValue="EXAM" 
              className="exam-input"
              placeholder="اسم المنصة"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              الدولة
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select className="exam-input pl-10" defaultValue="TN">
                <option value="TN">🇹🇳 تونس</option>
                <option value="DZ">🇩🇿 الجزائر</option>
                <option value="SA">🇸🇦 السعودية</option>
                <option value="EG">🇪🇬 مصر</option>
                <option value="MA">🇲🇦 المغرب</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              اللغة الافتراضية
            </label>
            <select className="exam-input" defaultValue="ar">
              <option value="ar">العربية</option>
              <option value="en">English</option>
              <option value="fr">Français</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              المنطقة الزمنية
            </label>
            <select className="exam-input" defaultValue="Africa/Tunis">
              <option value="Africa/Tunis">تونس (GMT+1)</option>
              <option value="Africa/Algiers">الجزائر (GMT+1)</option>
              <option value="Asia/Riyadh">الرياض (GMT+3)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Email Settings */}
      <div className="exam-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">إعدادات البريد الإلكتروني</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">تأكيد البريد الإلكتروني</p>
              <p className="text-xs text-gray-500">مطالبة المستخدمين بتأكيد بريدهم</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">إشعارات التسجيل الجديد</p>
              <p className="text-xs text-gray-500">إرسال إشعار عند تسجيل مستخدم جديد</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="exam-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">الأمان والمصادقة</h3>
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              الحد الأدنى لطول كلمة المرور
            </label>
            <input 
              type="number" 
              defaultValue={8} 
              min={6}
              max={20}
              className="exam-input"
            />
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">المصادقة الثنائية (2FA)</p>
              <p className="text-xs text-gray-500">السماح للمستخدمين بتفعيل 2FA</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Payment Settings */}
      <div className="exam-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">الاشتراكات والدفع</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">تفعيل نظام الاشتراكات</p>
              <p className="text-xs text-gray-500">السماح بالاشتراكات المدفوعة</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <button className="exam-btn-secondary">إلغاء</button>
        <button className="exam-btn-primary flex items-center gap-2">
          <Save className="h-4 w-4" /> حفظ التغييرات
        </button>
      </div>
    </div>
  );
}
