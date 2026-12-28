#!/usr/bin/env python3
"""Poll komentar live Facebook -> events-skincare.json -> git push.

Halaman panggung-skincare-fb.html mengambil file itu dari GitHub Pages
tiap ~3,5 detik. Komentar baru jadi event kind=comment dengan id
monoton; dedupe per id komentar FB (seen-comments-skincare.json).

Pakai (sesudah live FB jalan, id video/post dari Live Producer):
  python3 poll-komentar-skincare.py <VIDEO_ID>            # sekali
  python3 poll-komentar-skincare.py <VIDEO_ID> --loop 20  # tiap 20 dtk
Uji tanpa live asli:
  python3 poll-komentar-skincare.py --fixture contoh.json --no-push

Catatan jujur: Facebook tidak memberi event join/gift/follow/share
bernama lewat jalur ini (reaksi hanya ringkasan jumlah), jadi yang
masuk antrean hanya komentar. Halaman tetap menangani kind lain
kalau event-nya disuntik manual.
"""
import json, os, subprocess, sys, time

REPO = os.path.expanduser("~/workspace/fb-live-stage-pages")
EVENTS = os.path.join(REPO, "events-skincare.json")
SEEN = os.path.join(REPO, "seen-comments-skincare.json")


def muat(path, bawaan):
    try:
        return json.load(open(path))
    except Exception:
        return bawaan


def ambil_komentar(video_id, fixture=None):
    if fixture:
        data = json.load(open(fixture))
    else:
        r = subprocess.run(
            ["/opt/hatch/bin/facebook-cli", "post", "comments", "read",
             "--post-id", str(video_id), "--limit", "20"],
            capture_output=True, text=True, timeout=40)
        data = json.loads(r.stdout)
    items = data.get("comments") or data.get("data") or []
    if isinstance(items, dict):
        items = items.get("data") or []
    return items


def sekali(video_id, fixture=None, push=True):
    seen = set(muat(SEEN, []))
    events = muat(EVENTS, [])
    if isinstance(events, dict):
        events = events.get("events") or []
    next_id = max([int(e.get("id", 0)) for e in events], default=0) + 1
    baru = []
    for c in ambil_komentar(video_id, fixture):
        cid = str(c.get("id") or c.get("comment_id") or "")
        if not cid or cid in seen:
            continue
        seen.add(cid)
        author = c.get("author") or c.get("from") or {}
        name = author.get("name") or c.get("author_name") or "Penonton"
        text = (c.get("text") or c.get("message") or "").strip()
        avatar = author.get("profile_picture") or c.get("author_avatar") or ""
        if isinstance(avatar, dict):
            avatar = avatar.get("url") or ""
        if not text:
            continue
        baru.append({
            "id": next_id, "kind": "comment", "name": name,
            "userKey": str(author.get("id") or name), "text": text,
            "gift": "", "avatarUrl": avatar,
            "createdAt": int(time.time() * 1000),
        })
        next_id += 1
    if baru:
        events = (events + baru)[-100:]
        json.dump(events, open(EVENTS, "w"))
        json.dump(sorted(seen)[-500:], open(SEEN, "w"))
        if push:
            subprocess.run(["git", "-C", REPO, "add", "events-skincare.json"],
                           check=False)
            subprocess.run(["git", "-C", REPO, "commit", "-qm",
                            "komentar live skincare"], check=False)
            p = subprocess.run(["git", "-C", REPO, "push", "-q"],
                               capture_output=True, text=True)
            if p.returncode != 0:  # repo maju duluan: rebase lalu coba lagi
                subprocess.run(["git", "-C", REPO, "pull", "--rebase", "-q"],
                               check=False)
                subprocess.run(["git", "-C", REPO, "push", "-q"], check=False)
    print("baru", len(baru), flush=True)
    return len(baru)


if __name__ == "__main__":
    args = sys.argv[1:]
    fixture = None
    loop = 0
    push = True
    posisi = []
    i = 0
    while i < len(args):
        if args[i] == "--fixture":
            fixture = args[i + 1]; i += 2
        elif args[i] == "--loop":
            loop = int(args[i + 1]); i += 2
        elif args[i] == "--no-push":
            push = False; i += 1
        else:
            posisi.append(args[i]); i += 1
    video_id = posisi[0] if posisi else os.environ.get("FB_VIDEO_ID", "")
    if not video_id and not fixture:
        sys.exit("butuh VIDEO_ID live FB (argumen) atau --fixture")
    if loop:
        while True:
            try:
                sekali(video_id, fixture, push)
            except Exception as e:
                print("poll gagal:", e, flush=True)
            time.sleep(loop)
    else:
        sekali(video_id, fixture, push)
