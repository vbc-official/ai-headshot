#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
