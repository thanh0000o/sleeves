import json, os, random
HERE=os.path.dirname(os.path.abspath(__file__))
from playwright.sync_api import sync_playwright
script=open(os.path.join(HERE,'../closet-digger.user.js')).read()
random.seed(4)
real=["FFF - FR028 **Near Mint**","Manix Hardcore Junglism 12\"","Nebula II Seance vinyl","Aphex Twin - Selected Ambient Works 85-92 2LP","Aphex Twin Syro vinyl","Cd Goldie Timeless","Foul Play Suspected cd","2 Bad Mice Bombscare 12\"","Moving Shadow 98.1 compilatie cd","Björk – Homogenic CD","Omni Trio The Deepest Cut vol 1","Massive Attack Mezzanine cd","Massive Attack Blue Lines cd"]
fill=["Phil Collins But Seriously cd","Zwarte jurk Zara","Marco Borsato De Bestemming","Lot van 50 cd's","Nirvana t-shirt maat L","Clouseau Adrenaline cd","Harry Potter boek","K3 Alle kleuren cd","Enya Watermark lp","Simply Red Stars cd"]
items=[]
for i in range(180):
    t=real[(i//9)%13] if i%9==4 else random.choice(fill)
    items.append((8000000+i,t,f"€{random.randint(2,25)},00"))
page_html="""<!doctype html><html lang=nl><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0;font-family:sans-serif}header{height:60px;border-bottom:1px solid #ddd}.feed-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:16px;padding:16px;max-width:1200px;margin:auto}.box{position:relative}.ph{aspect-ratio:3/4;background:#dfe3e2}.box a{position:absolute;inset:0}</style><body><header></header><div id=c><h2>180 artikelen</h2><div class=feed-grid></div><div id=s style=height:1px></div></div>
<script>const I=%s;let n=0;window.loads=0;const g=document.querySelector('.feed-grid');
function more(){window.loads++;for(const [id,t,p] of I.slice(n,n+20)){const d=document.createElement('div');d.className='HmDNda_feed-grid__item';d.dataset.testid='grid-item';const b=document.createElement('div');b.className='box';b.innerHTML='<div class=ph></div><p>Very good</p><p></p>';b.children[2].textContent=p;const a=document.createElement('a');a.href='/items/'+id;const full=t+', staat: Heel goed, '+p+', €9,99 inclusief Kopersbescherming';a.setAttribute('aria-labelledby','L'+id);a.innerHTML='<span hidden></span><div aria-hidden=true></div>';a.children[0].id='L'+id;a.children[0].textContent=full;a.children[1].title=full;b.children[1].dataset.testid='product-item-id-'+id+'--description-title';b.children[1].textContent=t;a.dataset.testid='product-item-id-'+id+'--overlay-link';b.append(a);d.append(b);g.append(d)}n+=20}
more();new IntersectionObserver(e=>{if(e[0].isIntersecting&&n<I.length)more()}).observe(document.getElementById('s'));</script>"""%json.dumps(items)
def bi(i,a,t,l,s,st=0): return {"rating":st,"basic_information":{"id":i,"master_id":i+500,"artists":[{"name":x} for x in a],"title":t,"styles":s,"labels":[{"id":k,"name":n} for k,n in l]}}
W=[bi(1,["Aphex Twin"],"Selected Ambient Works 85-92",[(1,"R&S Records")],["Ambient","Techno"]),bi(2,["Foul Play (2)"],"Suspected",[(2,"Moving Shadow")],["Jungle","Hardcore"]),bi(3,["Omni Trio"],"The Deepest Cut Vol 1",[(2,"Moving Shadow")],["Jungle","Drum n Bass"])]
C=[bi(4,["Goldie"],"Timeless",[(3,"FFRR")],["Jungle","Drum n Bass"],5),bi(5,["Massive Attack"],"Mezzanine",[(4,"Virgin")],["Trip Hop"]),bi(6,["Björk"],"Début",[(5,"One Little Indian")],["Downtempo"]),bi(7,["Acen"],"Trip II The Moon",[(6,"Production House")],["Hardcore","Breakbeat"],5)]
api={"/users/testuser/wants":("wants",W),"/users/testuser/collection/folders/0/releases":("releases",C),"/labels/2/releases":("releases",[{"artist":"2 Bad Mice"},{"artist":"Omni Trio"},{"artist":"Various"}])}
def sr(i,t,s,l): return {"id":i,"title":t,"style":s,"label":l,"year":"1992","master_id":i,"uri":"/release/%d"%i}
DB=[sr(909,"FFF - FR028",["Breakcore","Jungle"],["Future Retro London"]),sr(905,"Aphex Twin - Syro",["IDM"],["Warp Records"]),sr(906,"Björk - Homogenic",["Downtempo"],["One Little Indian"]),sr(907,"Massive Attack - Blue Lines",["Trip Hop"],["Wild Bunch Records"]),sr(908,"2 Bad Mice - Bombscare",["Hardcore"],["Moving Shadow"]),sr(900,"Manix - Hardcore Junglism",["Hardcore","Breakbeat"],["Reinforced Records"]),sr(901,"Nebula II - Seance",["Hardcore","Breakbeat"],["Reinforced Records"]),sr(902,"Phil Collins - ...But Seriously",["Pop Rock"],["WEA"]),sr(903,"Enya - Watermark",["New Age"],["WEA"]),sr(904,"Simply Red - Stars",["Soul","Pop Rock"],["EastWest"])]
gm="""window.__calls=[];const API=%s,DB=%s;
window.GM={getValue:async(k,d)=>{const v=localStorage.getItem('gm_'+k);return v==null?d:JSON.parse(v)},setValue:async(k,v)=>localStorage.setItem('gm_'+k,JSON.stringify(v)),
xmlHttpRequest:o=>{const u=new URL(o.url);window.__calls.push({path:u.pathname,q:u.searchParams.get('q')||('artist: '+u.searchParams.get('artist')),t:Date.now()});const R=(st,b)=>setTimeout(()=>o.onload({status:st,responseText:JSON.stringify(b)}),30);
if(o.headers.Authorization!=='Discogs token=goed'&&o.headers.Authorization!=='Discogs token=leeg'){R(401,{});return Promise.resolve()}
if(u.pathname==='/oauth/identity') R(200,{username:o.headers.Authorization.endsWith('leeg')?'leegman':'testuser'});
else if(u.pathname.startsWith('/users/leegman')) R(200,{pagination:{pages:1,items:0},wants:[],releases:[]});
else if(u.pathname==='/database/search'){const w=(u.searchParams.get('q')||u.searchParams.get('artist')||'').toLowerCase().split(' ');R(200,{results:DB.filter(x=>w.filter(t=>x.title.toLowerCase().includes(t)).length>=2)})}
else {const u2=API[u.pathname]; u2?R(200,{pagination:{pages:1,items:u2[1].length},[u2[0]]:u2[1]}):R(404,{})} return Promise.resolve()}};"""%(json.dumps(api),json.dumps(DB))
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,vp in [("desktop",dict(width=1280,height=860)),("phone",dict(width=390,height=844))]:
        cx=b.new_context(viewport=vp,device_scale_factor=1.5,is_mobile=name=="phone",has_touch=name=="phone")
        pg=cx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        cx.route("**/*",lambda r:r.fulfill(content_type="text/html; charset=utf-8",body=page_html,headers={"Content-Security-Policy":"style-src 'self' 'unsafe-inline'"}) if r.request.resource_type=="document" else r.abort())
        pg.goto("https://www.vinted.be/member/123-platenman"); pg.evaluate(gm); pg.evaluate("(s)=>{(0,eval)(s)}",script); pg.wait_for_timeout(500)
        if name=="phone": pg.locator(".pill").click()
        print(name,'|',pg.locator(".load").inner_text()+" / "+pg.locator(".count").inner_text(),'| help text:',pg.locator(".list").inner_text()[:80])
        before=pg.evaluate("loads")
        pg.locator("input[type=search]").fill("aphex"); pg.wait_for_timeout(900)
        print(' search aphex:',pg.locator(".load").inner_text()+" / "+pg.locator(".count").inner_text(),'| extra loads caused by filter:',pg.evaluate("loads")-before)
        pg.keyboard.press("Enter"); pg.wait_for_timeout(700)
        pg.locator("input[type=search]").fill("")
        pg.get_by_text("Instellen",exact=True).click()
        pg.screenshot(path=f"{HERE}/{name}_settings.png")
        for tok in ("fout","leeg"):
            pg.locator("#t").fill(tok); pg.locator(".main").click(); pg.wait_for_timeout(4200); print(" token",tok,":",pg.locator(".msg").inner_text())
        pg.get_by_text("Wijzigen",exact=True).click(); pg.locator("#t").fill("goed"); pg.locator(".main").click(); pg.wait_for_timeout(6500); print(' ok:',pg.locator(".linked").inner_text().replace("\n"," | "))
        pg.locator("#f_own").fill("Clouseau"); pg.keyboard.press("Enter"); pg.locator("#f_own").fill("Weg ermee"); pg.keyboard.press("Enter")
        pg.locator("#f_like").fill("Breakbeat, Breakcore, Hardcore"); pg.keyboard.press("Enter"); pg.get_by_label("Weg ermee verwijderen").click()
        print(" labels:",[x.inner_text().replace("\n","") for x in pg.locator(".tag").all()]); pg.wait_for_timeout(200); pg.screenshot(path=f"{HERE}/{name}_ready.png")
        c=pg.evaluate("__calls"); print(' shortest gap ms:',min(c[i+1]['t']-c[i]['t'] for i in range(len(c)-1)))
        pg.get_by_text("Terug",exact=True).click()
        for _ in range(8): pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(350)
        pg.evaluate("window.scrollTo(0,300)"); pg.wait_for_timeout(300); pg.screenshot(path=f"{HERE}/{name}_busy.png"); print(" status:",pg.locator(".scan").inner_text().replace("\n"," | "))
        pg.wait_for_function("document.querySelector('#closet-digger').shadowRoot.querySelector('.scan').hidden",timeout=60000)
        q=[x['q'] for x in pg.evaluate("__calls") if x['path']=='/database/search']; print(" lookups:",len(q),"unique:",len(set(q)),sorted(set(q)))
        print(' after scrolling:',pg.locator(".load").inner_text()+" / "+pg.locator(".count").inner_text(),'|',[x.inner_text() for x in pg.locator(".chip").all()])
        print(' footer:',pg.locator(".foot").inner_text())
        pg.screenshot(path=f"{HERE}/{name}_tips.png")
        links=pg.evaluate("[...document.querySelector('#closet-digger').shadowRoot.querySelectorAll('.row')].map(r=>r.querySelector('.t').textContent+' => '+[...r.querySelectorAll('.side a')].slice(1).map(a=>a.textContent+' '+a.href))"); print(*sorted(set('   '+l for l in links)),sep="\n")
        pg.locator(".chip").nth(3).click(); pg.locator(".step").nth(1).click(); pg.wait_for_timeout(1200)
        pg.screenshot(path=f"{HERE}/{name}_filter.png")
        # leave the seller page and open another seller without reloading
        pg.evaluate("history.pushState({},'','/catalog')"); pg.wait_for_timeout(900); print(' panel on catalogue:',pg.locator("#closet-digger").count())
        pg.evaluate("history.pushState({},'','/member/456-x')"); pg.wait_for_timeout(1000); print(' panel back:',pg.locator("#closet-digger").count())
        pg.get_by_text("Instellen",exact=True).click()
        for L in ("en","de","fr","nl"):
            pg.locator(f".langs [data-l={L}]").click(); pg.wait_for_timeout(250)
            if L!="nl": pg.screenshot(path=f"{HERE}/{name}_{L}_set.png")
            pg.locator(".head button").nth(0).click(); pg.wait_for_timeout(250)
            print("  ",L,"|",pg.locator(".load").inner_text()+" / "+pg.locator(".count").inner_text(),"|",[x.inner_text() for x in pg.locator(".chip").all()],"|",pg.locator(".y").first.inner_text())
            if L!="nl": pg.screenshot(path=f"{HERE}/{name}_{L}.png")
            pg.locator(".head button").nth(0).click()
        n0=len(pg.evaluate("__calls")); pg.reload(); pg.evaluate(gm); pg.evaluate("(s)=>{(0,eval)(s)}",script); pg.wait_for_timeout(2500); print(" new requests after reload:",len(pg.evaluate("__calls")))
        ov=pg.evaluate("document.documentElement.scrollWidth-innerWidth"); print(' overflow:',ov,'errors:',errs)
        cx.close()
    b.close()
