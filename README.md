# Phòng Nghe · Ôn tập Jazz – Pop – Rock

Web ôn tập tương tác theo phong cách **Late-night Listening Room** (nền tối ấm espresso, chữ sáng ngà, accent vàng đồng hổ phách) tổng hợp 4 tài liệu:

1. Jazz New Orleans & Chicago (1900–1920s)
2. Swing & Big Band (1930s–1940s)
3. Pop từ thập niên 1990 đến nay
4. Jazz – Pop – Rock tại Việt Nam

## Tính năng chính
- **Kiểm tra (40 câu MCQ):** Focus Mode (phím tắt `1–4`, `←`/`→`, `Enter`, vuốt trên mobile) + List View có phiếu nhảy nhanh; Luyện tập / Thi thử bấm giờ; trộn đề & đảo đáp án; làm lại câu sai; tự lưu tiến độ bằng `localStorage`.
- **Sơ đồ tư duy:** Desktop hiển thị cây ngang nối đường cong SVG (zoom/pan/đóng mở/tìm từ khóa); mobile tự chuyển thành cây dọc dễ đọc.
- **Phòng nghe (Listening Room):** 19 gợi ý nghe theo từng thời kỳ kèm ghi chú nghe & link YouTube / Spotify search (mở tab mới, không chết link).
- **Bảng bẫy & Lịch ôn:** 6 bẫy dễ nhầm, bảng tra nhanh nghệ sĩ/tác phẩm/mốc năm, ước tính thời gian ôn trước chiều mai & checklist lưu trên trình duyệt.

## Chạy local

```bash
npm install
npm run dev
```

*(Trên Windows PowerShell nếu bị chặn script `.ps1`, dùng `npm.cmd` thay cho `npm`.)*

## Deploy lên Vercel (nhanh nhất)

### Cách 1: Kéo thả / CLI
```bash
npm run build
npx vercel --prod
```
*(Nếu chưa đăng nhập Vercel CLI, chạy `npx vercel login` trước.)*

### Cách 2: Qua GitHub
Push thư mục này lên 1 repo GitHub → vào [vercel.com/new](https://vercel.com/new) → chọn repo → Vercel tự nhận **Vite** → bấm **Deploy**. File `vercel.json` đã cấu hình sẵn SPA rewrite.
