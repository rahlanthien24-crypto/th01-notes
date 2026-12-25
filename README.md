# TH01 - NOTE APP

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- MSSV: CDCNTT18A30
- Lớp: CDCNTT18A
- Môn học: Lập trình di động
- Bài thực hành: TH01

## 2. Giới thiệu ứng dụng

Ứng dụng quản lý ghi chú được xây dựng bằng React Native và Expo, sử dụng giao diện tiếng Việt với phong cách đen và vàng kim.

## 3. Chức năng

- Hiển thị danh sách ghi chú bằng FlatList.
- Thêm ghi chú mới.
- Xem chi tiết ghi chú.
- Chỉnh sửa ghi chú.
- Kiểm tra dữ liệu nhập.
- Hiển thị tổng số ghi chú.
- Điều hướng giữa ba màn hình.

## 4. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- React Navigation
- useState
- FlatList
- TextInput
- StyleSheet

## 5. Hướng dẫn chạy

## Liên kết ứng dụng

- Expo Snack: https://snack.expo.dev/@rahlanthien/th01-notes-rahlanthien
- GitHub: https://github.com/rahlanthien24-crypto/th01-notes

Cài đặt thư viện:

```bash
npm install
```

Khởi động ứng dụng:

```bash
npx expo start
```

Quét mã QR bằng điện thoại hoặc nhấn W để chạy trên trình duyệt.

 ghi chú thành công

![Thêm ghi chú](screenshots/02_them_thanh_cong.png)

### Xem chi tiết

![Chi tiết](screenshots/03_chi_tiet.png)

### Sửa ghi chú
## 6. Hình ảnh minh chứng

### Ảnh 01 - Danh sách ghi chú

![Danh sách](./screenshots/01_danh_sach.jpg)

### Ảnh 02 - Thêm ghi chú thành công

![Thêm ghi chú](./screenshots/02_them_thanh_cong.png)

### Ảnh 03 - Xem chi tiết

![Chi tiết](./screenshots/03_chi_tiet.jpg)

### Ảnh 04 - Sửa ghi chú thành công

![Sửa ghi chú](./screenshots/04_sua_thanh_cong.png)

### Ảnh 05 - Kiểm tra dữ liệu rỗng

![Kiểm tra dữ liệu](./screenshots/05_kiem_tra_du_lieu.png)

## 7. Kết quả kiểm thử

| Nội dung | Kết quả |
|---|---|
| Hiển thị danh sách | Đạt trên Web |
| Thêm hai ghi chú | Đạt trên Web |
| Xem chi tiết | Đạt trên Web |
| Sửa ghi chú | Đạt trên Web |
| Kiểm tra dữ liệu rỗng | Đạt trên Web |
| Danh sách rỗng | Cần kiểm thử |
| Giao diện màn hình nhỏ | Cần kiểm thử |

## 8. Quá trình học tập với PLAI

Sử dụng Gemini trên hệ thống PLAI để tìm hiểu cách tổ chức màn hình, quản lý state, truyền props và xử lý dữ liệu ghi chú.

Trong quá trình thực hiện, đã phát hiện và sửa lỗi nút lưu chỉ hiển thị thông báo mà chưa cập nhật danh sách ghi chú.

## 9. Hạn chế

Dữ liệu được quản lý bằng useState và chưa được lưu trữ lâu dài khi khởi động lại ứng dụng.
