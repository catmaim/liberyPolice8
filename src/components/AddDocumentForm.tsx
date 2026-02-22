"use client"

import React, { useState, useMemo } from 'react';
import { REGION_8_UNITS, PROVINCES, CATEGORIES } from '@/constants/region8-units';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Upload, FileText, CheckCircle2, X } from 'lucide-react';

export default function AddDocumentForm({ onClose }: { onClose: () => void }) {
  const [selectedProvince, setSelectedProvince] = useState<string>("");
  const [selectedUnit, setSelectedUnit] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // กรองรายชื่อ สภ. ตามจังหวัดที่เลือก (ดึงข้อมูลจาก 121 แห่งใน ภ.8)
  const filteredUnits = useMemo(() => {
    return REGION_8_UNITS.filter(unit => unit.province === selectedProvince);
  }, [selectedProvince]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: เชื่อมต่อกับ Server Action และ Supabase
      console.log("กำลังบันทึกข้อมูล...", {
        orderNo: (e.target as any).orderNo.value,
        title: (e.target as any).title.value,
        category: selectedCategory,
        unit: selectedUnit,
        file: file
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // ปิด Modal หลังบันทึกเสร็จ
      onClose();
      
      // Reset form
      setSelectedProvince("");
      setSelectedUnit("");
      setSelectedCategory("");
      setFile(null);
      
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <Card className="border-0 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between border-b">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <FileText className="text-blue-900" />
              บันทึกคำสั่ง/หนังสือเวียนใหม่ (ภ.8)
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
                  <label className="text-sm font-medium text-slate-700">เลขที่คำสั่ง</label>
                  <Input 
                    name="orderNo"
                    placeholder="เช่น 83001/69/001" 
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
                {/* เลือกจังหวัด */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">จังหวัด</label>
                  <Select onValueChange={setSelectedProvince}>
                    <SelectTrigger className="border-slate-300 focus:border-blue-800 focus:ring-blue-800">
                      <SelectValue placeholder="เลือกจังหวัด" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROVINCES.map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* เลือกหน่วยงาน (สภ.) ที่กรองแล้ว */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">หน่วยงาน (สภ.)</label>
                  <Select 
                    onValueChange={setSelectedUnit}
                    disabled={!selectedProvince}
                  >
                    <SelectTrigger className="border-slate-300 focus:border-blue-800 focus:ring-blue-800">
                      <SelectValue 
                        placeholder={selectedProvince ? "เลือก สภ." : "โปรดเลือกจังหวัดก่อน"} 
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredUnits.map(unit => (
                        <SelectItem key={unit.id} value={unit.name}>
                          {unit.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* เลือกประเภทงาน */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">ประเภทงาน</label>
                  <Select onValueChange={setSelectedCategory}>
                    <SelectTrigger className="border-slate-300 focus:border-blue-800 focus:ring-blue-800">
                      <SelectValue placeholder="เลือกประเภทงาน" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(category => (
                        <SelectItem key={category} value={category}>
                          {category}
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
                      {file ? `เลือกไฟล์แล้ว: ${file.name}` : "คลิกเพื่ออัปโหลดไฟล์ PDF คำสั่ง"}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      รองรับเฉพาะไฟล์ PDF ขนาดไม่เกิน 10MB
                    </p>
                  </label>
                </div>
              </div>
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
                disabled={isSubmitting || !file}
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
