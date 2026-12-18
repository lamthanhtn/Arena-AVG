# Arena Multimedia — Animation, VFX & Gaming (AVG) Landing Page

Landing page giới thiệu khóa học **Animation, VFX & Gaming (AVG)** của **Arena Multimedia**, được xây dựng bằng **HTML / CSS / JavaScript thuần** theo thiết kế Figma (`[AVG] Landing Page`).

Toàn bộ dự án sử dụng **đường dẫn tương đối (`./assets/...`)**, không phụ thuộc bundler hay framework, có thể upload trực tiếp lên thư mục gốc hoặc bất kỳ **subfolder** nào của hosting (ví dụ: `https://domain.com/avg/`).

---

## Cấu trúc thư mục

```text
avg-landing/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css          # Stylesheet chính, @font-face AME, cyberpunk HUD & responsive
    ├── js/
    │   └── main.js            # Slider hero, tab 5 học kỳ, carousel đồ án, validate form, scroll reveal
    ├── fonts/
    │   ├── AMEbold-Regular.otf
    │   ├── AMELight-Regular_2.otf
    │   └── AMEregular-Regular.otf
    └── images/
        ├── logo/              # Logo Arena Multimedia (SVG)
        ├── hero/              # Ảnh hero banner
        ├── audience/          # Artwork mục "Khóa học AVG dành cho ai"
        ├── careers/           # 12 ảnh nghề nghiệp (career-01.webp .. career-12.webp)
        ├── skills/            # Ảnh trung tâm mục "Mở khóa Full kỹ năng"
        ├── curriculum/        # 5 ảnh minh họa cho 5 học kỳ (sem-1.webp .. sem-5.webp)
        ├── projects/          # 9 ảnh đồ án học viên (project-1.webp .. project-9.webp)
        ├── promo/             # Hình ảnh ưu đãi Singapore
        └── icons/             # Icon mũi tên CTA (SVG)
```

---

## Các section & tính năng chính

1. **Hero Section**: Logo Arena Multimedia, headline font `AMEbold`, nút CTA `ĐĂNG KÝ TƯ VẤN` (cuộn mượt xuống form) và slider artwork tự động chuyển ảnh kèm cập nhật caption.
2. **3 lý do chọn khóa học (AVG)**: 3 thẻ thông tin phong cách cyberpunk HUD (`01`–`03`).
3. **Khóa học AVG dành cho ai**: Danh sách 5 nhóm đối tượng mục tiêu (`001`–`005`).
4. **Bạn sẽ trở thành**: Lưới 12 vị trí nghề nghiệp (`001`–`012`, tự động chuyển từ `6 cột` trên desktop xuống `2 cột` trên mobile).
5. **Mở khóa "Full" kỹ năng với chuyên gia trong ngành**: Bố cục 7 kỹ năng trọng tâm (`01`–`07`) quanh ảnh trung tâm.
6. **Chương trình 4 kỳ học chuyên sâu**:
   - Chuyển tab tương tác giữa **Học kì 1**, **Học kì 2**, **Học kì 3**, **Học kì 4A (Real Time 3D & Game Art)** và **Học kì 4B (VFX)**.
   - Hiển thị danh sách môn học song ngữ Anh – Việt và bộ phần mềm/công cụ tương ứng; hỗ trợ nút `<` `>` trên mobile.
7. **Đồ án "xịn" học viên làm**: Carousel dạng coverflow với nút điều hướng, pagination dots, click chọn slide và hỗ trợ vuốt cảm ứng trên mobile.
8. **Đăng ký tư vấn miễn phí**: Banner ưu đãi Singapore kết hợp form đặt lịch tư vấn (kiểm tra họ tên, số điện thoại Việt Nam, email, địa điểm cơ sở Hà Nội / TP.HCM).
9. **Footer**: Thông tin địa chỉ, hotline và email của các cơ sở Arena Multimedia tại Hà Nội và TP.HCM.

---

## Chạy thử trên máy (Local)

Bạn có thể mở trực tiếp hoặc chạy một static server nhẹ để kiểm tra:

```bash
# Cách 1: Python 3
python3 -m http.server 8080

# Cách 2: Node.js
npx serve .
```

Sau đó truy cập `http://localhost:8080` trên trình duyệt.

---

## Hướng dẫn upload lên Hosting (Subfolder)

1. Upload toàn bộ file `index.html` và thư mục `assets/` vào thư mục đích trên host (ví dụ `/public_html/avg/`).
2. Đảm bảo giữ nguyên cấu trúc thư mục `assets/` ngang hàng với `index.html`.
3. **(Tùy chọn) Gắn API cho Form tư vấn**: Mở `assets/js/main.js`, tìm hàm xử lý sự kiện `submit` của `#consultForm` và bổ sung lệnh `fetch(...)` gửi dữ liệu về webhook/CRM/Google Sheet của bạn.
