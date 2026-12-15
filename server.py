#!/usr/bin/env python3
"""
KVexis Local Studio Server (Zero external dependencies)
- Serves static web app on 127.0.0.1:3333 (preserving IndexedDB / localStorage origin)
- Provides native macOS .ppt / .pptx -> high-fidelity vector/transparent PDF conversion
  via QuickLook (qlmanage) + Poppler (pdftocairo) + Headless Chromium/Chrome/Brave/Edge.
"""

import glob
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))

SYMBOL_PUA_MAP = {
    0xF020: " ", 0xF022: "∀", 0xF024: "∃", 0xF027: "∋", 0xF02A: "∗", 0xF02B: "+",
    0xF02D: "−", 0xF02F: "/", 0xF03C: "<", 0xF03D: "=", 0xF03E: ">", 0xF040: "≅",
    0xF044: "Δ", 0xF051: "Θ", 0xF053: "Σ", 0xF057: "Ω", 0xF061: "α", 0xF062: "β",
    0xF063: "χ", 0xF064: "δ", 0xF065: "ε", 0xF066: "φ", 0xF067: "γ", 0xF068: "η",
    0xF06B: "κ", 0xF06C: "λ", 0xF06D: "μ", 0xF06E: "ν", 0xF070: "π", 0xF071: "θ",
    0xF072: "ρ", 0xF073: "σ", 0xF074: "τ", 0xF077: "ω", 0xF0A3: "≤", 0xF0A5: "∞",
    0xF0AB: "↔", 0xF0AC: "←", 0xF0AD: "↑", 0xF0AE: "→", 0xF0AF: "↓", 0xF0B1: "±",
    0xF0B2: "″", 0xF0B3: "≥", 0xF0B4: "×", 0xF0B5: "∝", 0xF0B7: "•", 0xF0B8: "÷",
    0xF0B9: "≠", 0xF0BA: "≡", 0xF0BB: "≈", 0xF0C4: "⊗", 0xF0C5: "⊕", 0xF0C6: "∅",
    0xF0C7: "∩", 0xF0C8: "∪", 0xF0CC: "⊂", 0xF0CD: "⊆", 0xF0CE: "∈", 0xF0CF: "∉",
    0xF0D6: "√", 0xF0D7: "⋅", 0xF0E0: "◊", 0xF0E5: "∑", 0xF0F2: "∫",
}


def find_chromium_binary():
    candidates = [
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "/Applications/Chromium.app/Contents/MacOS/Chromium",
        "/Applications/Arc.app/Contents/MacOS/Arc",
    ]
    for path in candidates:
        if os.path.isfile(path) and os.access(path, os.X_OK):
            return path
    for cmd in ("google-chrome", "chromium", "brave-browser", "msedge"):
        found = shutil.which(cmd)
        if found:
            return found
    return None


def find_soffice_binary():
    candidates = [
        "/Applications/LibreOffice.app/Contents/MacOS/soffice",
        shutil.which("soffice"),
        shutil.which("libreoffice"),
    ]
    for path in candidates:
        if path and os.path.isfile(path) and os.access(path, os.X_OK):
            return path
    return None


