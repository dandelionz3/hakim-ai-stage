#!/usr/bin/env python3
"""Buat mp3 jawaban Rina (tiny-voca-id, suara perempuan) untuk event komentar.

Pakai:
    python3 buat-suara-jawaban.py "Teks jawaban Rina" nama-file.mp3

Hasil: suara-jawaban/nama-file.mp3 (stereo 48 kHz), URL audioUrl dicetak
di baris terakhir. Sesudah itu commit+push file mp3-nya, baru event
komentar dipush dengan field audioUrl=<URL itu> dan answerText=<teks
yang sama persis>. Nama file unik per jawaban (raw GitHub cache 5 menit).
Catatan: jsDelivr @main menolak file baru repo ini (ukuran repo >50 MB,
403 terverifikasi 29 Des 2026); jsDelivr @<hash-commit> jalan, raw
GitHub juga jalan dan itu yang dicetak skrip ini.
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

DIR = Path(__file__).resolve().parent
KELUAR = DIR / "suara-jawaban"
VENV_PY = Path.home() / "workspace/tools/tiny-voca-id/.venv/bin/python"
DIR_TINY = Path.home() / "workspace/tools/tiny-voca-id"
BASIS_URL = "https://raw.githubusercontent.com/dandelionz3/hakim-ai-stage/main/suara-jawaban/"


def nama_aman(raw: str) -> str:
    nama = Path(raw).name.strip().lower()
    nama = re.sub(r"[^a-z0-9._-]+", "-", nama).strip("-.")
    if not nama:
        raise SystemExit("nama file kosong")
    if not nama.endswith(".mp3"):
        nama += ".mp3"
    return nama


def main() -> int:
    if len(sys.argv) < 3:
        print(__doc__.strip(), file=sys.stderr)
        return 2
    teks = " ".join(sys.argv[1:-1]).strip() if len(sys.argv) > 3 else sys.argv[1].strip()
    nama = nama_aman(sys.argv[-1])
    if not teks:
        print("teks jawaban kosong", file=sys.stderr)
        return 2
    if len(teks) > 220:
        print(f"peringatan: teks {len(teks)} karakter, jawaban live sebaiknya "
              "di bawah 220 karakter biar tidak kelamaan", file=sys.stderr)
    if not VENV_PY.exists():
        print(f"tiny-voca-id tidak ketemu di {VENV_PY}", file=sys.stderr)
        return 1
    KELUAR.mkdir(exist_ok=True)
    tujuan = KELUAR / nama
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "jawaban.wav"
        kode = (
            "import sys\n"
            "from tiny_voca_id import Suara\n"
            "Suara().simpan(sys.argv[1], sys.argv[2], oleh='perempuan')\n"
        )
        env = {**os.environ, "ORT_DISABLE_TELEMETRY": "1"}
        subprocess.run([str(VENV_PY), "-c", kode, teks, str(wav)],
                       cwd=DIR_TINY, env=env, check=True)
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(wav),
             "-ac", "2", "-ar", "48000", "-codec:a", "libmp3lame", "-q:a", "2",
             str(tujuan)],
            check=True)
    dur = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(tujuan)],
        capture_output=True, text=True).stdout.strip()
    print(f"jadi: {tujuan} ({dur} detik, stereo 48 kHz)")
    print(BASIS_URL + nama)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
