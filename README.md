# 5 Dấu mốc – Một hành trình lịch sử

Website báo cáo chuyến tham quan Bảo tàng Chứng tích Chiến tranh của nhóm sinh viên Trường Đại học Khoa học tự nhiên, trong khuôn khổ môn Lịch sử Đảng Cộng sản Việt Nam. Dự án kết hợp giới thiệu nhóm, lưu lại hình ảnh hoạt động thực tế và trình bày 5 dấu mốc trong lịch sử hình thành, phát triển của Đảng Cộng sản Việt Nam.

## Nội dung

### Giới thiệu nhóm

Giới thiệu các thành viên bằng ảnh chân dung và tên. Mỗi lượt hiển thị 3 người, có nút mũi tên để chuyển nhóm với hiệu ứng trượt ngang.

### Chuyến tham quan bảo tàng

Ghi lại chuyến tham quan ngày 05/11/2026 qua album ảnh và video. Trang chính hiển thị 3 ảnh đại diện; người xem có thể mở album đầy đủ, phóng to từng ảnh hoặc xem video tự phát.

### 5 dấu mốc – Một hành trình lịch sử

Trình bày hành trình qua các sự kiện:

- **1930:** Thành lập Đảng Cộng sản Việt Nam.
- **1945:** Cách mạng Tháng Tám thành công.
- **1954:** Chiến thắng Điện Biên Phủ.
- **1975:** Đại thắng mùa Xuân 1975.
- **1986:** Đại hội VI và công cuộc Đổi mới.

Mỗi dấu mốc có ảnh minh họa và mô tả ngắn. Bấm vào ảnh để xem ảnh lớn kèm mô tả; chọn **Xem chi tiết** để đọc bối cảnh, diễn biến chính và ý nghĩa lịch sử. Nội dung được lấy từ tài liệu trong dự án và hiển thị dưới dạng văn bản thuần.

## Thiết kế và công nghệ

Website sử dụng React, TypeScript và Vite, với font STIX Two Text, tông đỏ và các nền màu ấm phân biệt từng section.

## Cấu trúc nội dung

- `src/assets/members/`: ảnh chân dung thành viên.
- `src/assets/visit/`: ảnh, video, ảnh xem trước và `manifest.json` của album tham quan.
- `src/assets/pictures/`: ảnh minh họa cho 5 dấu mốc.
- `src/assets/documents/`: tài liệu nội dung lịch sử.
- `src/App.tsx`: nội dung giới thiệu, thông tin thành viên và các tương tác chính.
- `src/MilestoneContent.tsx`: xử lý và hiển thị nội dung từng dấu mốc.

## Chạy dự án

```bash
npm install
npm run dev
```

Tạo bản dựng và xem thử:

```bash
npm run build
npm run preview
```
