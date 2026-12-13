(() => {
"use strict";
const duration = 600000;
const criteria = [
  ["Nội dung câu trả lời chính", 40, "Nêu đúng luận điểm, giải thích cơ chế và dùng dẫn chứng phù hợp."],
  ["Phân tích vấn đề mở rộng", 30, "Đi thẳng vào trọng tâm, rồi giải thích hoặc minh họa."],
  ["Cách trình bày và dẫn dắt", 20, "Mở đầu có luận điểm, các ý nối với nhau, kết luận gọn."],
  ["Giao tiếp và ứng biến", 10, "Diễn đạt rõ, xử lý tình huống bất ngờ và quản lý thời gian."]
];
const validScore = n => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 10;
function score(values) {
  if (!Array.isArray(values) || values.length !== criteria.length || !values.every(validScore)) return null;
  return Math.round(criteria.reduce((sum, [, weight], i) => sum + values[i] * weight, 0) / 10) / 10;
}
function normalize(log) {
  if (!Array.isArray(log)) return [];
  return log.filter(entry => entry && Number.isInteger(entry.n) && entry.n >= 1 && entry.n <= 10 &&
    Number.isFinite(entry.at) && entry.at > 0 && entry.at < 8640000000000000 &&
    Number.isInteger(entry.seconds) && entry.seconds >= 0 && entry.seconds <= duration / 1000 &&
    score(entry.values) !== null).slice(0, 20);
}
function clock(now = Date.now) {
  let left = duration, end = null, finished = false;
  const remaining = () => end === null ? left : Math.max(0, end - now());
  return {
    remaining,
    secondsUsed: () => Math.floor((duration - remaining()) / 1000),
    running: () => end !== null && remaining() > 0,
    start() { if (!finished && end === null && left > 0) end = now() + left; },
    pause() { left = remaining(); end = null; },
    finish() { left = remaining(); end = null; finished = true; },
  };
}
window.QHEXAM = Object.freeze({duration, criteria, score, normalize, clock, key:"qhgcnl_oral_log_v1"});
})();
