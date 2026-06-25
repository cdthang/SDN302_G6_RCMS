RENTAL CHAIN MANAGEMENT - HƯỚNG DẪN IMPORT

Tên database đề xuất:
rental_chain_management

Cách import từng collection trong MongoDB Compass:
1. Mở MongoDB Compass.
2. Tạo hoặc mở database rental_chain_management.
3. Tạo collection có tên trùng với tên file.
   Ví dụ:
   accounts.json -> collection accounts
   houses.json   -> collection houses
4. Mở collection vừa tạo.
5. Chọn ADD DATA -> Import JSON or CSV file.
6. Chọn file JSON tương ứng.
7. Chọn JSON và nhấn Import.

THỨ TỰ IMPORT ĐỀ XUẤT
1. accounts
2. houses
3. rooms
4. room_members
5. equipment_items
6. service_fees
7. bills
8. payments
9. news
10. comments
11. reports
12. password_reset_tokens

LƯU Ý
- Mỗi file collection chứa một mảng document.
- Dữ liệu dùng MongoDB Extended JSON:
  {"$oid": "..."} cho ObjectId
  {"$date": "..."} cho Date
- Giữ nguyên trường _id để các reference giữa collection khớp nhau.
- File _indexes.json chứa các index đề xuất, không import như collection.
- File _collection_summary.json chỉ dùng để xem thống kê.
