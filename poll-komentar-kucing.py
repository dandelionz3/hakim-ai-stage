import json, subprocess, os
os.chdir(os.path.expanduser('~/workspace/fb-live-stage-pages'))
seen=set()
try: seen=set(json.load(open('seen-comments-kucing.json')))
except Exception: pass
r=subprocess.run(['/opt/hatch/bin/facebook-cli','post','comments','read','--post-id',__import__('os').environ.get('FB_VIDEO_ID','1656846483152485'),'--limit','20'],capture_output=True,text=True,timeout=40)
data=json.loads(r.stdout)
items=data.get('comments') or data.get('data') or []
if isinstance(items,dict): items=items.get('data') or []
new=[]
for c in items:
    cid=str(c.get('id') or c.get('comment_id') or '')
    if not cid or cid in seen: continue
    seen.add(cid)
    name=(c.get('author') or {}).get('name') or c.get('author_name') or (c.get('from') or {}).get('name') or 'Penonton'
    text=c.get('text') or c.get('message') or ''
    avatar=((c.get('author') or {}).get('profile_picture') or (c.get('from') or {}).get('profile_picture') or c.get('author_avatar') or '')
    if isinstance(avatar,dict): avatar=avatar.get('url') or ''
    if text: new.append({"id":cid,"kind":"comment","name":name,"text":text,"avatarUrl":avatar})
if new:
    ev=json.load(open('events-kucing.json'))
    if isinstance(ev,dict): ev=ev.get('events') or []
    ev.extend(new); ev=ev[-50:]
    json.dump(ev,open('events-kucing.json','w'))
    json.dump(list(seen),open('seen-comments-kucing.json','w'))
    subprocess.run(['git','add','events-kucing.json'],check=False)
    subprocess.run(['git','commit','-qm','komentar live'],check=False)
    subprocess.run(['git','push','-q'],check=False)
print('baru',len(new))
