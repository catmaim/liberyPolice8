"use server"

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { INVESTIGATION_DIVISIONS, POLICE_CENTERS, getDivisionById, getCenterById } from "@/constants/police-divisions";

// สร้าง Supabase client (ให้แน่ใจว่าต้องมี environment variables)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export async function createDocument(formData: FormData) {
  try {
    if (!supabase) {
      throw new Error("Supabase client not initialized");
    }

    const order_no = formData.get("order_no") as string;
    const title = formData.get("title") as string;
    const division = formData.get("division") as string;
    const center = formData.get("center") as string;
    const doc_type = formData.get("doc_type") as string;
    const file = formData.get("file") as File;

    // 1. ตรวจสอบข้อมูล
    if (!order_no || !title || !division || !doc_type || !file) {
      throw new Error("กรุณากรอกข้อมูลให้ครบถ้วน");
    }

    // 2. ตรวจสอบประเภทไฟล์
    if (file.type !== "application/pdf") {
      throw new Error("รองรับเฉพาะไฟล์ PDF เท่านั้น");
    }

    // 3. ตรวจสอบขนาดไฟล์ (ไม่เกิน 10MB)
    if (file.size > 10 * 1024 * 1024) {
      throw new Error("ขนาดไฟล์ต้องไม่เกิน 10MB");
    }

    // 4. สร้างชื่อไฟล์ที่ไม่ซ้ำกัน
    const timestamp = new Date().getTime();
    const fileName = `${timestamp}_${file.name}`;
    const filePath = `documents/${fileName}`;

    // 5. Upload ไฟล์ไป Supabase Storage
    const { data: fileData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      throw new Error("ไม่สามารถอัปโหลดไฟล์ได้");
    }

    // 6. ดึง public URL
    const { data: { publicUrl } } = supabase.storage
      .from('documents')
      .getPublicUrl(filePath);

    // 7. ดึงข้อมูลฝ่ายและศูนย์
    const divisionInfo = getDivisionById(division);
    const centerInfo = center ? getCenterById(center) : null;

    // 8. บันทึกข้อมูลลง Database
    const { data: documentData, error: dbError } = await supabase
      .from('police_documents')
      .insert({
        order_no,
        title,
        doc_type,
        division_id: division,
        division_name: divisionInfo?.name,
        center_id: center || null,
        center_name: centerInfo?.name || null,
        file_path: publicUrl,
        file_name: fileName,
        file_size: file.size,
        status: 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error("ไม่สามารถบันทึกข้อมูลได้");
    }

    // 9. Revalidate หน้า Dashboard
    revalidatePath("/dashboard");
    revalidatePath("/");

    console.log("บันทึกข้อมูลสำเร็จ:", {
      order_no,
      title,
      division: divisionInfo?.name,
      center: centerInfo?.name,
      file_url: publicUrl
    });

    return { 
      success: true, 
      data: documentData,
      message: "บันทึกข้อมูลสำเร็จ"
    };

  } catch (error) {
    console.error("Error in createDocument:", error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "เกิดข้อผิดพลาด"
    };
  }
}

export async function getDocuments(filters?: {
  division?: string;
  center?: string;
  doc_type?: string;
  search?: string;
  status?: string;
}) {
  try {
    if (!supabase) {
      return [];
    }

    let query = supabase
      .from('police_documents')
      .select(`
        *,
        investigation_divisions (
          id,
          name,
          type
        ),
        police_centers (
          id,
          name,
          code
        )
      `)
      .order('created_at', { ascending: false });

    // ใช้ filters
    if (filters?.division) {
      query = query.eq('division_id', filters.division);
    }

    if (filters?.center) {
      query = query.eq('center_id', filters.center);
    }

    if (filters?.doc_type) {
      query = query.eq('doc_type', filters.doc_type);
    }

    if (filters?.status) {
      query = query.eq('status', filters.status);
    }

    if (filters?.search) {
      query = query.or(`
        order_no.ilike.%${filters.search}%, 
        title.ilike.%${filters.search}%,
        division_name.ilike.%${filters.search}%,
        center_name.ilike.%${filters.search}%
      `);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching documents:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getDocuments:', error);
    return [];
  }
}

export async function updateDocumentStatus(id: string, status: string) {
  try {
    if (!supabase) {
      throw new Error("Supabase client not initialized");
    }

    const { error } = await supabase
      .from('police_documents')
      .update({ 
        status, 
        updated_at: new Date().toISOString() 
      })
      .eq('id', id);

    if (error) {
      throw new Error("ไม่สามารถอัปเดตสถานะได้");
    }

    revalidatePath("/dashboard");
    revalidatePath("/");
    
    return { success: true };
  } catch (error) {
    console.error('Error in updateDocumentStatus:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "เกิดข้อผิดพลาด"
    };
  }
}

export async function getDocumentStats() {
  try {
    if (!supabase) {
      return {
        total: 0,
        byDivision: {},
        byCenter: {},
        byType: {},
        byStatus: {}
      };
    }

    const { data: documents } = await supabase
      .from('police_documents')
      .select(`
        status,
        doc_type,
        division_id,
        center_id,
        investigation_divisions (
          id,
          name,
          type
        ),
        police_centers (
          id,
          name,
          code
        )
      `);

    if (!documents) {
      return {
        total: 0,
        byDivision: {},
        byCenter: {},
        byType: {},
        byStatus: {}
      };
    }

    const stats = {
      total: documents.length,
      byDivision: {} as Record<string, number>,
      byCenter: {} as Record<string, number>,
      byType: {} as Record<string, number>,
      byStatus: {} as Record<string, number>
    };

    documents.forEach(doc => {
      // นับตามฝ่าย
      if (doc.investigation_divisions && Array.isArray(doc.investigation_divisions)) {
        const division = doc.investigation_divisions[0];
        if (division && division.name) {
          const divisionName = division.name;
          stats.byDivision[divisionName] = (stats.byDivision[divisionName] || 0) + 1;
        }
      }

      // นับตามศูนย์
      if (doc.police_centers && Array.isArray(doc.police_centers)) {
        const center = doc.police_centers[0];
        if (center && center.name) {
          const centerName = center.name;
          stats.byCenter[centerName] = (stats.byCenter[centerName] || 0) + 1;
        }
      }

      // นับตามประเภทเอกสาร
      stats.byType[doc.doc_type] = (stats.byType[doc.doc_type] || 0) + 1;

      // นับตามสถานะ
      stats.byStatus[doc.status] = (stats.byStatus[doc.status] || 0) + 1;
    });

    return stats;
  } catch (error) {
    console.error('Error in getDocumentStats:', error);
    return {
      total: 0,
      byDivision: {},
      byCenter: {},
      byType: {},
      byStatus: {}
    };
  }
}
