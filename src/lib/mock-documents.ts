import { format } from 'date-fns';
import { th } from 'date-fns/locale';
import { POLICE_UNITS, WORK_CATEGORIES, DOCUMENT_STATUS, PRIORITY_LEVELS } from '@/constants/units';

export interface Document {
  id: string;
  docNumber: string;
  title: string;
  category: string;
  issuingUnit: string;
  issuingUnitName: string;
  issueDate: string;
  status: string;
  priority: string;
  tags: string[];
  fileUrl?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

const generateDocNumber = (unitCode: string, sequence: number): string => {
  const year = new Date().getFullYear() + 543; // Buddhist year
  return `${unitCode}/${year.toString().slice(-2)}/${sequence.toString().padStart(3, '0')}`;
};

const mockDocuments: Document[] = [
  {
    id: '1',
    docNumber: generateDocNumber('83003', '001'),
    title: 'คำสั่งแต่งตั้งคณะสืบสวนคดีฆ่าตัดตอน บริเวณป่าตอง',
    category: 'investigation',
    issuingUnit: '83003',
    issuingUnitName: 'สภ.วิชิต',
    issueDate: format(new Date(2024, 0, 15), 'dd/MM/yyyy', { locale: th }),
    status: 'in_progress',
    priority: 'high',
    tags: ['ฆ่าตัดตอน', 'ป่าตอง', 'สืบสวน', 'ด่วน'],
    fileUrl: '/docs/83003-001-2567.pdf',
    description: 'แต่งตั้งคณะสืบสวนเพื่อสอบสวนคดีฆ่าตัดตอนที่เกิดขึ้นบริเวณป่าตอง',
    createdAt: format(new Date(2024, 0, 15, 9, 30), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 15, 14, 45), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
  {
    id: '2',
    docNumber: generateDocNumber('83002', '002'),
    title: 'แผนปฏิบัติการจราจรช่วงเทศกาลสงกรานต์ บริเวณเมืองภูเก็ต',
    category: 'traffic',
    issuingUnit: '83002',
    issuingUnitName: 'สภ.ฉลอง',
    issueDate: format(new Date(2024, 0, 14), 'dd/MM/yyyy', { locale: th }),
    status: 'completed',
    priority: 'medium',
    tags: ['จราจร', 'สงกรานต์', 'เมืองภูเก็ต', 'ปฏิบัติการ'],
    fileUrl: '/docs/83002-002-2567.pdf',
    description: 'แผนจัดการจราจรในช่วงเทศกาลสงกรานต์ปี 2567',
    createdAt: format(new Date(2024, 0, 14, 8, 0), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 14, 16, 30), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
  {
    id: '3',
    docNumber: generateDocNumber('83004', '003'),
    title: 'คำสั่งจับกุมผู้ต้องหาคดียาเสพติด บริเวณถนนเยาวราช',
    category: 'suppression',
    issuingUnit: '83004',
    issuingUnitName: 'สภ.ป่าตอง',
    issueDate: format(new Date(2024, 0, 13), 'dd/MM/yyyy', { locale: th }),
    status: 'pending',
    priority: 'urgent',
    tags: ['ยาเสพติด', 'จับกุม', 'ป่าตอง', 'ถนนเยาวราช'],
    fileUrl: '/docs/83004-003-2567.pdf',
    description: 'คำสั่งจับกุมผู้ต้องหาคดีครอบครองยาเสพติดเพื่อนำส่งดำเนินคดี',
    createdAt: format(new Date(2024, 0, 13, 22, 15), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 13, 23, 30), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
  {
    id: '4',
    docNumber: generateDocNumber('83001', '004'),
    title: 'ประกาศเปลี่ยนแปลงโต๊ะปฏิบัติราชการ สภ.เมืองภูเก็ต',
    category: 'administration',
    issuingUnit: '83001',
    issuingUnitName: 'สภ.เมืองภูเก็ต',
    issueDate: format(new Date(2024, 0, 12), 'dd/MM/yyyy', { locale: th }),
    status: 'completed',
    priority: 'low',
    tags: ['โต๊ะปฏิบัติราชการ', 'เมืองภูเก็ต', 'ประกาศ'],
    fileUrl: '/docs/83001-004-2567.pdf',
    description: 'ประกาศเปลี่ยนแปลงโต๊ะปฏิบัติราชการประจำเดือนมกราคม 2567',
    createdAt: format(new Date(2024, 0, 12, 10, 0), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 12, 10, 30), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
  {
    id: '5',
    docNumber: generateDocNumber('83005', '005'),
    title: 'รายงานผลการปราบปรามอาชญากรรมรายเดือน ธันวาคม 2566',
    category: 'suppression',
    issuingUnit: '83005',
    issuingUnitName: 'สภ.กะทู้',
    issueDate: format(new Date(2024, 0, 11), 'dd/MM/yyyy', { locale: th }),
    status: 'completed',
    priority: 'medium',
    tags: ['รายงาน', 'อาชญากรรม', 'กะทู้', 'ปราบปราม'],
    fileUrl: '/docs/83005-005-2567.pdf',
    description: 'รายงานสรุปผลการปราบปรามอาชญากรรมประจำเดือนธันวาคม 2566',
    createdAt: format(new Date(2024, 0, 11, 14, 20), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 11, 15, 45), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
  {
    id: '6',
    docNumber: generateDocNumber('83006', '006'),
    title: 'คำสั่งสนับสนุนการดำเนินงานตำรวจตรวจคนเข้าเมือง จังหวัดภูเก็ต',
    category: 'investigation',
    issuingUnit: '83006',
    issuingUnitName: 'สภ.ถลาง',
    issueDate: format(new Date(2024, 0, 10), 'dd/MM/yyyy', { locale: th }),
    status: 'in_progress',
    priority: 'medium',
    tags: ['ตม.', 'สนับสนุน', 'ถลาง', 'ตรวจคนเข้าเมือง'],
    fileUrl: '/docs/83006-006-2567.pdf',
    description: 'คำสั่งสนับสนุนการดำเนินงานตำรวจตรวจคนเข้าเมืองในพื้นที่จังหวัดภูเก็ต',
    createdAt: format(new Date(2024, 0, 10, 11, 15), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 10, 16, 20), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
  {
    id: '7',
    docNumber: generateDocNumber('83007', '007'),
    title: 'แผนอบรมหลักสูตรการสืบสวนขั้นสูง ประจำปี 2567',
    category: 'administration',
    issuingUnit: '83007',
    issuingUnitName: 'สภ.เกาะแก้ว',
    issueDate: format(new Date(2024, 0, 9), 'dd/MM/yyyy', { locale: th }),
    status: 'draft',
    priority: 'low',
    tags: ['อบรม', 'สืบสวน', 'หลักสูตร', 'เกาะแก้ว'],
    fileUrl: '/docs/83007-007-2567.pdf',
    description: 'แผนการอบรมพัฒนาศักยภาพเจ้าหน้าที่ตำรวจในหลักสูตรการสืบสวนขั้นสูง',
    createdAt: format(new Date(2024, 0, 9, 9, 0), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 9, 13, 30), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
  {
    id: '8',
    docNumber: generateDocNumber('83008', '008'),
    title: 'คำสั่งเร่งรัดคดีฉ้อโกงประชาชนผ่านระบบออนไลน์',
    category: 'special',
    issuingUnit: '83008',
    issuingUnitName: 'สภ.เชิงทะเล',
    issueDate: format(new Date(2024, 0, 8), 'dd/MM/yyyy', { locale: th }),
    status: 'in_progress',
    priority: 'high',
    tags: ['ฉ้อโกง', 'ออนไลน์', 'เชิงทะเล', 'เร่งรัด'],
    fileUrl: '/docs/83008-008-2567.pdf',
    description: 'คำสั่งเร่งรัดการสอบสวนคดีฉ้อโกงประชาชนผ่านระบบออนไลน์',
    createdAt: format(new Date(2024, 0, 8, 16, 45), 'dd/MM/yyyy HH:mm', { locale: th }),
    updatedAt: format(new Date(2024, 0, 8, 17, 30), 'dd/MM/yyyy HH:mm', { locale: th }),
  },
];

export const getDocumentsByCategory = () => {
  return WORK_CATEGORIES.map(category => ({
    ...category,
    count: mockDocuments.filter(doc => doc.category === category.value).length,
  }));
};

export const getDocumentsByStatus = () => {
  return DOCUMENT_STATUS.map(status => ({
    ...status,
    count: mockDocuments.filter(doc => doc.status === status.value).length,
  }));
};

export const getDocumentsByProvince = () => {
  const provinces = [...new Set(POLICE_UNITS.map(unit => unit.province))];
  return provinces.map(province => {
    const unitIds = POLICE_UNITS.filter(unit => unit.province === province).map(unit => unit.code);
    const count = mockDocuments.filter(doc => unitIds.includes(doc.issuingUnit)).length;
    return { province, count };
  });
};

export const getUnitByCode = (code: string) => {
  return POLICE_UNITS.find(unit => unit.code === code);
};

export const getDocumentsByUnit = (unitCode: string) => {
  return mockDocuments.filter(doc => doc.issuingUnit === unitCode);
};

export { mockDocuments };
