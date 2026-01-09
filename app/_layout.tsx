// by Kritsana Phromlao (15/12/68)-(27/12/68)
import { Stack } from "expo-router"; 
// กำหนดโครงร่างหลักของแอปพลิเคชัน
export default function RootLayout() {
  return (
    <Stack>
      {/* Stack.Screen คือ หน้าต่างที่แสดงใน Stack Navigator */}
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Home" 
        }} 
      />
      <Stack.Screen 
        name="details" 
        options={{ 
          title: "Details",
          presentation: "transparentModal", // transparentModal เพื่อให้เห็นหน้าเบื้องหลัง
          headerShown: false,
          // สำหรับ iOS/Android ที่รองรับเวอร์ชันใหม่ๆ
          sheetAllowedDetents: [0.3, 0.5, 0.7], // กำหนดจุดหยุดของแผ่นดึง
          sheetGrabberVisible: true, // แสดงแถบจับที่ด้านบนของแผ่นดึง
        }} 
      />
    </Stack>
  );
}
