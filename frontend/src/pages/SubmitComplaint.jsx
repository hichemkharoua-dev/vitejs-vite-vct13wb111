import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Upload, MapPin } from 'lucide-react';

const LocationPicker = ({ onLocationSelect }) => {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng);
    },
  });
  return null;
};

const SubmitComplaint = () => {
  const [formData, setFormData] = useState({
    type: '',
    title: '',
    description: '',
    priority: 'medium',
    location: null,
    files: []
  });

  const handleLocationSelect = (latlng) => {
    setFormData(prev => ({ ...prev, location: latlng }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // سيتم إضافة منطق الإرسال لاحقاً
    console.log('Form Data:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg">
          <div className="bg-green-600 text-white p-6 rounded-t-2xl">
            <h2 className="text-2xl font-bold">رفع انشغال جديد</h2>
            <p className="mt-2">املأ النموذج أدناه لرفع انشغالك</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* نوع الانشغال */}
            <div>
              <label className="block text-gray-700 mb-2">نوع الانشغال</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                required
              >
                <option value="">اختر نوع الانشغال</option>
                <option value="municipality">انشغال بلدي</option>
                <option value="health">انشغال صحي</option>
                <option value="education">انشغال تعليمي</option>
                <option value="environment">انشغال بيئي</option>
                <option value="infrastructure">انشغال بنية تحتية</option>
              </select>
            </div>

            {/* عنوان الانشغال */}
            <div>
              <label className="block text-gray-700 mb-2">عنوان الانشغال</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="اكتب عنواناً واضحاً للانشغال"
                required
              />
            </div>

            {/* وصف الانشغال */}
            <div>
              <label className="block text-gray-700 mb-2">وصف مفصل</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="صف الانشغال بتفصيل أكثر..."
                required
              />
            </div>

            {/* تحديد الموقع */}
            <div>
              <label className="block text-gray-700 mb-2">تحديد الموقع</label>
              <div className="h-64 rounded-lg overflow-hidden border border-gray-300">
                <MapContainer 
                  center={[36.7525, 3.0420]} 
                  zoom={13} 
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <LocationPicker onLocationSelect={handleLocationSelect} />
                  {formData.location && (
                    <Marker position={formData.location} />
                  )}
                </MapContainer>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                انقر على الخريطة لتحديد موقع الانشغال
              </p>
            </div>

            {/* رفع الملفات */}
            <div>
              <label className="block text-gray-700 mb-2">المرفقات (اختياري)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">اسحب وأفلت الملفات هنا أو</p>
                <button 
                  type="button"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg"
                >
                  اختر ملفات
                </button>
              </div>
            </div>

            {/* زر الإرسال */}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-200"
            >
              رفع الانشغال
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitComplaint;