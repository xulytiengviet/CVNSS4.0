# CVNSS4.0 — Hồ sơ mở 2020–2050

Trang tư liệu và phòng thử nghiệm tương tác dành cho **Chữ VN Song Song 4.0 (CVNSS4.0)**. Dự án trình bày lịch sử 2020–2025, các tranh luận công khai, kiến trúc kỹ thuật, 30 nguồn báo chí và tầm nhìn phát triển đến năm 2050.

> CVNSS4.0 được định vị là một hệ thống dùng **song song** với Chữ Quốc Ngữ, không phải nội dung bắt buộc hay tuyên bố thay thế chữ viết tiếng Việt.

## Điểm nổi bật

- Giao diện tiếng Việt thuần HTML/CSS/JavaScript, tối ưu máy tính và điện thoại.
- Bảy khu vực: Trang chủ, Lịch sử, Sóng gió, Phát triển, Tương lai, Báo chí, Liên hệ.
- Kiến trúc hệ sinh thái năm tầng: hạ tầng, dữ liệu, xử lý lõi, dịch vụ và ứng dụng.
- Bộ chuyển đổi CVNSS4.0 `5.0.0-audit-safe` chạy trực tiếp trong trình duyệt.
- Tự kiểm thử 23 trường hợp, lưu đồ thị ứng viên và công khai chính sách xử lý nhập nhằng.
- Danh mục 30 nguồn báo chí có tìm kiếm và lọc theo góc tiếp cận.
- Giao diện sáng/tối, điều hướng bàn phím, hỗ trợ giảm chuyển động.
- Quy trình GitHub Pages tự động.

## Chạy tại máy

Trang không cần bước biên dịch. Có thể mở `index.html` trực tiếp hoặc chạy một máy chủ tĩnh:

```bash
python -m http.server 8080
```

Sau đó truy cập `http://localhost:8080`.

## Cấu trúc

```text
.
├── index.html                    # Toàn bộ nội dung và cấu trúc trang
├── styles.css                    # Hệ thiết kế, responsive, sáng/tối
├── app.js                        # Tương tác, chuyển đổi, danh mục báo chí
├── assets/
│   └── cvnss-converter.js        # Bộ máy chuyển đổi audit-safe
├── .github/workflows/pages.yml   # Triển khai GitHub Pages
├── LICENSE
└── README.md
```

## Nguồn tư liệu chính

- [Chữ Việt Nhanh — Chữ VN Song Song 4.0](https://chuvietnhanh.sourceforge.net/)
- [Tóm gọn công thức CVNSS4.0](https://chuvietnhanh.sourceforge.net/TomGonCongThucCVNSS.htm)
- [Cơ duyên ra đời CVNSS4.0](https://chuvietnhanh.sourceforge.net/CoDuyenRaDoiCVNSS.htm)
- [Kho mã nguồn này](https://github.com/xulytiengviet/CVNSS4.0)

Danh mục bài báo trong trang dẫn thẳng đến nguồn xuất bản. Việc lưu liên kết không đồng nghĩa nhóm dự án tán thành mọi quan điểm trong từng bài.

## Tác giả và duy trì

- **Tác giả công trình CVNSS4.0 gốc:** Kiều Trường Lâm và Trần Tư Bình.
- **Giấy chứng nhận đăng ký quyền tác giả:** số `1850/2020/QTG`, ngày 25/3/2020.
- **Lưu trữ, phát triển phần mềm và website:** Long Ngo.

## Phạm vi giấy phép

Mã nguồn website, giao diện và phần mềm trong kho này được phát hành theo [MIT License](LICENSE). Giấy phép MIT của kho mã nguồn không thay đổi quyền tác giả đối với công trình CVNSS4.0 gốc, sách, bài báo hoặc các tư liệu của bên thứ ba.

## Đóng góp

Phản biện có dẫn chứng, ca kiểm thử, tài liệu lịch sử và đề xuất kỹ thuật được hoan nghênh tại [GitHub Issues](https://github.com/xulytiengviet/CVNSS4.0/issues).

