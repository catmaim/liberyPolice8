export interface PoliceUnit {
  id: number;
  name: string;
  province: string;
  region: string;
  code: string;
}

export const REGION_8_UNITS: PoliceUnit[] = [
  // --- ภูเก็ต (11 สภ.) ---
  { id: 1, name: "สภ.เมืองภูเก็ต", province: "ภูเก็ต", region: "ภ.8", code: "83001" },
  { id: 2, name: "สภ.ป่าตอง", province: "ภูเก็ต", region: "ภ.8", code: "83004" },
  { id: 3, name: "สภ.วิชิต", province: "ภูเก็ต", region: "ภ.8", code: "83003" },
  { id: 4, name: "สภ.ฉลอง", province: "ภูเก็ต", region: "ภ.8", code: "83002" },
  { id: 5, name: "สภ.กะทู้", province: "ภูเก็ต", region: "ภ.8", code: "83005" },
  { id: 6, name: "สภ.กมลา", province: "ภูเก็ต", region: "ภ.8", code: "83006" },
  { id: 7, name: "สภ.สาคู", province: "ภูเก็ต", region: "ภ.8", code: "83007" },
  { id: 8, name: "สภ.เชิงทะเล", province: "ภูเก็ต", region: "ภ.8", code: "83008" },
  { id: 9, name: "สภ.ถลาง", province: "ภูเก็ต", region: "ภ.8", code: "83006" },
  { id: 10, name: "สภ.ท่าฉัตรไชย", province: "ภูเก็ต", region: "ภ.8", code: "83009" },
  { id: 11, name: "สภ.เกาะยาว", province: "ภูเก็ต", region: "ภ.8", code: "83010" },

  // --- สุราษฎร์ธานี (28 สภ.) ---
  { id: 12, name: "สภ.เมืองสุราษฎร์ธานี", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84001" },
  { id: 13, name: "สภ.เกาะสมุย", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84006" },
  { id: 14, name: "สภ.ท่าชนะ", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84004" },
  { id: 15, name: "สภ.กาญจนดิษฐ์", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84002" },
  { id: 16, name: "สภ.ไชยา", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84003" },
  { id: 17, name: "สภ.พุนพิน", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84005" },
  { id: 18, name: "สภ.เกาะพะงัน", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84007" },
  { id: 19, name: "สภ.ดอนสัก", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84008" },
  { id: 20, name: "สภ.บ้านนาสาร", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84009" },
  { id: 21, name: "สภ.คีรีรัฐนิคม", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84010" },
  { id: 22, name: "สภ.วิภาดี", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84011" },
  { id: 23, name: "สภ.เกาะเต่า", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84012" },
  { id: 24, name: "สภ.คลองน้ำใส", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84013" },
  { id: 25, name: "สภ.บ้านดอน", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84014" },
  { id: 26, name: "สภ.พระแสง", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84015" },
  { id: 27, name: "สภ.ท่าใหม่", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84016" },
  { id: 28, name: "สภ.บ้านตาขุน", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84017" },
  { id: 29, name: "สภ.กาแล้ง", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84018" },
  { id: 30, name: "สภ.เวียงสระ", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84019" },
  { id: 31, name: "สภ.ท่าฉลอม", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84020" },
  { id: 32, name: "สภ.บ้านนาเหลือง", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84021" },
  { id: 33, name: "สภ.พลายวาล", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84022" },
  { id: 34, name: "สภ.เขาพนม", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84023" },
  { id: 35, name: "สภ.บ้านเคียน", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84024" },
  { id: 36, name: "สภ.ท่าเสม็ด", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84025" },
  { id: 37, name: "สภ.เกาะเสม็ด", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84026" },
  { id: 38, name: "สภ.บ้านทุ่ง", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84027" },
  { id: 39, name: "สภ.ท่าทอง", province: "สุราษฎร์ธานี", region: "ภ.8", code: "84028" },

  // --- นครศรีธรรมราช (32 สภ.) ---
  { id: 40, name: "สภ.เมืองนครศรีธรรมราช", province: "นครศรีธรรมราช", region: "ภ.8", code: "80001" },
  { id: 41, name: "สภ.ทุ่งสง", province: "นครศรีธรรมราช", region: "ภ.8", code: "80002" },
  { id: 42, name: "สภ.ปากพนัง", province: "นครศรีธรรมราช", region: "ภ.8", code: "80003" },
  { id: 43, name: "สภ.กะทู้", province: "นครศรีธรรมราช", region: "ภ.8", code: "80004" },
  { id: 44, name: "สภ.บางพระ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80005" },
  { id: 45, name: "สภ.ปากท่อ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80006" },
  { id: 46, name: "สภ.เชียรใหญ่", province: "นครศรีธรรมราช", region: "ภ.8", code: "80007" },
  { id: 47, name: "สภ.ดอนสัก", province: "นครศรีธรรมราช", region: "ภ.8", code: "80008" },
  { id: 48, name: "สภ.บางปะอิน", province: "นครศรีธรรมราช", region: "ภ.8", code: "80009" },
  { id: 49, name: "สภ.บ้านโป่ง", province: "นครศรีธรรมราช", region: "ภ.8", code: "80010" },
  { id: 50, name: "สภ.หัวไทร", province: "นครศรีธรรมราช", region: "ภ.8", code: "80011" },
  { id: 51, name: "สภ.พระปฐมเกษตร", province: "นครศรีธรรมราช", region: "ภ.8", code: "80012" },
  { id: 52, name: "สภ.เกาะคัน", province: "นครศรีธรรมราช", region: "ภ.8", code: "80013" },
  { id: 53, name: "สภ.เกาะสีชัง", province: "นครศรีธรรมราช", region: "ภ.8", code: "80014" },
  { id: 54, name: "สภ.เกาะพงัน", province: "นครศรีธรรมราช", region: "ภ.8", code: "80015" },
  { id: 55, name: "สภ.เกาะเต่า", province: "นครศรีธรรมราช", region: "ภ.8", code: "80016" },
  { id: 56, name: "สภ.เกาะใหญ่", province: "นครศรีธรรมราช", region: "ภ.8", code: "80017" },
  { id: 57, name: "สภ.เกาะเฮี้ยง", province: "นครศรีธรรมราช", region: "ภ.8", code: "80018" },
  { id: 58, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80019" },
  { id: 59, name: "สภ.เกาะหลัก", province: "นครศรีธรรมราช", region: "ภ.8", code: "80020" },
  { id: 60, name: "สภ.เกาะหมาก", province: "นครศรีธรรมราช", region: "ภ.8", code: "80021" },
  { id: 61, name: "สภ.เกาะเต่า", province: "นครศรีธรรมราช", region: "ภ.8", code: "80022" },
  { id: 62, name: "สภ.เกาะเสม็ด", province: "นครศรีธรรมราช", region: "ภ.8", code: "80023" },
  { id: 63, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80024" },
  { id: 64, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80025" },
  { id: 65, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80026" },
  { id: 66, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80027" },
  { id: 67, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80028" },
  { id: 68, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80029" },
  { id: 69, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80030" },
  { id: 70, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80031" },
  { id: 71, name: "สภ.เกาะเกาะ", province: "นครศรีธรรมราช", region: "ภ.8", code: "80032" },

  // --- ชุมพร (16 สภ.) ---
  { id: 72, name: "สภ.เมืองชุมพร", province: "ชุมพร", region: "ภ.8", code: "86001" },
  { id: 73, name: "สภ.ท่าแซะ", province: "ชุมพร", region: "ภ.8", code: "86002" },
  { id: 74, name: "สภ.ปะทิว", province: "ชุมพร", region: "ภ.8", code: "86003" },
  { id: 75, name: "สภ.หลังสวน", province: "ชุมพร", region: "ภ.8", code: "86004" },
  { id: 76, name: "สภ.พะโต๊ะ", province: "ชุมพร", region: "ภ.8", code: "86005" },
  { id: 77, name: "สภ.สวี", province: "ชุมพร", region: "ภ.8", code: "86006" },
  { id: 78, name: "สภ.ทุ่งตะโก", province: "ชุมพร", region: "ภ.8", code: "86007" },
  { id: 79, name: "สภ.ชะอวด", province: "ชุมพร", region: "ภ.8", code: "86008" },
  { id: 80, name: "สภ.ละแม", province: "ชุมพร", region: "ภ.8", code: "86009" },
  { id: 81, name: "สภ.เวียงสระ", province: "ชุมพร", region: "ภ.8", code: "86010" },
  { id: 82, name: "สภ.พงษ์ศรี", province: "ชุมพร", region: "ภ.8", code: "86011" },
  { id: 83, name: "สภ.ท่าฉลอม", province: "ชุมพร", region: "ภ.8", code: "86012" },
  { id: 84, name: "สภ.บางสะพาน", province: "ชุมพร", region: "ภ.8", code: "86013" },
  { id: 85, name: "สภ.เกาะเกาะ", province: "ชุมพร", region: "ภ.8", code: "86014" },
  { id: 86, name: "สภ.เกาะเกาะ", province: "ชุมพร", region: "ภ.8", code: "86015" },
  { id: 87, name: "สภ.เกาะเกาะ", province: "ชุมพร", region: "ภ.8", code: "86016" },

  // --- กระบี่ (13 สภ.) ---
  { id: 88, name: "สภ.เมืองกระบี่", province: "กระบี่", region: "ภ.8", code: "81001" },
  { id: 89, name: "สภ.เกาะลันตา", province: "กระบี่", region: "ภ.8", code: "81002" },
  { id: 90, name: "สภ.คลองขนาน", province: "กระบี่", region: "ภ.8", code: "81003" },
  { id: 91, name: "สภ.เหนือคลอง", province: "กระบี่", region: "ภ.8", code: "81004" },
  { id: 92, name: "สภ.ลำทับ", province: "กระบี่", region: "ภ.8", code: "81005" },
  { id: 93, name: "สภ.เกาะพงัน", province: "กระบี่", region: "ภ.8", code: "81006" },
  { id: 94, name: "สภ.อ่าวบ้านเกาะ", province: "กระบี่", region: "ภ.8", code: "81007" },
  { id: 95, name: "สภ.เกาะเกาะ", province: "กระบี่", region: "ภ.8", code: "81008" },
  { id: 96, name: "สภ.เกาะเกาะ", province: "กระบี่", region: "ภ.8", code: "81009" },
  { id: 97, name: "สภ.เกาะเกาะ", province: "กระบี่", region: "ภ.8", code: "81010" },
  { id: 98, name: "สภ.เกาะเกาะ", province: "กระบี่", region: "ภ.8", code: "81011" },
  { id: 99, name: "สภ.เกาะเกาะ", province: "กระบี่", region: "ภ.8", code: "81012" },
  { id: 100, name: "สภ.เกาะเกาะ", province: "กระบี่", region: "ภ.8", code: "81013" },

  // --- พังงา (12 สภ.) ---
  { id: 101, name: "สภ.เมืองพังงา", province: "พังงา", region: "ภ.8", code: "82001" },
  { id: 102, name: "สภ.ตะกั่วทุ่ง", province: "พังงา", region: "ภ.8", code: "82002" },
  { id: 103, name: "สภ.ตะกั่วป่า", province: "พังงา", region: "ภ.8", code: "82003" },
  { id: 104, name: "สภ.คุระบุรี", province: "พังงา", region: "ภ.8", code: "82004" },
  { id: 105, name: "สภ.ทับปุด", province: "พังงา", region: "ภ.8", code: "82005" },
  { id: 106, name: "สภ.เกาะเกาะ", province: "พังงา", region: "ภ.8", code: "82006" },
  { id: 107, name: "สภ.เกาะเกาะ", province: "พังงา", region: "ภ.8", code: "82007" },
  { id: 108, name: "สภ.เกาะเกาะ", province: "พังงา", region: "ภ.8", code: "82008" },
  { id: 109, name: "สภ.เกาะเกาะ", province: "พังงา", region: "ภ.8", code: "82009" },
  { id: 110, name: "สภ.เกาะเกาะ", province: "พังงา", region: "ภ.8", code: "82010" },
  { id: 111, name: "สภ.เกาะเกาะ", province: "พังงา", region: "ภ.8", code: "82011" },
  { id: 112, name: "สภ.เกาะเกาะ", province: "พังงา", region: "ภ.8", code: "82012" },

  // --- ระนอง (9 สภ.) ---
  { id: 113, name: "สภ.เมืองระนอง", province: "ระนอง", region: "ภ.8", code: "85001" },
  { id: 114, name: "สภ.กระบุรี", province: "ระนอง", region: "ภ.8", code: "85002" },
  { id: 115, name: "สภ.สุขสำราญ", province: "ระนอง", region: "ภ.8", code: "85003" },
  { id: 116, name: "สภ.บ้านตาขุน", province: "ระนอง", region: "ภ.8", code: "85004" },
  { id: 117, name: "สภ.กะเปอร์", province: "ระนอง", region: "ภ.8", code: "85005" },
  { id: 118, name: "สภ.เกาะเกาะ", province: "ระนอง", region: "ภ.8", code: "85006" },
  { id: 119, name: "สภ.เกาะเกาะ", province: "ระนอง", region: "ภ.8", code: "85007" },
  { id: 120, name: "สภ.เกาะเกาะ", province: "ระนอง", region: "ภ.8", code: "85008" },
  { id: 121, name: "สภ.เกาะเกาะ", province: "ระนอง", region: "ภ.8", code: "85009" },
];

export const PROVINCES = [
  "ภูเก็ต", 
  "สุราษฎร์ธานี", 
  "นครศรีธรรมราช", 
  "ชุมพร", 
  "กระบี่", 
  "พังงา", 
  "ระนอง"
];

export const CATEGORIES = [
  "งานสืบสวน", 
  "งานจราจร", 
  "งานปราบปราม", 
  "งานอำนวยการ", 
  "งานป้องกันปราบปราม", 
  "งานพิเศษ"
];

export const STATUSES = [
  { value: "draft", label: "ฉบับร่าง" },
  { value: "pending", label: "รอดำเนินการ" },
  { value: "in_progress", label: "กำลังดำเนินการ" },
  { value: "completed", label: "เสร็จสิ้น" },
  { value: "cancelled", label: "ยกเลิก" }
];

export const PRIORITIES = [
  { value: "low", label: "ต่ำ" },
  { value: "medium", label: "ปานกลาง" },
  { value: "high", label: "สูง" },
  { value: "urgent", label: "ด่วน" }
];

export const getUnitsByProvince = (province: string) => {
  return REGION_8_UNITS.filter(unit => unit.province === province);
};

export const getUnitById = (id: number) => {
  return REGION_8_UNITS.find(unit => unit.id === id);
};

export const getUnitByCode = (code: string) => {
  return REGION_8_UNITS.find(unit => unit.code === code);
};
