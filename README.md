# AI Headshot

> **Tạo ảnh chân dung cho hồ sơ nghề nghiệp.** - Dành cho **Doanh nhân** | Phân nhóm: **Dễ lan truyền** | Danh mục: `Trending, Design, Business`

Tạo ảnh chân dung cho hồ sơ nghề nghiệp.

---

## Khi nào sử dụng (When to Use)

- Doanh nhân, quản lý, chuyên gia hoặc ứng viên cần ảnh chân dung chuyên nghiệp cho LinkedIn, CV, hồ sơ diễn giả, bài PR.
- Người dùng chỉ có ảnh chụp đời thường/du lịch và muốn chuyển đổi bối cảnh, ánh sáng, trang phục sang chuẩn studio doanh nghiệp.
- Người dùng cần xử lý lỗi ảnh AI thường gặp: da láng mịn như nhựa (plastic skin), ánh mắt vô hồn, cổ áo lệch hoặc phông nền giả tạo.
- **Không dùng khi:** Người dùng muốn ảnh avatar hoạt hình/nghệ thuật (dùng `ai-avatar`) hoặc phối đồ thời trang dạo phố (dùng `ai-fashion-try-on`).

## Quy trình thực hiện (Workflow)

1. Định chuẩn khung hình & Ống kính (85mm f/1.8 Framing)
2. Thiết lập sơ đồ ánh sáng (Lighting Setup)
3. Chuẩn hóa trang phục & Phông nền (Wardrobe & Backdrop)
4. Huấn luyện biểu cảm & Chống "da nhựa" (Expression & Naturalness)
5. Xử lý lỗi thường gặp (Troubleshooting)

## Tài liệu bên trong

- [skills/ai-headshot/SKILL.md](./skills/ai-headshot/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-headshot/references/templates.md](./skills/ai-headshot/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-headshot.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-headshot/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-headshot\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-headshot/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-headshot/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
