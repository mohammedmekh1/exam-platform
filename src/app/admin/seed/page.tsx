"use client";
import { useState } from 'react';
import { Database, CheckCircle, AlertCircle, Loader2, Users, ClipboardList } from 'lucide-react';

export default function AdminSeedPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setSuccess(false);
    
    try {
      const res = await fetch('/api/admin/seed', { method: 'POST' });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'فشل إنشاء البيانات');
      
      setResult(data.data);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">بيانات تجريبية</h1>
        <p className="text-gray-500 text-sm mt-1">تهيئة المنصة بحسابات وبيانات للاختبار</p>
      </div>

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-2 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl">
          <CheckCircle className="h-5 w-5" />
          <div>
            <p className="font-medium">تم إنشاء البيانات بنجاح!</p>
            {result && (
              <p className="text-sm mt-1">
                {result.exams} اختبارات • {result.questions} أسئلة • {result.sessions} جلسة
              </p>
            )}
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">
          <AlertCircle className="h-5 w-5" />
          <p>{error}</p>
        </div>
      )}

      {/* Test Accounts */}
      <div className="exam-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Users className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">حسابات الاختبار</h3>
        </div>
        
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🛡️</span>
              <span className="font-medium text-purple-900">مالك / مشرف</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">admin@exam.dz</p>
            <p className="text-xs text-gray-500">كلمة المرور: Admin123!</p>
          </div>

          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">📚</span>
              <span className="font-medium text-emerald-900">معلم</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">teacher@exam.dz</p>
            <p className="text-xs text-gray-500">كلمة المرور: Teacher123!</p>
          </div>

          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🎓</span>
              <span className="font-medium text-blue-900">طالب</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">student@exam.dz</p>
            <p className="text-xs text-gray-500">كلمة المرور: Student123!</p>
          </div>
        </div>

        <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-800 text-sm">
          <p className="font-medium mb-1">⚠️ ملاحظة:</p>
          <p>سجّل هذه الحسابات يدوياً من <a href="/auth/register" className="underline">/auth/register</a> ثم عيّن الأدوار من Supabase SQL Editor</p>
        </div>
      </div>

      {/* Generate Data */}
      <div className="exam-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">بيانات الاختبار</h3>
        </div>
        
        <p className="text-gray-600 text-sm">
          ينشئ للحساب الحالي: اختبارَين + 5 أسئلة + جلسة مؤرشفة
        </p>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="exam-btn-primary flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> جاري الإنشاء...</>
          ) : (
            <><ClipboardList className="h-4 w-4" /> إنشاء البيانات</>
          )}
        </button>
      </div>

      {/* Steps */}
      <div className="exam-card p-6 space-y-4">
        <h3 className="font-semibold text-gray-900">خطوات الاختبار</h3>
        <ol className="space-y-2 text-sm text-gray-600 list-decimal list-inside">
          <li>سجّل دخول كمعلم → أنشئ اختباراً → انسخ الرابط</li>
          <li>افتح رابط الاختبار في نافذة خاصة (بدون تسجيل)</li>
          <li>أدخل اسمك وإيميلك وابدأ الاختبار</li>
          <li>ارجع للوحة المعلم وتحقق من النتائج</li>
          <li>سجّل دخول كمشرف وراجع كل البيانات</li>
        </ol>
      </div>
    </div>
  );
}