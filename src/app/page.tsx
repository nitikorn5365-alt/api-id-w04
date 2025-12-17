// app/page.tsx
import React from "react";
import PlaceCard, { Place } from "../components/PlaceCard";

const places: Place[] = [
  {
    id: 1,
    name: "วัดพระแก้ว (วัดพระศรีรัตนศาสดาราม), กรุงเทพฯ",
    description:
      "หนึ่งในวัดที่สำคัญที่สุดของประเทศไทย อยู่ในพระบรมมหาราชวัง โดดเด่นด้วยสถาปัตยกรรมอันวิจิตรและพระแก้วมรกตอันศักดิ์สิทธิ์",
    imageUrl:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "ดอยอินทนนท์, เชียงใหม่",
    description:
      "ยอดเขาที่สูงที่สุดในประเทศไทย อากาศเย็นตลอดปี มีจุดชมทะเลหมอก เส้นทางเดินป่า และพระมหาธาตุนภเมทนีดล-นภพลภูมิสิริ",
    imageUrl:
      "https://images.unsplash.com/photo-1548712414-0ca918d127e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "อ่าวมาหยา, กระบี่",
    description:
      "อ่าวชื่อดังบนเกาะพีพีเล น้ำทะเลสีฟ้าใสและหาดทรายขาวละเอียด ล้อมรอบด้วยภูเขาหินปูน เหมาะแก่การดำน้ำและพักผ่อนริมชายหาด",
    imageUrl:
      "https://images.unsplash.com/photo-1519121785383-3229633bb75b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "ภูชี้ฟ้า, เชียงราย",
    description:
      "จุดชมวิวทะเลหมอกและพระอาทิตย์ขึ้นที่สวยงาม ติดชายแดนไทย-ลาว เป็นจุดถ่ายภาพยอดนิยม",
    imageUrl:
      "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "น้ำตกเอราวัณ, กาญจนบุรี",
    description:
      "น้ำตกหินปูนสีเขียวมรกต 7 ชั้น ตั้งอยู่ในอุทยานแห่งชาติเอราวัณ เหมาะสำหรับการพักผ่อนใกล้ชิดธรรมชาติ",
    imageUrl:
      "https://images.unsplash.com/photo-1580201092675-a0a6a8c0b2d5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "เขาใหญ่, นครราชสีมา",
    description:
      "อุทยานแห่งชาติขนาดใหญ่ มีทั้งป่าเขา น้ำตก และสัตว์ป่านานาชนิด เหมาะกับการท่องเที่ยวเชิงธรรมชาติ",
    imageUrl:
      "https://images.unsplash.com/photo-1600658247619-5a8c49b16c5b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    name: "เกาะสมุย, สุราษฎร์ธานี",
    description:
      "เกาะท่องเที่ยวชื่อดัง มีชายหาดสวย น้ำทะเลใส และที่พักหลากหลายระดับ",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    name: "อุทยานประวัติศาสตร์สุโขทัย",
    description:
      "แหล่งมรดกโลกทางวัฒนธรรม เต็มไปด้วยโบราณสถานสำคัญ สะท้อนประวัติศาสตร์ไทยยุคแรก",
    imageUrl:
      "https://images.unsplash.com/photo-1595839657751-2b6d76f3a7de?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    name: "เกาะหลีเป๊ะ, สตูล",
    description:
      "เกาะเล็ก ๆ ที่มีน้ำทะเลใสระดับโลก เหมาะกับการดำน้ำและพักผ่อนแบบเงียบสงบ",
    imageUrl:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    name: "สามพันโบก, อุบลราชธานี",
    description:
      "แกรนด์แคนยอนเมืองไทย เกิดจากการกัดเซาะของแม่น้ำโขง มีลักษณะหินแปลกตา",
    imageUrl:
      "https://images.unsplash.com/photo-1601027847350-3f16f74b43c3?auto=format&fit=crop&w=900&q=80",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 py-14">
      <h1 className="text-center text-3xl md:text-4xl font-bold text-heading mb-12">
        สถานที่ท่องเที่ยวแนะนำในประเทศไทย
      </h1>

      {/* Grid 2 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </main>
  );
}
