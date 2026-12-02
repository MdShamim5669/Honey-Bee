"""Download free-licensed photos from Wikimedia Commons -> public/images/*.webp + CREDITS.md.
Run: python3 scripts/fetch_images.py   (needs internet + Pillow)"""
import json, urllib.request, urllib.parse, io, os, re
from PIL import Image
UA={"User-Agent":"HoneyLabSite/1.0 (ai-agent@users.noreply.github.com)"}
OUT="public/images"; os.makedirs(OUT,exist_ok=True)
JOBS={ # name: (search query, how many, width)
 "meadow":("bee pollinating flower meadow",1,1920),
 "about":("beekeeper hive frames honeycomb",1,1400),
 "jar":("honey jar",4,900),
 "comb":("honeycomb close up",1,900),
 "dipper":("honey dipper",1,900),
 "gallery":("honey bee",4,1000),
 "hive":("beehives field",2,1000),
 "tea":("lemon tea honey",1,900),
 "salmon":("glazed salmon",1,900),
 "cookies":("oatmeal cookies",1,900),
 "flower":("wildflower meadow pink",1,1000),
 "beeswax":("beeswax candles",1,800),
}
def api(params):
  q="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(params)
  return json.load(urllib.request.urlopen(urllib.request.Request(q,headers=UA),timeout=30))
credits=[]
for name,(query,n,w) in JOBS.items():
  r=api({"action":"query","format":"json","generator":"search","gsrsearch":"filetype:bitmap "+query,"gsrnamespace":6,"gsrlimit":25,
         "prop":"imageinfo","iiprop":"url|size|extmetadata|mime","iiurlwidth":w})
  pages=sorted(r.get("query",{}).get("pages",{}).values(),key=lambda p:p.get("index",99))
  got=0
  for p in pages:
    ii=p["imageinfo"][0]
    if ii["mime"] not in("image/jpeg","image/png") or ii["width"]<w: continue
    if ii["width"]/ii["height"]>2.2 or ii["height"]/ii["width"]>1.6: continue
    try:
      data=urllib.request.urlopen(urllib.request.Request(ii["thumburl"],headers=UA),timeout=60).read()
      im=Image.open(io.BytesIO(data)).convert("RGB")
    except Exception as e: print("skip",e); continue
    got+=1; fn=f"{name}-{got}.webp" if n>1 else f"{name}.webp"
    im.save(f"{OUT}/{fn}","WEBP",quality=78)
    md=ii.get("extmetadata",{}); art=re.sub("<[^>]+>","",md.get("Artist",{}).get("value","?")).strip()
    lic=md.get("LicenseShortName",{}).get("value","?")
    credits.append(f"- {fn} ({im.size[0]}x{im.size[1]}): {p['title']} — {art} — {lic} — {ii['descriptionurl']}")
    print(fn,im.size,p["title"])
    if got>=n: break
open(f"{OUT}/CREDITS.md","w").write("# Image credits (Wikimedia Commons)\n\n"+"\n".join(credits)+"\n")
