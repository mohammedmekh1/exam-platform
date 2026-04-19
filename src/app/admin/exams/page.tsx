"use client";
import { ClipboardList, Plus, Search, Filter, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminExamsPage() {
  const router = useRouter();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الاختبارات</h1>
          <p className="text-gray-500 text-sm mt-1">عرض وتعديل جميع اختبارات المنصة</p>
        </div>
        {/* ✅ تم الإصلاح: زر يوجه لإنشاء اختبار */}
        <button 
          onClick={() => router.push('/app/teacher/exams/new')}
          className="exam-btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> اختبار جديد
        </button>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="البحث عن اختبار..." 
            className="exam-input pl-10"
          />
        </div>
        <button className="exam-btn-secondary flex items-center gap-2">
          <Filter className="h-4 w-4" /> تصفية
        </button>
      </div>

      <div className="exam-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-right p-4 text-sm font-medium text-gray-500">الاختبار</th>
                <th className="text-right p-4 text-sm font-medium text-gray-500">المعلم</th>
                <th className="text-right p-4 text-sm font-medium text-gray-500">الحالة</th>
                <th className="text-right p-4 text-sm font-medium text-gray-500">الطلاب</th>
                <th className="text-right p-4 text-sm font-medium text-gray-500">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-50">
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  <ClipboardList className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>لا توجد اختبارات بعد</p>
                  <p className="text-sm mt-1">
                    قم بزيارة <a href="/admin/seed" className="text-indigo-600 hover:underline">/admin/seed</a> لتوليد بيانات تجريبية
                  </p>
                  {/* ✅ زر إضافي */}
                  <button 
                    onClick={() => router.push('/app/teacher/exams/new')}
                    className="mt-3 text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center justify-center gap-1"
                  >
                    <Plus className="h-4 w-4" /> إنشاء أول اختبار
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}