// App: ขอรายการจาก API แล้วแสดงผล
//
// CP1 ดึงด้วย fetch + useEffect
//   - state 3 ตัว: items, loading (เริ่มที่ true), error (เริ่มที่ "")
//   - useEffect เรียก getItems() จาก ./api
//   - กำลังโหลด: <p>กำลังโหลด...</p>
//   - ผิดพลาด: <p role="alert">ข้อความ</p>
//   - สำเร็จ: บรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" และ <EquipmentList items={items} />
//     นับที่ว่างด้วย listAvailable(items) จาก ./domain/borrowRules
//
// CP2 เปลี่ยนเป็น useQuery
//   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
//   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })
//
// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx
import { useEffect , useState } from "react";
import type { Equipment } from "./types";
import { getItems } from "./api";
import { EquipmentList } from "./components/EquipmentList";
import { useQuery } from "@tanstack/react-query";
import { listAvailable } from "./domain/borrowRules";

export default function App() {

// const [items, setItems] = useState<Equipment[]>([]);
// const [loading, setLoading] = useState<boolean>(true);
// const [error, setError] = useState<string>("");

const {data : items,isPending,isError,error} = useQuery({queryKey:['items'],queryFn:getItems})

// useEffect(() => {
//   let ignore = false;
//   async function load() {
//     try {
//       const data = await getItems();
//       if (!ignore) setItems(data);
//     } catch (err) {
//       if (!ignore && err instanceof Error) setError(err.message);
//     } finally {
//       if (!ignore) setLoading(false);
//     }
//   }
//   load();
//   // console.log(items)
//   return () => { ignore = true; };
// }, []);

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      {isPending && <p>กำลังโหลด...</p>}
      {isError && <p role="alert">{error.message}</p>}

      <p>
        มีอุปกรณ์ {items && items.length} รายการ · ว่าง {items && listAvailable(items).length}
      </p>
      
      {/* {JSON.stringify(items)} */}
      {items && <EquipmentList items={items}/>}
      
    </main>
  );
}
