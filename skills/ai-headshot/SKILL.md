---
name: ai-headshot
description: "Tạo ảnh chân dung nghề nghiệp (LinkedIn, CV, hồ sơ doanh nhân) với ánh sáng studio chuẩn, trang phục lịch sự và làn da tự nhiên không giả nhựa."
metadata:
  code: "AI-36"
  title: "AI Headshot"
  group: "Dễ lan truyền"
  priority: null
  score: null
  target_users: "Doanh nhân"
  menu_categories:
    - "Trending"
    - "Design"
    - "Business"
  version: "1.0.0"
---

# AI Headshot

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng tạo và chuẩn hóa prompt/quy trình chụp ảnh chân dung nghề nghiệp (executive headshot) cho LinkedIn, hồ sơ năng lực, website công ty và báo chí, đạt chuẩn nhiếp ảnh chân dung 85mm với biểu cảm tự tin và độ chân thực da tự nhiên.

## Khi nào kích hoạt (When to Use)

- Doanh nhân, quản lý, chuyên gia hoặc ứng viên cần ảnh chân dung chuyên nghiệp cho LinkedIn, CV, hồ sơ diễn giả, bài PR.
- Người dùng chỉ có ảnh chụp đời thường/du lịch và muốn chuyển đổi bối cảnh, ánh sáng, trang phục sang chuẩn studio doanh nghiệp.
- Người dùng cần xử lý lỗi ảnh AI thường gặp: da láng mịn như nhựa (plastic skin), ánh mắt vô hồn, cổ áo lệch hoặc phông nền giả tạo.
- **Không dùng khi:** Người dùng muốn ảnh avatar hoạt hình/nghệ thuật (dùng `ai-avatar`) hoặc phối đồ thời trang dạo phố (dùng `ai-fashion-try-on`).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số | Bắt buộc | Mặc định thông minh (Smart Default) | Ghi chú |
| :--- | :---: | :--- | :--- |
| Ảnh gốc / Đặc điểm cá nhân | Có | Yêu cầu rõ mặt, không đeo kính râm | Giữ nguyên cấu trúc xương hàm, nếp nhăn tự nhiên, màu da thật |
| Mục đích sử dụng | Không | **LinkedIn / Hồ sơ doanh nghiệp** | LinkedIn (4:5 hoặc 1:1), Website/PR (3:4 hoặc 16:9 chừa không gian chữ) |
| Ánh sáng (Lighting) | Không | **Soft Studio Key + Subtle Rim Light** | Tùy chọn: Rembrandt (quyền lực), Butterfly (sáng mặt, trẻ trung), Soft Studio |
| Trang phục (Wardrobe) | Không | **Smart Business** (Blazer tối màu + sơ mi/áo cổ tròn) | Tùy ngành: Tài chính/Luật (Vest + cà vạt), Tech/Startup (Smart casual), Sáng tạo (Tối giản) |
| Phông nền (Backdrop) | Không | **Xám trung tính / Văn phòng mờ bokeh** | Xám than, trắng kem ấm, hoặc nền kính văn phòng chiều sâu nông |

**Nguyên tắc hỏi ngắn:** Nếu người dùng chỉ cung cấp ảnh và mục đích *"làm ảnh LinkedIn"*, mặc định dùng **85mm f/1.8 + Soft Studio + Smart Business + Nền xám trung tính**, không hỏi dồn nhiều câu trước khi đưa ra bản nháp đầu tiên.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Định chuẩn khung hình & Ống kính (85mm f/1.8 Framing)
- Thiết lập giả lập tiêu cự **85mm f/1.8** hoặc **105mm f/2.0** để nén phối cảnh khuôn mặt cân đối, tránh méo mũi/trán như góc rộng điện thoại.
- Khung cắt **Head-and-Shoulders** (từ đỉnh đầu đến giữa ngực), mắt đặt tại đường 1/3 phía trên; vai hơi xoay 10-15° và mặt hướng thẳng vào ống kính để tạo kết nối tin cậy.
- Chừa khoảng thở (headroom) 10% phía trên đầu để không bị chật khung khi cắt avatar tròn trên LinkedIn.

### Bước 2: Thiết lập sơ đồ ánh sáng (Lighting Setup)
Chọn 1 trong 3 sơ đồ theo định vị cá nhân:
- **Rembrandt Lighting:** Đèn chính góc 45° tạo tam giác sáng nhỏ dưới mắt bên tối - phù hợp CEO, nhà sáng lập, diễn giả cần chiều sâu và sự chững chạc.
- **Butterfly (Paramount) Lighting:** Đèn chính đặt cao ngay trục camera tạo bóng nhẹ dưới mũi - tôn đường nét hài hòa, phù hợp tư vấn viên, lãnh đạo nữ, ngành dịch vụ cao cấp.
- **Soft Studio (Clamshell/Octabox):** Ánh sáng dịu đều hai bên kèm hắt sáng nhẹ từ dưới - an toàn, hiện đại, thân thiện cho LinkedIn và đội ngũ công ty.

### Bước 3: Chuẩn hóa trang phục & Phông nền (Wardrobe & Backdrop)
| Ngành nghề / Vị trí | Trang phục khuyến nghị | Phông nền tương thích |
| :--- | :--- | :--- |
| **Tài chính / Luật / B2B C-level** | Vest len xám than hoặc xanh navy, sơ mi trắng/xanh nhạt | Studio xám đậm (`slate gray`) có rim light tách vai |
| **Tech / Startup / Product** | Blazer không cấu trúc hoặc áo len cổ tròn/polo tối giản | Văn phòng kính mờ bokeh ánh sáng tự nhiên |
| **Tư vấn / Đào tạo / Sáng tạo** | Blazer màu be/kem hoặc sơ mi linen phẳng phiu | Nền trắng kem ấm (`warm off-white`) sáng sủa |

