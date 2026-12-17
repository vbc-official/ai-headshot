import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-headshot",
  "title": "AI Headshot - Create professional business portrait headshots | Tạo ảnh chân dung cho hồ sơ nghề nghiệp",
  "description": "Create professional business portrait headshots. Tạo ảnh chân dung cho hồ sơ nghề nghiệp. Target: Executives / Doanh nhân.",
  "prompts": [
    "Doanh nhân, quản lý, chuyên gia hoặc ứng viên cần ảnh chân dung chuyên nghiệp cho LinkedIn, CV, hồ sơ diễn giả, bài PR",
    "Người dùng chỉ có ảnh chụp đời thường/du lịch và muốn chuyển đổi bối cảnh, ánh sáng, trang phục sang chuẩn studio doanh nghiệp",
    "Người dùng cần xử lý lỗi ảnh AI thường gặp: da láng mịn như nhựa (plastic skin), ánh mắt vô hồn, cổ áo lệch hoặc phông nền giả tạo"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
