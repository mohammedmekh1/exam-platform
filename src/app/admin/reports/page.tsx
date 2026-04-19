"use client";
import { BarChart3, Users, ClipboardList, TrendingUp } from 'lucide-react';

export default function AdminReportsPage() {
  const stats = [
    { label: 'إجمالي المستخدمين', value: '0', icon: Users, color: 'text-indigo-600' },
    { label: 'الاختبارات النشطة', value: '0', icon: ClipboardList, color: 'text-emerald-600' },
    { label: 'متوسط الدرجات', value: '0%', icon: TrendingUp, color: 'text-amber-600' },
    { label: 'ساعات الدراسة', value: '0', icon: BarChart3, color: 'text-purple-600' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">التقارير والإحصائيات</h1>
        <p className="text-gray-500 text-sm mt-1">تقارير شاملة عن أداء المنصة</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={i} className="exam-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
              </div>
              <stat.icon className={`h-10 w-10 ${stat.color} opacity-20`} />
            </div>
          </div>
        ))}
      </div>

      <div className="exam-card p-6">
        <h3 className="font-semibold text-gray-900 mb-4">ملاحظة</h3>
        <p className="text-gray-600">
          هذه الصفحة ستعرض بيانات حقيقية بعد توليد البيانات التجريبية. 
          قم بزيارة <a href="/admin/seed" className="text-indigo-600 hover:underline">/admin/seed</a> لتوليد بيانات أولاً.
        </p>
      </div>
    </div>
  );
}
