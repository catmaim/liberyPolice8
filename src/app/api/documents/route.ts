import { NextRequest, NextResponse } from 'next/server';
import { createDocument } from '@/app/actions/documents';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const result = await createDocument(formData);
    
    if (result.success) {
      return NextResponse.json(result, { status: 200 });
    } else {
      return NextResponse.json(
        { error: result.error }, 
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการประมวลผล' }, 
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const filters = {
      division: searchParams.get('division') || undefined,
      center: searchParams.get('center') || undefined,
      doc_type: searchParams.get('doc_type') || undefined,
      search: searchParams.get('search') || undefined,
      status: searchParams.get('status') || undefined
    };

    // เรียก Server Action แทนการใช้ Supabase ตรงๆ
    const documentsModule = await import('@/app/actions/documents');
    const documents = await documentsModule.getDocuments(filters);
    
    return NextResponse.json({ 
      success: true, 
      data: documents,
      filters 
    });
  } catch (error) {
    console.error('GET API Error:', error);
    return NextResponse.json(
      { error: 'ไม่สามารถดึงข้อมูลได้' }, 
      { status: 500 }
    );
  }
}
