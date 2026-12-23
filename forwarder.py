import json, subprocess, time, os
os.chdir(os.path.expanduser('~/workspace/fb-live-stage-pages'))
seen=set()
try: seen=set(json.load(open('seen-comments.json')))
except: pass
while True:
    try:
        r=subprocess.run(['/opt/hatch/bin/facebook-cli','post','comments','read','--post-id','1178242601592403','--limit','20'],capture_output=True,text=True,timeout=40)
        data=json.loads(r.stdout)
        items=data.get('comments') or data.get('data') or []
        if isinstance(items,dict): items=items.get('data') or []
        new=[]
        for c in items:
            cid=str(c.get('id') or c.get('comment_id') or '')
            if not cid or cid in seen: continue
            seen.add(cid)
            name=(c.get('author') or {}).get('name') or c.get('author_name') or c.get('from',{}).get('name') or 'Penonton'
            text=c.get('text') or c.get('message') or ''
            if text: new.append({"id":cid,"kind":"comment","name":name,"text":text})
        if new:
            ev=json.load(open('events.json'))
            if isinstance(ev,dict): ev=ev.get('events') or []
            ev.extend(new); ev=ev[-50:]
            json.dump(ev,open('events.json','w'))
            json.dump(list(seen),open('seen-comments.json','w'))
            subprocess.run(['git','add','events.json'],check=False)
            subprocess.run(['git','commit','-qm','komentar live'],check=False)
            subprocess.run(['git','push','-q'],check=False)
    except Exception as e:
        print('err',e,flush=True)
    time.sleep(20)
