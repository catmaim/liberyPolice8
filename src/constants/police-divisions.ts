export interface PoliceDivision {
  id: string;
  name: string;
  type: 'admin' | 'sub' | 'swat' | 'analysis';
  centers?: string[];
}

export interface PoliceCenter {
  id: string;
  name: string;
  code: string;
  division: string;
}

export const INVESTIGATION_DIVISIONS: PoliceDivision[] = [
  {
    id: 'admin',
    name: 'ฝ่ายอำนวยการ',
    type: 'admin',
    centers: []
  },
  {
    id: 'sub1',
    name: 'กก.สส.1 บก.สส.ภ.8',
    type: 'sub',
    centers: ['ศอ.ส.ภ.8']
  },
  {
    id: 'sub2',
    name: 'กก.สส.2 บก.สส.ภ.8',
    type: 'sub',
    centers: ['ศอ.ส.ภ.8', 'ศอ.ท.ส.ภ.8', 'ศอ.น.ส.ภ.8']
  },
  {
    id: 'sub3',
    name: 'กก.สส.3 บก.สส.ภ.8',
    type: 'sub',
    centers: []
  },
  {
    id: 'swat',
    name: 'กก.ปพ. บก.สส.ภ.8',
    type: 'swat',
    centers: []
  },
  {
    id: 'analysis',
    name: 'กก.วิเคราะห์ข่าว บก.สส.ภ.8',
    type: 'analysis',
    centers: []
  }
];

export const POLICE_CENTERS: PoliceCenter[] = [
  // ศูนย์ปฏิบัติการต่างๆ
  { id: 'sup8', name: 'ศอ.ส.ภ.8', code: 'SUP8', division: 'sub1' },
  { id: 'sup8t', name: 'ศอ.ท.ส.ภ.8', code: 'SUP8T', division: 'sub2' },
  { id: 'sup8n', name: 'ศอ.น.ส.ภ.8', code: 'SUP8N', division: 'sub2' },
  { id: 'sup8c', name: 'ศอ.ช.ส.ภ.8', code: 'SUP8C', division: 'sub2' },
  { id: 'sup8s', name: 'ศอ.ส.ส.ภ.8', code: 'SUP8S', division: 'sub2' },
  { id: 'sup8w', name: 'ศอ.ว.ส.ภ.8', code: 'SUP8W', division: 'sub2' },
  { id: 'sup8e', name: 'ศอ.อ.ส.ภ.8', code: 'SUP8E', division: 'sub2' },
  { id: 'sup8ne', name: 'ศอ.ต.ส.ภ.8', code: 'SUP8NE', division: 'sub2' },
  { id: 'sup8nw', name: 'ศอ.ก.ส.ภ.8', code: 'SUP8NW', division: 'sub2' },
  { id: 'sup8se', name: 'ศอ.ต.ส.ภ.8', code: 'SUP8SE', division: 'sub2' },
  { id: 'sup8sw', name: 'ศอ.ป.ส.ภ.8', code: 'SUP8SW', division: 'sub2' }
];

export const DOCUMENT_TYPES = [
  "คำสั่ง", 
  "หนังสือรับ-ส่ง", 
  "กฎหมายที่น่าสนใจ", 
  "หนังสือระดมกวาดล้าง"
];

export const getCentersByDivision = (divisionId: string) => {
  const division = INVESTIGATION_DIVISIONS.find(d => d.id === divisionId);
  if (!division || !division.centers) return [];
  
  return POLICE_CENTERS.filter(center => 
    division.centers && division.centers.includes(center.id)
  );
};

export const getDivisionById = (id: string) => {
  return INVESTIGATION_DIVISIONS.find(d => d.id === id);
};

export const getCenterById = (id: string) => {
  return POLICE_CENTERS.find(c => c.id === id);
};
