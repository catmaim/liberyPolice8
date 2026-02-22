'use client';

import { useState, useMemo } from 'react';
import { Search, FileText, Filter, Building, MapPin, Calendar, Shield, AlertCircle, CheckCircle, Clock, TrendingUp, Plus, Share2 } from 'lucide-react';
import { mockDocuments, getDocumentsByCategory, getDocumentsByStatus, getDocumentsByProvince } from '@/lib/mock-documents';
import { POLICE_UNITS, PROVINCES, WORK_CATEGORIES, DOCUMENT_STATUS } from '@/constants/units';
import AddDocumentForm from '@/components/AddDocumentForm';
import { Button } from '@/components/ui/button';

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const documentsByCategory = getDocumentsByCategory();
  const documentsByStatus = getDocumentsByStatus();
  const documentsByProvince = getDocumentsByProvince();

  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter(doc => {
      const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doc.docNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesProvince = selectedProvince === 'all' || 
        POLICE_UNITS.find(unit => unit.code === doc.issuingUnit)?.province === selectedProvince;
      const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
      
      return matchesSearch && matchesProvince && matchesCategory;
    });
  }, [searchTerm, selectedProvince, selectedCategory]);

  const totalDocuments = mockDocuments.length;
  const pendingDocuments = mockDocuments.filter(doc => doc.status === 'pending').length;
  const inProgressDocuments = mockDocuments.filter(doc => doc.status === 'in_progress').length;
  const completedDocuments = mockDocuments.filter(doc => doc.status === 'completed').length;

  const getStatusClass = (status: string) => {
    return `status-${status}`;
  };

  const getCategoryClass = (category: string) => {
    return `category-${category}`;
  };

  const getPriorityClass = (priority: string) => {
    return `priority-${priority}`;
  };

  const copyFilterLink = () => {
    const params = new URLSearchParams();
    if (selectedProvince !== 'all') params.set('province', selectedProvince);
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    if (searchTerm) params.set('search', searchTerm);
    
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard.writeText(url);
    
    // TODO: Show toast notification
    alert('คัดลอกลิงก์สำหรับแชร์ข้อมูลแล้ว!');
  };

  return (
    <div className="min-h-screen bg-slate-50 royal-blue-theme">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-blue-800" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900">ระบบคลังคำสั่ง ภ.8 Digital</h1>
                <p className="text-sm text-slate-600">ตำรวจภูธรภาค 8 - ครอบคลุม 6 จังหวัด</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <Calendar className="w-4 h-4" />
              <span>{new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                onClick={() => setShowAddForm(true)}
                className="bg-blue-900 hover:bg-blue-800 text-white"
              >
                <Plus className="mr-2 h-4 w-4" />
                เพิ่มคำสั่ง
              </Button>
              <Button 
                variant="outline" 
                onClick={copyFilterLink}
                className="border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                <Share2 className="mr-2 h-4 w-4" />
                แชร์ลิงก์
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ค้นหาเลขที่คำสั่ง ชื่อเรื่อง หรือคำค้น..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="gov-card">
            <div className="gov-card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">คำสั่งทั้งหมด</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{totalDocuments}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-800" />
                </div>
              </div>
            </div>
          </div>

          <div className="gov-card">
            <div className="gov-card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">รอดำเนินการ</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{pendingDocuments}</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-yellow-800" />
                </div>
              </div>
            </div>
          </div>

          <div className="gov-card">
            <div className="gov-card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">กำลังดำเนินการ</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{inProgressDocuments}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-blue-800" />
                </div>
              </div>
            </div>
          </div>

          <div className="gov-card">
            <div className="gov-card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">เสร็จสิ้น</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{completedDocuments}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-800" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filter Sidebar */}
          <div className="lg:col-span-1">
            <div className="gov-card">
              <div className="gov-card-header">
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-slate-600" />
                  <h3 className="font-semibold text-slate-900">ตัวกรอง</h3>
                </div>
              </div>
              <div className="gov-card-content space-y-4">
                {/* Province Filter */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">จังหวัด</label>
                  <select
                    value={selectedProvince}
                    onChange={(e) => setSelectedProvince(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  >
                    <option value="all">ทุกจังหวัด</option>
                    {PROVINCES.map(province => (
                      <option key={province.code} value={province.name}>{province.name}</option>
                    ))}
                  </select>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ประเภทงาน</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  >
                    <option value="all">ทุกประเภท</option>
                    {WORK_CATEGORIES.map(category => (
                      <option key={category.value} value={category.value}>{category.label}</option>
                    ))}
                  </select>
                </div>

                {/* Quick Stats */}
                <div className="pt-4 border-t border-slate-200">
                  <h4 className="text-sm font-medium text-slate-700 mb-3">สถิติด่วน</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">พบคำสั่ง</span>
                      <span className="font-medium text-slate-900">{filteredDocuments.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">จังหวัดทั้งหมด</span>
                      <span className="font-medium text-slate-900">{PROVINCES.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">สภ.ทั้งหมด</span>
                      <span className="font-medium text-slate-900">{POLICE_UNITS.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category Chart */}
              <div className="gov-card">
                <div className="gov-card-header">
                  <h3 className="font-semibold text-slate-900">คำสั่งแยกตามประเภท</h3>
                </div>
                <div className="gov-card-content">
                  <div className="space-y-3">
                    {documentsByCategory.map((category) => (
                      <div key={category.value} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                          <span className="text-sm font-medium text-slate-700">{category.label}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-slate-200 rounded-full h-2">
                            <div 
                              className={`${category.color} h-2 rounded-full`} 
                              style={{ width: `${(category.count / totalDocuments) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-slate-900 w-6">{category.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status Chart */}
              <div className="gov-card">
                <div className="gov-card-header">
                  <h3 className="font-semibold text-slate-900">คำสั่งแยกตามสถานะ</h3>
                </div>
                <div className="gov-card-content">
                  <div className="space-y-3">
                    {documentsByStatus.map((status) => (
                      <div key={status.value} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${status.color}`}></div>
                          <span className={`status-badge ${getStatusClass(status.value)}`}>{status.label}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-slate-200 rounded-full h-2">
                            <div 
                              className={`${status.color} h-2 rounded-full`} 
                              style={{ width: `${(status.count / totalDocuments) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-slate-900 w-6">{status.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Documents Table */}
            <div className="gov-card">
              <div className="gov-card-header">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900">รายการคำสั่งล่าสุด</h3>
                  <span className="text-sm text-slate-600">พบ {filteredDocuments.length} รายการ</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">เลขที่คำสั่ง</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">ชื่อเรื่อง</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">ประเภท</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">หน่วยงาน</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">สถานะ</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">วันที่</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredDocuments.slice(0, 10).map((doc) => {
                      const unit = POLICE_UNITS.find(u => u.code === doc.issuingUnit);
                      const category = WORK_CATEGORIES.find(c => c.value === doc.category);
                      const status = DOCUMENT_STATUS.find(s => s.value === doc.status);
                      
                      return (
                        <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-4">
                            <span className="text-sm font-mono font-medium text-blue-800">{doc.docNumber}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-sm font-medium text-slate-900">{doc.title}</p>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {doc.tags.slice(0, 2).map((tag, idx) => (
                                  <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`status-badge ${getCategoryClass(doc.category)}`}>
                              {category?.label}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm">
                              <div className="flex items-center text-slate-900 mb-1">
                                <Building className="w-4 h-4 mr-1 text-slate-400" />
                                {unit?.name}
                              </div>
                              <div className="flex items-center text-slate-500">
                                <MapPin className="w-3 h-3 mr-1" />
                                {unit?.province}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`status-badge ${getStatusClass(doc.status)}`}>
                              {status?.label}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-slate-600">{doc.issueDate}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredDocuments.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">ไม่พบคำสั่งที่ตรงกับเงื่อนไข</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Add Document Modal */}
      {showAddForm && (
        <AddDocumentForm onClose={() => setShowAddForm(false)} />
      )}
    </div>
  );
}
