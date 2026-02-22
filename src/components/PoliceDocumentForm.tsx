"use client"

import React, { useState, useMemo } from 'react';
import { INVESTIGATION_DIVISIONS, POLICE_CENTERS, getCentersByDivision, DOCUMENT_TYPES } from '@/constants/police-divisions';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Upload, FileText, CheckCircle2, X, Building, Shield } from 'lucide-react';

export default function PoliceDocumentForm({ onClose }: { onClose: () => void }) {
  const [selectedDivision, setSelectedDivision] = useState<string>("");
  const [selectedCenter, setSelectedCenter] = useState<string>("");
  const [selectedDocType, setSelectedDocType] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // กรองรายชื่อศูนย์ตามฝ่ายที่เลือก
  const filteredCenters = useMemo(() => {
    if (!selectedDivision) return [];
    return getCentersByDivision(selectedDivision);
  }, [selectedDivision]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('order_no', (e.target as any).orderNo.value);
      formData.append('title', (e.target as any).title.value);
      formData.append('division', selectedDivision);
      formData.append('center', selectedCenter);
      formData.append('doc_type', selectedDocType);
      formData.append('file', file!);

      // เรียก Server Action
      const response = await fetch('/api/documents', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        alert('บันทึกข้อมูลสำเร็จ!');
        onClose();
        
        // Reset form
        setSelectedDivision("");
        setSelectedCenter("");
        setSelectedDocType("");
        setFile(null);
        
        // Redirect ไปหน้า Dashboard
        window.location.href = '/dashboard';
      } else {
        alert(`เกิดข้อผิดพลาด: ${result.error}`);
      }
      
    } catch (error) {
      console.error("Error submitting form:", error);
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedDivisionInfo = useMemo(() => {
    return INVESTIGATION_DIVISIONS.find(d => d.id === selectedDivision);
  }, [selectedDivision]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[95vh] overflow-y-auto">
        <Card className="border-0 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Shield className="text-blue-900" />
              บันทึกคำสั่ง กก.สส.ภ.8
            </CardTitle>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    เลขที่คำสั่ง
                  </label>
                  <Input 
                    name="orderNo"
                    placeholder="เช่น กก.สส.ภ.8/001/2567" 
                    required 
                    className="border-slate-300 focus:border-blue-800 focus:ring-blue-800"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">วันที่ในเอกสาร</label>
                  <Input 
                    type="date" 
                    name="documentDate"
                    required 
                    className="border-slate-300 focus:border-blue-800 focus:ring-blue-800"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">ชื่อเรื่อง/หัวข้อหนังสือ</label>
                <Input 
                  name="title"
                  placeholder="ระบุชื่อเรื่องคำสั่ง..." 
                  required 
                  className="border-slate-300 focus:border-blue-800 focus:ring-blue-800"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* เลือกฝ่าย */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Building className="w-4 h-4" />
                    ฝ่าย
                  </label>
                  <Select onValueChange={setSelectedDivision}>
                    <SelectTrigger className="border-slate-300 focus:border-blue-800 focus:ring-blue-800">
                      <SelectValue placeholder="เลือกฝ่าย" />
                    </SelectTrigger>
                    <SelectContent>
                      {INVESTIGATION_DIVISIONS.map(division => (
                        <SelectItem key={division.id} value={division.id}>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${
                              division.type === 'admin' ? 'bg-purple-500' :
                              division.type === 'swat' ? 'bg-red-500' :
                              division.type === 'analysis' ? 'bg-blue-500' :
                              'bg-green-500'
                            }`}></div>
                            {division.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* เลือกศูนย์ (ถ้ามี) */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">ศูนย์</label>
                  <Select 
                    onValueChange={setSelectedCenter}
                    disabled={!selectedDivision || filteredCenters.length === 0}
                  >
                    <SelectTrigger className="border-slate-300 focus:border-blue-800 focus:ring-blue-800">
                      <SelectValue 
                        placeholder={
                          selectedDivision ? 
                            (filteredCenters.length > 0 ? "เลือกศูนย์" : "ฝ่ายนี้ไม่มีศูนย์") 
                            : "โปรดเลือกฝ่ายก่อน"
                        } 
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredCenters.map(center => (
                        <SelectItem key={center.id} value={center.id}>
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-600" />
                            <div>
                              <div className="font-medium">{center.name}</div>
                              <div className="text-xs text-slate-500">{center.code}</div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* เลือกประเภทเอกสาร */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">ประเภทเอกสาร</label>
                  <Select onValueChange={setSelectedDocType}>
                    <SelectTrigger className="border-slate-300 focus:border-blue-800 focus:ring-blue-800">
                      <SelectValue placeholder="เลือกประเภท" />
                    </SelectTrigger>
                    <SelectContent>
                      {DOCUMENT_TYPES.map(type => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* ส่วนการอัปโหลดไฟล์ */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">ไฟล์เอกสาร (PDF)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                  <input 
                    type="file" 
                    accept=".pdf" 
                    className="hidden" 
                    id="pdf-upload" 
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                  <label htmlFor="pdf-upload" className="cursor-pointer">
                    <Upload className="mx-auto h-12 w-12 text-slate-400 mb-3" />
                    <p className="text-sm text-slate-600 font-medium">
                      {file ? `เลือกไฟล์แล้ว: ${file.name}` : "คลิกเพื่ออัปโหลดไฟล์ PDF"}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      รองรับเฉพาะไฟล์ PDF ขนาดไม่เกิน 10MB
                    </p>
                  </label>
                </div>
              </div>

              {/* แสดงข้อมูลที่เลือก */}
              {selectedDivisionInfo && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">ข้อมูลฝ่ายที่เลือก</h4>
                  <div className="text-sm text-blue-800">
                    <p><strong>ชื่อ:</strong> {selectedDivisionInfo.name}</p>
                    <p><strong>ประเภท:</strong> {
                      selectedDivisionInfo.type === 'admin' ? 'ฝ่ายบริหาร' :
                      selectedDivisionInfo.type === 'swat' ? 'หน่วยงานปราบปราม' :
                      selectedDivisionInfo.type === 'analysis' ? 'วิเคราะห์ข่าว' :
                      'กองกำกับการสืบสวน'
                    }</p>
                    {filteredCenters.length > 0 && (
                      <p><strong>ศูนย์ที่สังกัด:</strong> {filteredCenters.length} แห่ง</p>
                    )}
                  </div>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex justify-end gap-3 border-t bg-slate-50">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                disabled={isSubmitting}
                className="border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                ยกเลิก
              </Button>
              <Button 
                type="submit" 
                disabled={isSubmitting || !file || !selectedDivision || !selectedDocType}
                className="bg-blue-900 hover:bg-blue-800 text-white"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    กำลังบันทึก...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" /> 
                    บันทึกข้อมูล
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