- Tránh họa tiết kẻ sọc nhỏ (dễ gây moiré), tránh vải bóng dễ phản sáng gắt và không gắn logo thương hiệu lạ.

### Bước 4: Huấn luyện biểu cảm & Chống "da nhựa" (Expression & Naturalness)
- **Biểu cảm (Expression Coaching):** Mô tả cụ thể *"micro-smile, relaxed jaw, warm confident eyes (squinch nhẹ)"* thay vì *"big smile"* dễ gây hở lợi hoặc gượng gạo.
- **Độ thật làn da:** Bắt buộc chèn từ khóa giữ kết cấu da thật (`natural skin texture, visible pores, subtle expression lines, realistic catchlights in eyes`), tuyệt đối tránh `airbrushed, porcelain skin, beauty filter`.

### Xử lý lỗi thường gặp (Troubleshooting)
| Lỗi thường gặp | Nguyên nhân | Cách khắc phục nhanh |
| :--- | :--- | :--- |
| **Da bóng loáng như sáp (Plastic skin)** | Dùng từ khóa `flawless, smooth skin` | Thay bằng `natural skin pores, unretouched editorial skin` |
| **Ánh mắt vô hồn, đờ đẫn** | Thiếu nguồn sáng phản chiếu (catchlight) | Thêm `crisp catchlights in eyes, slight confident squinch` |
| **Cổ áo sơ mi/cà vạt bị méo** | Mô tả trang phục mơ hồ | Ghi rõ `crisp symmetrical collar, tailored wool lapel` |
| **Khuôn mặt bị biến dạng góc rộng** | Không khóa tiêu cự chân dung | Bắt buộc chèn `shot on 85mm f/1.8 prime lens` |
| **Nền văn phòng giả tạo, sai tỷ lệ** | Hậu cảnh quá rõ nét | Thêm `shallow depth of field, creamy bokeh background` |
| **Răng trắng đều giả tạo** | Yêu cầu cười hở răng quá lớn | Chuyển sang `subtle closed-lip micro-smile` |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Hồ sơ thiết lập nhiếp ảnh:** Tiêu cự, góc máy, sơ đồ ánh sáng và trang phục đề xuất theo ngành nghề của người dùng.
2. **Prompt Chính (Executive Studio):** Prompt đầy đủ chi tiết ánh sáng, chất liệu vải, kết cấu da và hậu cảnh.
3. **Prompt Biến thể (Environmental Office):** Phiên bản chụp tự nhiên tại văn phòng hiện đại với ánh sáng cửa sổ dịu.
4. **Negative Prompt chống giả tạo:** Tập trung loại bỏ da nhựa, răng giả đều tăm tắp, cổ áo méo và ánh mắt thiếu catchlight.
5. **Gợi ý xuất ảnh & Kiểm tra:** Kích thước khuyên dùng cho LinkedIn (`800x800 px` hoặc `4:5`), cách kiểm tra độ tự nhiên trước khi đăng.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **Thông số ống kính rõ ràng:** Có mô tả framing đầu-vai và hiệu ứng tiêu cự `85mm` (không méo mặt).
- [ ] **Ánh sáng có chủ đích:** Nêu rõ kiểu ánh sáng (Rembrandt / Butterfly / Soft Studio) và vị trí catchlight trong mắt.
- [ ] **Không bị "plastic skin":** Prompt có từ khóa giữ lỗ chân lông/nếp nhăn tự nhiên; Negative Prompt chặn `over-smoothed, airbrushed, CGI`.
- [ ] **Phù hợp ngữ cảnh doanh nghiệp:** Trang phục vừa vặn, phông nền trung tính không gây xao nhãng; đối chiếu mẫu tại [references/templates.md](./references/templates.md).

### Tham số công cụ & Xuất ảnh (Export & Tooling Specs)
- **Tỷ lệ chuẩn:** `4:5` (`1080x1350 px`) cho bài đăng LinkedIn/hồ sơ PR, `1:1` (`800x800 px` trở lên) cho ảnh đại diện CV và LinkedIn.
- **Midjourney / Flux:** Dùng `--style raw` (tránh hiệu ứng quá bóng bẩy), `--cref` giữ nhận diện với trọng số `0.75-0.85`.
- **Kiểm tra hậu kỳ:** Phóng to 100% vùng mắt, răng và cổ áo để đảm bảo không có lỗi đối xứng hoặc chi tiết thừa.
- **Màu sắc:** Xuất profile màu `sRGB` để không bị xỉn màu da khi tải lên trình duyệt web và ứng dụng di động.
- **Đồng bộ đội ngũ:** Khi tạo ảnh cho nhiều thành viên công ty, giữ cố định 1 phông nền (`warm-gray` hoặc `slate-gray`) và 1 sơ đồ ánh sáng (`Soft Studio`) để trang "Đội ngũ" đồng nhất.
- **Cập nhật định kỳ:** Nên làm mới ảnh headshot mỗi 1-2 năm hoặc khi thay đổi kiểu tóc/kính mắt đáng kể để giữ tính nhận diện thực tế khi gặp đối tác.
- **Kính cận:** Nếu đeo kính, tránh góc đèn thẳng mặt gây lóa tròng; đặt đèn chếch 30-45° và ghi rõ `anti-reflective glasses, clear eyes visible`.
- **Tóc & Râu:** Mô tả gọn gàng (`neat groomed beard, stray hairs tamed`) để tổng thể chuyên nghiệp mà vẫn tự nhiên.
- **Tương thích nền tối/sáng:** Nếu dùng cho slide thuyết trình nền tối, ưu tiên phông xám than và ánh sáng viền vai rõ để chủ thể không bị chìm.
