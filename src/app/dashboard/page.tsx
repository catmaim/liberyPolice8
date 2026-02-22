"use client";

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, FileText, Filter, Building, MapPin, Calendar, Shield, AlertCircle, CheckCircle, Clock, TrendingUp, Plus, Share2, Eye, Download } from 'lucide-react';
import { INVESTIGATION_DIVISIONS, POLICE_CENTERS, DOCUMENT_TYPES } from '@/constants/police-divisions';
import { getDocuments } from '@/app/actions/documents';
import PoliceDocumentForm from '@/components/PoliceDocumentForm';
import { Button } from '@/components/ui/button';

interface Document {
  id: string;
  order_no: string;
  title: string;
  doc_type: string;
  division_id: string;
  division_name: string;
  center_id: string | null;
  center_name: string | null;
  file_path: string | null;
  file_name: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('all');
  const [selectedCenter, setSelectedCenter] = useState('all');
  const [selectedDocType, setSelectedDocType] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  
  const searchParams = useSearchParams();
  const router = useRouter();

  // ดึงข้อมูลจาก API
  useEffect(() => {
    const loadDocuments = async () => {
      setLoading(true);
      try {
        const filters: any = {};
        
        if (selectedDivision !== 'all') filters.division = selectedDivision;
        if (selectedCenter !== 'all') filters.center = selectedCenter;
        if (selectedDocType !== 'all') filters.doc_type = selectedDocType;
        if (searchTerm) filters.search = searchTerm;

        const response = await fetch('/api/documents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(filters)
        });
        
        const result = await response.json();
        setDocuments(result.data || []);
      } catch (error) {
        console.error('Error loading documents:', error);
        setDocuments([]);
      } finally {
        setLoading(false);
      }
    };

    loadDocuments();
  }, [searchTerm, selectedDivision, selectedCenter, selectedDocType]);

  // อัปเดต URL parameters
  useEffect(() => {
    const division = searchParams.get('division');
    const center = searchParams.get('center');
    const docType = searchParams.get('doc_type');
    const search = searchParams.get('search');

    if (division) setSelectedDivision(division);
    if (center) setSelectedCenter(center);
    if (docType) setSelectedDocType(docType);
    if (search) setSearchTerm(search);
  }, [searchParams]);

  const stats = useMemo(() => {
    const total = documents.length;
    const pending = documents.filter((d: Document) => d.status === 'pending').length;
    const inProgress = documents.filter((d: Document) => d.status === 'in_progress').length;
    const completed = documents.filter((d: Document) => d.status === 'completed').length;

    const byDivision = documents.reduce((acc: any, doc: Document) => {
      acc[doc.division_name] = (acc[doc.division_name] || 0) + 1;
      return acc;
    }, {});

    const byCenter = documents.reduce((acc: any, doc: Document) => {
      if (doc.center_name) {
        acc[doc.center_name] = (acc[doc.center_name] || 0) + 1;
      }
      return acc;
    }, {});

    const byType = documents.reduce((acc: any, doc: Document) => {
      acc[doc.doc_type] = (acc[doc.doc_type] || 0) + 1;
      return acc;
    }, {});

    return { total, pending, inProgress, completed, byDivision, byCenter, byType };
  }, [documents]);

  const copyFilterLink = () => {
    const params = new URLSearchParams();
    if (selectedDivision !== 'all') params.set('division', selectedDivision);
    if (selectedCenter !== 'all') params.set('center', selectedCenter);
    if (selectedDocType !== 'all') params.set('doc_type', selectedDocType);
    if (searchTerm) params.set('search', searchTerm);
    
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard.writeText(url);
    alert('คัดลอกลิงก์สำหรับแชร์ข้อมูลแล้ว!');
  };

  const getStatusClass = (status: string) => {
    return `status-${status}`;
  };

  const getDivisionColor = (type: string) => {
    switch (type) {
      case 'admin': return 'bg-purple-500';
      case 'swat': return 'bg-red-500';
      case 'analysis': return 'bg-blue-500';
      default: return 'bg-green-500';
    }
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
                <h1 className="text-2xl font-bold text-slate-900">ระบบคลังคำสั่ง กก.สส.ภ.8</h1>
                <p className="text-sm text-slate-600">ฝ่ายสืบสวน - ศูนย์ปฏิบัติการ</p>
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
              placeholder="ค้นหาเลขที่คำสั่ง ชื่อเรื่อง หรือฝ่าย..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="gov-card">
            <div className="gov-card-content">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">คำสั่งทั้งหมด</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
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
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stats.pending}</p>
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
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stats.inProgress}</p>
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
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stats.completed}</p>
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
                {/* Division Filter */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ฝ่าย</label>
                  <select
                    value={selectedDivision}
                    onChange={(e) => setSelectedDivision(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  >
                    <option value="all">ทุกฝ่าย</option>
                    {INVESTIGATION_DIVISIONS.map(division => (
                      <option key={division.id} value={division.id}>
                        {division.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Center Filter */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ศูนย์</label>
                  <select
                    value={selectedCenter}
                    onChange={(e) => setSelectedCenter(e.target.value)}
                    disabled={selectedDivision === 'all'}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  >
                    <option value="all">ทุกศูนย์</option>
                    {POLICE_CENTERS.map(center => (
                      <option key={center.id} value={center.id}>
                        {center.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Document Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ประเภทเอกสาร</label>
                  <select
                    value={selectedDocType}
                    onChange={(e) => setSelectedDocType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  >
                    <option value="all">ทุกประเภท</option>
                    {DOCUMENT_TYPES.map(type => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quick Stats */}
                <div className="pt-4 border-t border-slate-200">
                  <h4 className="text-sm font-medium text-slate-700 mb-3">สถิติด่วน</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">พบคำสั่ง</span>
                      <span className="font-medium text-slate-900">{documents.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">ฝ่ายทั้งหมด</span>
                      <span className="font-medium text-slate-900">{INVESTIGATION_DIVISIONS.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">ศูนย์ทั้งหมด</span>
                      <span className="font-medium text-slate-900">{POLICE_CENTERS.length}</span>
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
              {/* Division Chart */}
              <div className="gov-card">
                <div className="gov-card-header">
                  <h3 className="font-semibold text-slate-900">คำสั่งแยกตามฝ่าย</h3>
                </div>
                <div className="gov-card-content">
                  <div className="space-y-3">
                    {Object.entries(stats.byDivision).map(([division, count]) => {
                      const divisionInfo = INVESTIGATION_DIVISIONS.find(d => d.name === division);
                      return (
                        <div key={division} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${getDivisionColor(divisionInfo?.type || '')}`}></div>
                            <span className="text-sm font-medium text-slate-700">{division}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-slate-200 rounded-full h-2">
                              <div 
                                className={`${getDivisionColor(divisionInfo?.type || '')} h-2 rounded-full`} 
                                style={{ width: `${(count / stats.total) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-semibold text-slate-900 w-6">{count}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Document Type Chart */}
              <div className="gov-card">
                <div className="gov-card-header">
                  <h3 className="font-semibold text-slate-900">คำสั่งแยกตามประเภท</h3>
                </div>
                <div className="gov-card-content">
                  <div className="space-y-3">
                    {Object.entries(stats.byType).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700">{type}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-slate-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${(count / stats.total) * 100}%` }}
                            ></div>
                            </div>
                            <span className="text-sm font-semibold text-slate-900 w-6">{count}</span>
                          </div>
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
                  <span className="text-sm text-slate-600">พบ {documents.length} รายการ</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                {loading ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-800 mx-auto mb-4"></div>
                    <p className="text-slate-500">กำลังโหลดข้อมูล...</p>
                  </div>
                ) : (
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">เลขที่คำสั่ง</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">ชื่อเรื่อง</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">ประเภท</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">ฝ่าย</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">ศูนย์</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">สถานะ</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">วันที่</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {documents.slice(0, 10).map((doc: Document) => (
                        <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-4">
                            <span className="text-sm font-mono font-medium text-blue-800">{doc.order_no}</span>
                          </td>
                          <td className="py-3 px-4">
                            <p className="text-sm font-medium text-slate-900 max-w-xs truncate">{doc.title}</p>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">{doc.doc_type}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <div className={`w-2 h-2 rounded-full ${getDivisionColor(
                                INVESTIGATION_DIVISIONS.find(d => d.id === doc.division_id)?.type || ''
                              )}`}></div>
                              <span className="text-xs text-slate-600">{doc.division_name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center text-slate-600">
                              <Building className="w-3 h-3 mr-1" />
                              <span className="text-xs">{doc.center_name || '-'}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`status-badge ${getStatusClass(doc.status)}`}>
                              {doc.status === 'pending' ? 'รอดำเนินการ' :
                               doc.status === 'in_progress' ? 'กำลังดำเนินการ' :
                               doc.status === 'completed' ? 'เสร็จสิ้น' : doc.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-slate-600">
                            {new Date(doc.created_at).toLocaleDateString('th-TH')}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              {doc.file_path && (
                                <>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => window.open(doc.file_path, '_blank')}
                                    className="h-8 w-8"
                                  >
                                    <Eye className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                      const link = document.createElement('a');
                                      link.href = doc.file_path;
                                      link.download = doc.file_name || 'document.pdf';
                                      link.click();
                                    }}
                                    className="h-8 w-8"
                                  >
                                    <Download className="w-3 h-3" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {documents.length === 0 && !loading && (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">ไม่พบคำสั่งที่ตรงกับเงื่อนไข</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Add Document Modal */}
      {showAddForm && (
        <PoliceDocumentForm onClose={() => setShowAddForm(false)} />
      )}
    </div>
  );
}
