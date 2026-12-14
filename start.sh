#!/bin/bash
# ===================================================================
# LayoutTrans AI — Launcher Script (Giữ cố định cổng 3333 để bảo toàn Kệ sách & Cài đặt)
# ===================================================================

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

PORT=3333

# Nếu cổng 3333 đang chạy sẵn server này rồi thì chỉ cần mở trình duyệt luôn!
if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "✅ LayoutTrans AI đang chạy sẵn tại http://localhost:$PORT"
  open "http://localhost:$PORT"
  exit 0
fi

echo "=========================================================="
echo "🚀 Đang khởi động LayoutTrans AI (Kệ sách & Dịch PDF)..."
echo "📍 Mở trình duyệt tại: http://localhost:$PORT"
echo "💡 Giữ nguyên cổng 3333 để toàn bộ Kệ sách, Cache & Cài đặt luôn được giữ nguyên."
echo "=========================================================="

# Tự động mở trình duyệt sau 0.8 giây
(sleep 0.8 && open "http://localhost:$PORT") &

# Chạy KVexis Studio Server (hỗ trợ cả PDF, PPT & PPTX) bằng Python chuẩn trên macOS
python3 server.py "$PORT"
