# AI Headshot

> **EN:** Create professional business portrait headshots | **VI:** Tạo ảnh chân dung cho hồ sơ nghề nghiệp
> **Target Users / Đối tượng:** Executives / Doanh nhân | **Group:** Dễ lan truyền | **Categories:** `Trending, Design, Business`

Create professional business portrait headshots. Tạo ảnh chân dung cho hồ sơ nghề nghiệp.

---

## When to Use / Khi nào sử dụng

- Doanh nhân, quản lý, chuyên gia hoặc ứng viên cần ảnh chân dung chuyên nghiệp cho LinkedIn, CV, hồ sơ diễn giả, bài PR.
- Người dùng chỉ có ảnh chụp đời thường/du lịch và muốn chuyển đổi bối cảnh, ánh sáng, trang phục sang chuẩn studio doanh nghiệp.
- Người dùng cần xử lý lỗi ảnh AI thường gặp: da láng mịn như nhựa (plastic skin), ánh mắt vô hồn, cổ áo lệch hoặc phông nền giả tạo.
- **Không dùng khi:** Người dùng muốn ảnh avatar hoạt hình/nghệ thuật (dùng `ai-avatar`) hoặc phối đồ thời trang dạo phố (dùng `ai-fashion-try-on`).

## Workflow / Quy trình thực hiện

1. Định chuẩn khung hình & Ống kính (85mm f/1.8 Framing)
2. Thiết lập sơ đồ ánh sáng (Lighting Setup)
3. Chuẩn hóa trang phục & Phông nền (Wardrobe & Backdrop)
4. Huấn luyện biểu cảm & Chống "da nhựa" (Expression & Naturalness)
5. Xử lý lỗi thường gặp (Troubleshooting)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-headshot/SKILL.md](./skills/ai-headshot/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-headshot/references/templates.md](./skills/ai-headshot/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-headshot.git
```

### Antigravity (Plugin)
Copy `ai-headshot/` into your plugins directory / Chép thư mục `ai-headshot/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-headshot\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-headshot/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-headshot/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-headshot/SKILL.md` and bilingual templates in `skills/ai-headshot/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Doanh nhân, quản lý, chuyên gia hoặc ứng viên cần ảnh chân dung chuyên nghiệp cho LinkedIn, CV, hồ sơ diễn giả, bài PR"*
- *"Người dùng chỉ có ảnh chụp đời thường/du lịch và muốn chuyển đổi bối cảnh, ánh sáng, trang phục sang chuẩn studio doanh nghiệp"*
- *"Người dùng cần xử lý lỗi ảnh AI thường gặp: da láng mịn như nhựa (plastic skin), ánh mắt vô hồn, cổ áo lệch hoặc phông nền giả tạo"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
