export interface PoliceUnit {
  id: string;
  code: string;
  name: string;
  province: string;
  district: string;
  type: 'สภ.' | 'บก.' | 'ภ.จว.';
}

export interface Province {
  code: string;
  name: string;
  region: string;
}

export const PROVINCES: Province[] = [
  { code: '83', name: 'ภูเก็ต', region: 'ภ.8' },
  { code: '82', name: 'พังงา', region: 'ภ.8' },
  { code: '81', name: 'กระบี่', region: 'ภ.8' },
  { code: '85', name: 'ระนอง', region: 'ภ.8' },
  { code: '86', name: 'ชุมพร', region: 'ภ.8' },
  { code: '84', name: 'สุราษฎร์ธานี', region: 'ภ.8' },
];

export const POLICE_UNITS: PoliceUnit[] = [
  // ภูเก็ต (83)
  { id: '83001', code: '83001', name: 'สภ.เมืองภูเก็ต', province: 'ภูเก็ต', district: 'เมือง', type: 'สภ.' },
  { id: '83002', code: '83002', name: 'สภ.ฉลอง', province: 'ภูเก็ต', district: 'เมือง', type: 'สภ.' },
  { id: '83003', code: '83003', name: 'สภ.วิชิต', province: 'ภูเก็ต', district: 'เมือง', type: 'สภ.' },
  { id: '83004', code: '83004', name: 'สภ.ป่าตอง', province: 'ภูเก็ต', district: 'กะทู้', type: 'สภ.' },
  { id: '83005', code: '83005', name: 'สภ.กะทู้', province: 'ภูเก็ต', district: 'กะทู้', type: 'สภ.' },
  { id: '83006', code: '83006', name: 'สภ.ถลาง', province: 'ภูเก็ต', district: 'ถลาง', type: 'สภ.' },
  { id: '83007', code: '83007', name: 'สภ.เกาะแก้ว', province: 'ภูเก็ต', district: 'ถลาง', type: 'สภ.' },
  { id: '83008', code: '83008', name: 'สภ.เชิงทะเล', province: 'ภูเก็ต', district: 'ถลาง', type: 'สภ.' },
  
  // พังงา (82)
  { id: '82001', code: '82001', name: 'สภ.เมืองพังงา', province: 'พังงา', district: 'เมือง', type: 'สภ.' },
  { id: '82002', code: '82002', name: 'สภ.ตะกั่วทุ่ง', province: 'พังงา', district: 'ตะกั่วทุ่ง', type: 'สภ.' },
  { id: '82003', code: '82003', name: 'สภ.ตะกั่วป่า', province: 'พังงา', district: 'ตะกั่วป่า', type: 'สภ.' },
  { id: '82004', code: '82004', name: 'สภ.คุระบุรี', province: 'พังงา', district: 'คุระบุรี', type: 'สภ.' },
  { id: '82005', code: '82005', name: 'สภ.ทับปุด', province: 'พังงา', district: 'ตะกั่วทุ่ง', type: 'สภ.' },
  
  // กระบี่ (81)
  { id: '81001', code: '81001', name: 'สภ.เมืองกระบี่', province: 'กระบี่', district: 'เมือง', type: 'สภ.' },
  { id: '81002', code: '81002', name: 'สภ.เกาะลันตา', province: 'กระบี่', district: 'เกาะลันตา', type: 'สภ.' },
  { id: '81003', code: '81003', name: 'สภ.คลองขนาน', province: 'กระบี่', district: 'เมือง', type: 'สภ.' },
  { id: '81004', code: '81004', name: 'สภ.เหนือคลอง', province: 'กระบี่', district: 'เหนือคลอง', type: 'สภ.' },
  { id: '81005', code: '81005', name: 'สภ.ลำทับ', province: 'กระบี่', district: 'ลำทับ', type: 'สภ.' },
  { id: '81006', code: '81006', name: 'สภ.เกาะพงัน', province: 'กระบี่', district: 'เกาะลันตา', type: 'สภ.' },
  
  // ระนอง (85)
  { id: '85001', code: '85001', name: 'สภ.เมืองระนอง', province: 'ระนอง', district: 'เมือง', type: 'สภ.' },
  { id: '85002', code: '85002', name: 'สภ.กระบุรี', province: 'ระนอง', district: 'กระบุรี', type: 'สภ.' },
  { id: '85003', code: '85003', name: 'สภ.สุขสำราญ', province: 'ระนอง', district: 'สุขสำราญ', type: 'สภ.' },
  { id: '85004', code: '85004', name: 'สภ.บ้านตาขุน', province: 'ระนอง', district: 'บ้านตาขุน', type: 'สภ.' },
  { id: '85005', code: '85005', name: 'สภ.กะเปอร์', province: 'ระนอง', district: 'กะเปอร์', type: 'สภ.' },
  
  // ชุมพร (86)
  { id: '86001', code: '86001', name: 'สภ.เมืองชุมพร', province: 'ชุมพร', district: 'เมือง', type: 'สภ.' },
  { id: '86002', code: '86002', name: 'สภ.ท่าแซะ', province: 'ชุมพร', district: 'ท่าแซะ', type: 'สภ.' },
  { id: '86003', code: '86003', name: 'สภ.ปะทิว', province: 'ชุมพร', district: 'ปะทิว', type: 'สภ.' },
  { id: '86004', code: '86004', name: 'สภ.หลังสวน', province: 'ชุมพร', district: 'หลังสวน', type: 'สภ.' },
  { id: '86005', code: '86005', name: 'สภ.พะโต๊ะ', province: 'ชุมพร', district: 'พะโต๊ะ', type: 'สภ.' },
  { id: '86006', code: '86006', name: 'สภ.สวี', province: 'ชุมพร', district: 'สวี', type: 'สภ.' },
  
  // สุราษฎร์ธานี (84)
  { id: '84001', code: '84001', name: 'สภ.เมืองสุราษฎร์ธานี', province: 'สุราษฎร์ธานี', district: 'เมือง', type: 'สภ.' },
  { id: '84002', code: '84002', name: 'สภ.กาญจนดิษฐ์', province: 'สุราษฎร์ธานี', district: 'กาญจนดิษฐ์', type: 'สภ.' },
  { id: '84003', code: '84003', name: 'สภ.ไชยา', province: 'สุราษฎร์ธานี', district: 'ไชยา', type: 'สภ.' },
  { id: '84004', code: '84004', name: 'สภ.ท่าชนะ', province: 'สุราษฎร์ธานี', district: 'ท่าชนะ', type: 'สภ.' },
  { id: '84005', code: '84005', name: 'สภ.พุนพิน', province: 'สุราษฎร์ธานี', district: 'พุนพิน', type: 'สภ.' },
  { id: '84006', code: '84006', name: 'สภ.เกาะสมุย', province: 'สุราษฎร์ธานี', district: 'เกาะสมุย', type: 'สภ.' },
  { id: '84007', code: '84007', name: 'สภ.เกาะพะงัน', province: 'สุราษฎร์ธานี', district: 'เกาะพะงัน', type: 'สภ.' },
  { id: '84008', code: '84008', name: 'สภ.ดอนสัก', province: 'สุราษฎร์ธานี', district: 'ดอนสัก', type: 'สภ.' },
  { id: '84009', code: '84009', name: 'สภ.บ้านนาสาร', province: 'สุราษฎร์ธานี', district: 'บ้านนาสาร', type: 'สภ.' },
  { id: '84010', code: '84010', name: 'สภ.คีรีรัฐนิคม', province: 'สุราษฎร์ธานี', district: 'คีรีรัฐนิคม', type: 'สภ.' },
  { id: '84011', code: '84011', name: 'สภ.วิภาดี', province: 'สุราษฎร์ธานี', district: 'วิภาดี', type: 'สภ.' },
];

