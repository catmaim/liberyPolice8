export interface Unit {
  id: number;
  unit_name: string;
  province: string;
  region: string;
}

export interface Document {
  id: string;
  doc_number: string;
  title: string;
  category: 'งานสืบสวน' | 'จราจร' | 'ปราบปราม' | 'อำนวยการ';
  issue_date: string;
  issuing_unit_id: number;
  file_url: string;
  tags: string[];
  status: 'รอดำเนินการ' | 'เสร็จสิ้น' | 'กำลังดำเนินการ' | 'ยกเลิก';
  priority: 'สูง' | 'ปานกลาง' | 'ต่ำ';
}

export const policeUnits: Unit[] = [
  // ภูเก็ต (ภ.8)
  { id: 1, unit_name: 'สภ.เมืองภูเก็ต', province: 'ภูเก็ต', region: 'ภ.8' },
  { id: 2, unit_name: 'สภ.กะทู้', province: 'ภูเก็ต', region: 'ภ.8' },
  { id: 3, unit_name: 'สภ.ถลาง', province: 'ภูเก็ต', region: 'ภ.8' },
  { id: 4, unit_name: 'สภ.วิชิต', province: 'ภูเก็ต', region: 'ภ.8' },
  { id: 5, unit_name: 'สภ.เกาะแก้ว', province: 'ภูเก็ต', region: 'ภ.8' },
  
  // พังงา (ภ.8)
  { id: 6, unit_name: 'สภ.เมืองพังงา', province: 'พังงา', region: 'ภ.8' },
  { id: 7, unit_name: 'สภ.ตะกั่วทุ่ง', province: 'พังงา', region: 'ภ.8' },
  { id: 8, unit_name: 'สภ.คุระบุรี', province: 'พังงา', region: 'ภ.8' },
  { id: 9, unit_name: 'สภ.ตะกั่วป่า', province: 'พังงา', region: 'ภ.8' },
  
  // กระบี่ (ภ.8)
  { id: 10, unit_name: 'สภ.เมืองกระบี่', province: 'กระบี่', region: 'ภ.8' },
  { id: 11, unit_name: 'สภ.เกาะลันตา', province: 'กระบี่', region: 'ภ.8' },
  { id: 12, unit_name: 'สภ.คลองขนาน', province: 'กระบี่', region: 'ภ.8' },
  { id: 13, unit_name: 'สภ.เหนือคลอง', province: 'กระบี่', region: 'ภ.8' },
  { id: 14, unit_name: 'สภ.ลำทับ', province: 'กระบี่', region: 'ภ.8' },
  
  // ระนอง (ภ.8)
  { id: 15, unit_name: 'สภ.เมืองระนอง', province: 'ระนอง', region: 'ภ.8' },
  { id: 16, unit_name: 'สภ.กระบุรี', province: 'ระนอง', region: 'ภ.8' },
  { id: 17, unit_name: 'สภ.สุขสำราญ', province: 'ระนอง', region: 'ภ.8' },
  { id: 18, unit_name: 'สภ.บ้านตาขุน', province: 'ระนอง', region: 'ภ.8' },
  { id: 19, unit_name: 'สภ.กะเปอร์', province: 'ระนอง', region: 'ภ.8' },
  
  // ชุมพร (ภ.8)
  { id: 20, unit_name: 'สภ.เมืองชุมพร', province: 'ชุมพร', region: 'ภ.8' },
  { id: 21, unit_name: 'สภ.ท่าแซะ', province: 'ชุมพร', region: 'ภ.8' },
  { id: 22, unit_name: 'สภ.ปะทิว', province: 'ชุมพร', region: 'ภ.8' },
  { id: 23, unit_name: 'สภ.หลังสวน', province: 'ชุมพร', region: 'ภ.8' },
  { id: 24, unit_name: 'สภ.พะโต๊ะ', province: 'ชุมพร', region: 'ภ.8' },
  
  // สุราษฎร์ธานี (ภ.8)
  { id: 25, unit_name: 'สภ.เมืองสุราษฎร์ธานี', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 26, unit_name: 'สภ.กาญจนดิษฐ์', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 27, unit_name: 'สภ.ไชยา', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 28, unit_name: 'สภ.ท่าชนะ', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 29, unit_name: 'สภ.พุนพิน', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 30, unit_name: 'สภ.เกาะสมุย', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 31, unit_name: 'สภ.เกาะพะงัน', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 32, unit_name: 'สภ.ดอนสัก', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 33, unit_name: 'สภ.บ้านนาสาร', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 34, unit_name: 'สภ.คีรีรัฐนิคม', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
  { id: 35, unit_name: 'สภ.วิภาดี', province: 'สุราษฎร์ธานี', region: 'ภ.8' },
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    doc_number: '001/2569',
    title: 'คำสั่งแต่งตั้งคณะสืบสวนคดีอาญา',
    category: 'งานสืบสวน',
    issue_date: '2024-01-15',
    issuing_unit_id: 1,
    file_url: '/documents/001-2569.pdf',
    tags: ['คดีอาญา', 'แต่งตั้ง', 'สืบสวน'],
    status: 'รอดำเนินการ',
    priority: 'สูง'
  },
  {
    id: '2',
    doc_number: '002/2569',
    title: 'แผนปฏิบัติการจราจรช่วงเทศกาลปีใหม่',
    category: 'จราจร',
    issue_date: '2024-01-14',
    issuing_unit_id: 25,
    file_url: '/documents/002-2569.pdf',
    tags: ['จราจร', 'ปีใหม่', 'แผนปฏิบัติการ'],
    status: 'เสร็จสิ้น',
    priority: 'ปานกลาง'
  },
  {
    id: '3',
    doc_number: '003/2569',
    title: 'คำสั่งจับกุมผู้ต้องหาคดียาเสพติด',
    category: 'ปราบปราม',
    issue_date: '2024-01-13',
    issuing_unit_id: 6,
    file_url: '/documents/003-2569.pdf',
    tags: ['ยาเสพติด', 'จับกุม', 'ปราบปราม'],
    status: 'กำลังดำเนินการ',
    priority: 'สูง'
  },
  {
    id: '4',
    doc_number: '004/2569',
    title: 'ประกาศเปลี่ยนแปลงโต๊ะปฏิบัติราชการ',
    category: 'อำนวยการ',
    issue_date: '2024-01-12',
    issuing_unit_id: 4,
    file_url: '/documents/004-2569.pdf',
    tags: ['โต๊ะปฏิบัติราชการ', 'อำนวยการ', 'ประกาศ'],
    status: 'เสร็จสิ้น',
    priority: 'ต่ำ'
  },
  {
    id: '5',
    doc_number: '005/2569',
    title: 'รายงานผลการปราบปรามอาชญากรรมรายเดือน',
    category: 'ปราบปราม',
    issue_date: '2024-01-11',
    issuing_unit_id: 1,
    file_url: '/documents/005-2569.pdf',
    tags: ['รายงาน', 'อาชญากรรม', 'ปราบปราม'],
    status: 'รอดำเนินการ',
    priority: 'ปานกลาง'
  },
  {
    id: '6',
    doc_number: '006/2569',
    title: 'คำสั่งสนับสนุนการดำเนินงานตำรวจตรวจคนเข้าเมือง',
    category: 'งานสืบสวน',
    issue_date: '2024-01-10',
    issuing_unit_id: 30,
    file_url: '/documents/006-2569.pdf',
    tags: ['ตม.', 'สนับสนุน', 'สืบสวน'],
    status: 'เสร็จสิ้น',
    priority: 'ปานกลาง'
  },
  {
    id: '7',
    doc_number: '007/2569',
    title: 'แผนอบรมหลักสูตรการสืบสวนขั้นสูง',
    category: 'อำนวยการ',
    issue_date: '2024-01-09',
    issuing_unit_id: 20,
    file_url: '/documents/007-2569.pdf',
    tags: ['อบรม', 'สืบสวน', 'หลักสูตร'],
    status: 'กำลังดำเนินการ',
    priority: 'ต่ำ'
  },
  {
    id: '8',
    doc_number: '008/2569',
    title: 'คำสั่งเร่งรัดคดีฆ่าตัดตอน',
    category: 'งานสืบสวน',
    issue_date: '2024-01-08',
    issuing_unit_id: 2,
    file_url: '/documents/008-2569.pdf',
    tags: ['ฆ่าตัดตอน', 'เร่งรัด', 'สืบสวน'],
    status: 'กำลังดำเนินการ',
    priority: 'สูง'
  }
];

export const getDocumentsByCategory = () => {
  const categories = ['งานสืบสวน', 'จราจร', 'ปราบปราม', 'อำนวยการ'] as const;
  return categories.map(category => ({
    category,
    count: mockDocuments.filter(doc => doc.category === category).length
  }));
};

export const getDocumentsByStatus = () => {
  const statuses = ['รอดำเนินการ', 'เสร็จสิ้น', 'กำลังดำเนินการ', 'ยกเลิก'] as const;
  return statuses.map(status => ({
    status,
    count: mockDocuments.filter(doc => doc.status === status).length
  }));
};

export const getDocumentsByProvince = () => {
  const provinces = [...new Set(policeUnits.map(unit => unit.province))];
  return provinces.map(province => {
    const unitIds = policeUnits.filter(unit => unit.province === province).map(unit => unit.id);
    const count = mockDocuments.filter(doc => unitIds.includes(doc.issuing_unit_id)).length;
    return { province, count };
  });
};

export const getUnitById = (id: number) => {
  return policeUnits.find(unit => unit.id === id);
};

export const getDocumentsByUnit = (unitId: number) => {
  return mockDocuments.filter(doc => doc.issuing_unit_id === unitId);
};
