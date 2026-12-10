# CVNSS4.0 — Hồ sơ mở 2020–2050

Trang tư liệu và phòng thử nghiệm tương tác dành cho **Chữ VN Song Song 4.0 (CVNSS4.0)**. Dự án trình bày lịch sử 2020–2025, các tranh luận công khai, kiến trúc kỹ thuật, 30 nguồn báo chí và tầm nhìn phát triển đến năm 2050.

> CVNSS4.0 được định vị là một hệ thống dùng **song song** với Chữ Quốc Ngữ, không phải nội dung bắt buộc hay tuyên bố thay thế chữ viết tiếng Việt.

## Điểm nổi bật

- Giao diện tiếng Việt thuần HTML/CSS/JavaScript, tối ưu máy tính và điện thoại.
- Tám khu vực: Trang chủ, Lịch sử, Sóng gió, Phát triển, Phòng thử nghiệm, Tương lai, Báo chí, Liên hệ.
- Kiến trúc điện toán thống nhất: miền thực thi, chuỗi biên dịch, lõi ngôn ngữ, hạ tầng AI, 33 repository và sáu chuẩn đề xuất (ViISA, ViABI, ViRT, ViPkg, ViTest, ViHAL).
- Bộ chuyển đổi CVNSS4.0 `5.0.0-audit-safe` chạy trực tiếp trong trình duyệt.
- Tự kiểm thử 23 trường hợp, lưu đồ thị ứng viên và công khai chính sách xử lý nhập nhằng.
- Danh mục 30 nguồn báo chí có tìm kiếm và lọc theo góc tiếp cận.
- Giao diện bách khoa đen trắng, liên kết xanh gạch chân, mặc định nền trắng, tùy chọn tối, điều hướng bàn phím, không hiệu ứng reveal.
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

## Unified CVNSS4.0 ecosystem — contract v1

CVNSS4.0 là DNA ngôn ngữ; Base27 và Trit là nền tảng toán học; TinyKk là lõi trí tuệ cấu trúc; ViNano là nhà máy huấn luyện và chưng cất mô hình sinh; KiFa là cơ chế suy luận; Vcorplus là nền tảng dữ liệu; KokaKola là hướng phát triển compiler và native execution.

**Vai trò của kho này:** DNA ngôn ngữ / linguistic DNA. Giữ quy tắc gốc và converter audit-safe; không thay đổi chính tả Quốc ngữ, không tự động chọn một cách đọc cho mã nhập nhằng. Giữ nguyên ghi công tác giả gốc.

[Hợp đồng máy đọc v1.0.0 (immutable revision)](https://github.com/xulytiengviet/TinyKk/blob/322d3dea0b97df5a0da448cdecf4a9a5ebca7b6c/specs/unified-ecosystem.v1.json) · [Registry hiện hành](https://github.com/xulytiengviet/TinyKk/blob/main/specs/unified-ecosystem.v1.json) · [Verifier](https://github.com/xulytiengviet/TinyKk/blob/main/scripts/verify_unified_ecosystem.py).

Trao đổi nguyên văn CQN/UTF-8 và feature IDs có fingerprint; token IDs, trọng số, model ABI, wire formats và native ABI vẫn độc lập. Các pin và giấy phép hiện hữu giữ nguyên. Hợp đồng kiến trúc không phải bằng chứng CI, huấn luyện, hiệu năng hay tương thích runtime hoàn chỉnh.

## ViCore — SDK tầng dịch vụ

[ViCore](https://github.com/xulytiengviet/vicore) tái sử dụng đúng converter Audit-Safe và feature ABI TinyKk; giữ CQN, CVN, KHD và các ứng viên nhập nhằng. [Kho công nghệ dùng chung](https://github.com/xulytiengviet/TinyKk/blob/main/docs/SHARED-LIBRARY.md). JavaScript SDK/Python bridge là bản thử nghiệm, không thay thế Quốc ngữ hay quy tắc gốc.

## Kiến trúc điện toán thống nhất (10/12/2026)

[Phát triển](https://xulytiengviet.github.io/CVNSS4.0/#phat-trien) · [Danh mục mã nguồn](https://xulytiengviet.github.io/CVNSS4.0/#ma-nguon). ABI là hợp đồng tại ranh giới, IR/bytecode là artifact đầu vào; sáu chuẩn bổ sung là đề xuất, không phải sản phẩm đã nghiệm thu. Giữ nguyên oracle và nguồn báo chí; không thay đổi quyền tác giả.
