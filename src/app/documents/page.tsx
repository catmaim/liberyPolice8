'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, FileText, Calendar, MapPin, Building, ArrowUpDown, Tag } from 'lucide-react';
import { mockDocuments, policeUnits, getUnitById } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedUnit, setSelectedUnit] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'issue_date' | 'doc_number' | 'title'>('issue_date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const categories = ['all', 'งานสืบสวน', 'จราจร', 'ปราบปราม', 'อำนวยการ'];
  const statuses = ['all', 'รอดำเนินการ', 'เสร็จสิ้น', 'กำลังดำเนินการ', 'ยกเลิก'];
  const provinces = ['all', ...[...new Set(policeUnits.map(unit => unit.province))]];

  const filteredUnits = selectedProvince === 'all' 
    ? policeUnits 
    : policeUnits.filter(unit => unit.province === selectedProvince);

  const filteredAndSortedDocuments = useMemo(() => {
    let filtered = mockDocuments.filter(doc => {
      const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doc.doc_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || doc.status === selectedStatus;
      const matchesProvince = selectedProvince === 'all' || 
        getUnitById(doc.issuing_unit_id)?.province === selectedProvince;
      const matchesUnit = selectedUnit === 'all' || doc.issuing_unit_id.toString() === selectedUnit;
      
      return matchesSearch && matchesCategory && matchesStatus && matchesProvince && matchesUnit;
    });

    // Sort documents
    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'issue_date') {
        comparison = new Date(a.issue_date).getTime() - new Date(b.issue_date).getTime();
      } else if (sortBy === 'doc_number') {
        comparison = a.doc_number.localeCompare(b.doc_number);
      } else {
        comparison = a.title.localeCompare(b.title);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [searchTerm, selectedCategory, selectedStatus, selectedProvince, selectedUnit, sortBy, sortOrder]);

  const handleSort = (field: 'issue_date' | 'doc_number' | 'title') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'เสร็จสิ้น': return 'default';
      case 'รอดำเนินการ': return 'secondary';
      case 'กำลังดำเนินการ': return 'outline';
      case 'ยกเลิก': return 'destructive';
      default: return 'secondary';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'งานสืบสวน': 'bg-blue-500 text-white',
      'จราจร': 'bg-green-500 text-white',
      'ปราบปราม': 'bg-red-500 text-white',
      'อำนวยการ': 'bg-purple-500 text-white'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500 text-white';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'สูง': return 'text-red-600 bg-red-50';
      case 'ปานกลาง': return 'text-yellow-600 bg-yellow-50';
      case 'ต่ำ': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">รายการคำสั่งและหนังสือเวียน</h1>
          <p className="text-gray-600">จัดการและติดตามคำสั่งทั้งหมดในระบบตำรวจภูธรภาค 8</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="ค้นหาเลขที่คำสั่ง, ชื่อเรื่อง, คำค้น..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">ทุกประเภท</option>
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Province Filter */}
            <div>
              <select
                value={selectedProvince}
                onChange={(e) => {
                  setSelectedProvince(e.target.value);
                  setSelectedUnit('all');
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">ทุกจังหวัด</option>
                {provinces.slice(1).map(province => (
                  <option key={province} value={province}>{province}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">ทุกสถานะ</option>
                {statuses.slice(1).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Unit Filter (shown when province is selected) */}
          {selectedProvince !== 'all' && (
            <div className="mt-4">
              <select
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">ทุกสภ.</option>
                {filteredUnits.map(unit => (
                  <option key={unit.id} value={unit.id}>{unit.unit_name}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            พบ {filteredAndSortedDocuments.length} คำสั่ง
            {selectedProvince !== 'all' && ` ใน${selectedProvince}`}
            {selectedUnit !== 'all' && ` - ${getUnitById(parseInt(selectedUnit))?.unit_name}`}
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">เรียงตาม:</span>
            <button
              onClick={() => handleSort('issue_date')}
              className={`px-3 py-1 text-sm rounded-md ${
                sortBy === 'issue_date' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              วันที่
              {sortBy === 'issue_date' && (
                <ArrowUpDown className={`inline ml-1 w-3 h-3 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
              )}
            </button>
            <button
              onClick={() => handleSort('doc_number')}
              className={`px-3 py-1 text-sm rounded-md ${
                sortBy === 'doc_number' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              เลขที่
              {sortBy === 'doc_number' && (
                <ArrowUpDown className={`inline ml-1 w-3 h-3 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
              )}
            </button>
            <button
              onClick={() => handleSort('title')}
              className={`px-3 py-1 text-sm rounded-md ${
                sortBy === 'title' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ชื่อเรื่อง
              {sortBy === 'title' && (
                <ArrowUpDown className={`inline ml-1 w-3 h-3 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
              )}
            </button>
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-900">เลขที่คำสั่ง</th>
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-900">ชื่อเรื่อง</th>
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-900">ประเภท</th>
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-900">หน่วยงาน</th>
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-900">สถานะ</th>
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-900">ความสำคัญ</th>
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-900">วันที่</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAndSortedDocuments.map((doc) => {
                  const unit = getUnitById(doc.issuing_unit_id);
                  return (
                    <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            <FileText className="w-5 h-5 text-blue-500" />
                          </div>
                          <div>
                            <p className="text-sm font-mono font-medium text-blue-600">{doc.doc_number}</p>
                            <p className="text-xs text-gray-500 mt-1">ID: {doc.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-sm font-medium text-gray-900 mb-2">{doc.title}</p>
                          <div className="flex flex-wrap gap-1">
                            {doc.tags.map((tag, idx) => (
                              <span key={idx} className="inline-flex items-center text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                <Tag className="w-3 h-3 mr-1" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={getCategoryColor(doc.category)}>
                          {doc.category}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm">
                          <div className="flex items-center text-gray-900 mb-1">
                            <Building className="w-4 h-4 mr-1 text-gray-400" />
                            {unit?.unit_name}
                          </div>
                          <div className="flex items-center text-gray-500">
                            <MapPin className="w-3 h-3 mr-1" />
                            {unit?.province}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge variant={getStatusVariant(doc.status)}>
                          {doc.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(doc.priority)}`}>
                          {doc.priority}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                          {doc.issue_date}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredAndSortedDocuments.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">ไม่พบคำสั่งที่ตรงกับเงื่อนไข</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
