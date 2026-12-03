# Bản web cá nhân trên Firebase Hosting (tiếng Việt)

Bản này là web tĩnh, không backend, không tài khoản. Giao diện mặc định tiếng Việt, bắt đầu
trống (không có dữ liệu mẫu), không có Coach giả của bản demo.

## Cách hoạt động

- Build bằng `VITE_PERSONAL=1`, dựa trên bản demo của dự án (`VITE_DEMO`).
- Dữ liệu tập luyện lưu trong `localStorage` của trình duyệt. **Mỗi trình duyệt/thiết bị có dữ liệu
  riêng, không đồng bộ với nhau.** Xóa dữ liệu trình duyệt là mất dữ liệu.
- Hãy sao lưu thường xuyên: Cài đặt → Dữ liệu & Sao lưu → xuất file. Khi đổi máy, nhập lại file đó.
- Tên bài tập và hướng dẫn kỹ thuật hiện chưa có tiếng Việt, nên hiện tiếng Anh. Phần giao diện
  đã dịch đầy đủ.

## Build

```bash
./scripts/build-personal.sh
```

Kết quả nằm ở `frontend/dist` (khoảng 260 MB, 13 nghìn file, phần lớn là ảnh và clip bài tập 180 px).

## Deploy lên Firebase

Cần Node 22 và một dự án Firebase (gói Spark miễn phí đủ dùng: 10 GB lưu trữ, 360 MB băng thông mỗi ngày).

```bash
npm install -g firebase-tools
firebase login
firebase use --add          # chọn dự án Firebase của bạn
firebase deploy --only hosting
```

`firebase.json` ở thư mục gốc đã trỏ sẵn vào `frontend/dist`.

## Lưu ý về giấy phép

- Mã nguồn openGym theo AGPL-3.0. Nếu bạn sửa và cho người khác truy cập, bạn phải cung cấp mã nguồn
  bản sửa đổi. Dùng một mình thì không vướng gì.
- Ảnh và clip bài tập thuộc bản quyền Gym visual, chỉ được dùng trong openGym (xem `NOTICE.md`
  và `catalogue/media/NOTICE.md`). Chỉ dùng bản 180 px có sẵn trong repo, không đưa bản lớn hơn,
  và đừng chia sẻ công khai địa chỉ trang. Ai biết link cũng tải được media, nên nên giữ link riêng tư.