export const WORK_CATEGORIES = [
  { value: 'investigation', label: 'งานสืบสวน', color: 'bg-blue-500' },
  { value: 'traffic', label: 'จราจร', color: 'bg-green-500' },
  { value: 'suppression', label: 'ปราบปราม', color: 'bg-red-500' },
  { value: 'administration', label: 'อำนวยการ', color: 'bg-purple-500' },
  { value: 'prevention', label: 'งานป้องกันปราบปราม', color: 'bg-orange-500' },
  { value: 'special', label: 'งานพิเศษ', color: 'bg-indigo-500' },
] as const;

export const DOCUMENT_STATUS = [
  { value: 'draft', label: 'ฉบับร่าง', color: 'bg-gray-500' },
  { value: 'pending', label: 'รอดำเนินการ', color: 'bg-yellow-500' },
  { value: 'in_progress', label: 'กำลังดำเนินการ', color: 'bg-blue-500' },
  { value: 'completed', label: 'เสร็จสิ้น', color: 'bg-green-500' },
  { value: 'cancelled', label: 'ยกเลิก', color: 'bg-red-500' },
] as const;

export const PRIORITY_LEVELS = [
  { value: 'low', label: 'ต่ำ', color: 'bg-green-100 text-green-800' },
  { value: 'medium', label: 'ปานกลาง', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'high', label: 'สูง', color: 'bg-red-100 text-red-800' },
  { value: 'urgent', label: 'ด่วน', color: 'bg-red-200 text-red-900' },
] as const;