def convert_ppt_to_pdf_bytes(file_bytes: bytes, original_name: str) -> bytes:
    ext = os.path.splitext(original_name)[1].lower()
    if ext not in (".ppt", ".pptx"):
        raise ValueError(f"Định dạng {ext} không phải file PowerPoint (.ppt / .pptx).")

    with tempfile.TemporaryDirectory(prefix="kvexis_ppt_") as tmpdir:
        safe_base = re.sub(r"[^A-Za-z0-9_.-]+", "_", os.path.splitext(original_name)[0]) or "slides"
        in_path = os.path.join(tmpdir, f"{safe_base}{ext}")
        with open(in_path, "wb") as f:
            f.write(file_bytes)

        # Path 1: LibreOffice headless if installed
        soffice = find_soffice_binary()
        if soffice:
            subprocess.run(
                [soffice, "--headless", "--convert-to", "pdf", "--outdir", tmpdir, in_path],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=90,
            )
            lo_pdf = os.path.join(tmpdir, f"{safe_base}.pdf")
            if os.path.isfile(lo_pdf) and os.path.getsize(lo_pdf) > 512:
                with open(lo_pdf, "rb") as f:
                    return f.read()

        # Path 2: Native macOS QuickLook (qlmanage) + Poppler transparent PNGs + Headless Chromium
        qlmanage = shutil.which("qlmanage") or "/usr/bin/qlmanage"
        chromium = find_chromium_binary()
        if not os.path.isfile(qlmanage) or not chromium:
            raise RuntimeError("Cần macOS QuickLook + trình duyệt Chrome/Brave/Edge để chuyển đổi Slide sang PDF.")

        subprocess.run(
            [qlmanage, "-p", "-o", tmpdir, in_path],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=60,
        )

        ql_dirs = glob.glob(os.path.join(tmpdir, "*.qlpreview"))
        if not ql_dirs:
            raise RuntimeError("QuickLook không thể giải mã file Slide này.")
        qdir = ql_dirs[0]
        preview_html = os.path.join(qdir, "Preview.html")
        if not os.path.isfile(preview_html):
            raise RuntimeError("Không tìm thấy bản dựng Preview.html của Slide.")

        pdftocairo = shutil.which("pdftocairo")
        pdftoppm = shutil.which("pdftoppm")
        for pdf_att in glob.glob(os.path.join(qdir, "*.pdf")):
            out_base = pdf_att[:-4] + "_vec"
            if pdftocairo:
                subprocess.run(
                    [pdftocairo, "-png", "-transp", "-r", "220", "-singlefile", pdf_att, out_base],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=20,
                )
            elif pdftoppm:
                subprocess.run(
                    [pdftoppm, "-png", "-r", "220", "-singlefile", pdf_att, out_base],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=20,
                )

        with open(preview_html, encoding="utf-8", errors="ignore") as f:
            html_str = f.read()

        for code, uni in SYMBOL_PUA_MAP.items():
            html_str = html_str.replace(chr(code), uni)

        html_str = re.sub(r'src="([^"]+)\.pdf"', r'src="\1_vec.png"', html_str)

        dim_match = re.search(
            r"div\.slide[^{]*\{\s*width:\s*(\d+)(?:px)?;\s*height:\s*(\d+)(?:px)?;",
            html_str,
        )
        slide_w = int(dim_match.group(1)) if dim_match else 960
        slide_h = int(dim_match.group(2)) if dim_match else 540

        print_css = f"""
<style>
@page {{ size: {slide_w}px {slide_h}px; margin: 0; }}
html, body {{ margin: 0 !important; padding: 0 !important; background: #ffffff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
div.slide {{ margin: 0 !important; box-shadow: none !important; page-break-after: always; break-after: page; width: {slide_w}px !important; height: {slide_h}px !important; overflow: hidden !important; }}
div.slide:last-of-type {{ page-break-after: auto; break-after: auto; }}
div.loading-slide {{ display: none !important; }}
</style>
"""
        if "</head>" in html_str:
            html_str = html_str.replace("</head>", print_css + "</head>", 1)
        else:
            html_str = print_css + html_str

        printable_path = os.path.join(qdir, "Printable.html")
        with open(printable_path, "w", encoding="utf-8") as f:
            f.write(html_str)

        out_pdf = os.path.join(tmpdir, "converted_slides.pdf")
        file_url = pathlib.Path(printable_path).as_uri()
        subprocess.run(
            [
                chromium,
                "--headless",
                "--disable-gpu",
                "--no-sandbox",
                "--no-pdf-header-footer",
                f"--print-to-pdf={out_pdf}",
                file_url,
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=90,
        )

        if not os.path.isfile(out_pdf) or os.path.getsize(out_pdf) < 512:
            raise RuntimeError("Trình duyệt headless không xuất được PDF từ Slide.")

        with open(out_pdf, "rb") as f:
            return f.read()


class KVexisRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def log_message(self, format, *args):
        try:
            super().log_message(format, *args)
        except (BrokenPipeError, OSError):
            pass

    def do_GET(self):
        if self.path.startswith("/api/capabilities"):
            payload = json.dumps({
                "officeConversion": bool(find_soffice_binary() or find_chromium_binary()),
                "formats": [".pdf", ".ppt", ".pptx", ".html"],
            }).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api/convert-office"):
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length <= 0 or length > 160 * 1024 * 1024:
                    raise ValueError("Kích thước file không hợp lệ (tối đa 160 MB).")
                raw_name = urllib.parse.unquote(self.headers.get("X-File-Name", "slides.pptx"))
                body = self.rfile.read(length)
                pdf_bytes = convert_ppt_to_pdf_bytes(body, raw_name)
                self.send_response(200)
                self.send_header("Content-Type", "application/pdf")
                self.send_header("Content-Length", str(len(pdf_bytes)))
                self.end_headers()
                self.wfile.write(pdf_bytes)
            except Exception as err:
                msg = json.dumps({"error": str(err)}).encode("utf-8")
                self.send_response(500)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(msg)))
                self.end_headers()
                self.wfile.write(msg)
            return

        self.send_error(404, "Endpoint not found")


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 3333
    server = ThreadingHTTPServer(("127.0.0.1", port), KVexisRequestHandler)
    print(f"✅ KVexis Studio Server đang chạy tại http://localhost:{port} (Hỗ trợ PDF, PPT, PPTX)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
