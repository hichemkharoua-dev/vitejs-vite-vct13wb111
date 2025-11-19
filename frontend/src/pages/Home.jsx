import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, AlertTriangle, Users, BarChart3 } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* شريط التنقل */}
      <nav className="bg-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">منصة انشغالاتي</h1>
                <p className="text-gray-600">النظام الوطني لإدارة الانشغالات</p>
              </div>
            </div>
            <div className="flex space-x-4 space-x-reverse">
              <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                تسجيل الدخول
              </Link>
              <Link to="/register" className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg">
                إنشاء حساب
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* قسم البطل */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            منصة رقمية متكاملة لإدارة الانشغالات
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            حل مبتكر يربط المواطن بالمؤسسات الحكومية بشكل مباشر وفعال
          </p>
          <Link to="/submit-complaint" className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold">
            ارفع انشغالك الآن
          </Link>
        </div>
      </section>

      {/* الميزات */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <AlertTriangle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">رفع انشغال في دقائق</h3>
              <p className="text-gray-600">سهولة رفع الانشغال مع تحديد الموقع وإرفاق المستندات</p>
            </div>
            <div className="text-center p-6">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">متابعة فورية</h3>
              <p className="text-gray-600">تتبع حالة الانشغال خطوة بخطوة مع إشعارات مستمرة</p>
            </div>
            <div className="text-center p-6">
              <BarChart3 className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">تقارير وإحصائيات</h3>
              <p className="text-gray-600">لوحة تحكم متكاملة مع تقارير أداء مفصلة</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;