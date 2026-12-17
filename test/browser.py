# Tries the whole tool on a copy of Vinted's pages with a pretend Discogs. Nothing here goes online.
# pip install playwright && playwright install chromium, then: python test/browser.py
import json, os, random, re, urllib.parse
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS = os.path.join(HERE, 'shots'); os.makedirs(SHOTS, exist_ok=True)
SCRIPT = open(os.path.join(HERE, '../sleeves.user.js')).read()
random.seed(4)

# --- pretend Vinted -------------------------------------------------------
REAL = ["FFF - FR028 **Near Mint**", "Manix Hardcore Junglism 12\"", "Nebula II Seance vinyl", "Aphex Twin - Selected Ambient Works 85-92 2LP", "Aphex Twin Syro vinyl", "Cd Goldie Timeless", "Foul Play Suspected cd", "2 Bad Mice Bombscare 12\"", "Moving Shadow 98.1 compilatie cd", "Björk – Homogenic CD", "Omni Trio The Deepest Cut vol 1", "Massive Attack Mezzanine cd", "Massive Attack Blue Lines cd"]
FILL = ["Phil Collins But Seriously cd", "Zwarte jurk Zara", "Marco Borsato De Bestemming", "Lot van 50 cd's", "Nirvana t-shirt maat L", "Clouseau Adrenaline cd", "Harry Potter boek", "K3 Alle kleuren cd", "Enya Watermark lp", "Simply Red Stars cd"]
closet = [(8000000 + i, REAL[(i // 9) % 13] if i % 9 == 4 else random.choice(FILL), f"€{random.randint(2, 25)},00", 123, i == 4) for i in range(180)]
SHOP = [("Aphex Twin - Selected Ambient Works 85-92 2LP", 501, 24), ("Aphex Twin Syro vinyl", 501, 18), ("Aphex Twin - Drukqs", 502, 30), ("Aphex Twin poster", 503, 5),
        ("Omni Trio The Deepest Cut vol 1", 501, 22), ("CD Omni Trio Skeleton Keys 1995 Moving Shadow", 504, 9), ("Omni Trio - Byte Size Life", 501, 15.5), ("Omni – Networker", 505, 4),
        ("Foul Play - Suspected", 504, 12), ("FFF - FR028 omni", 506, 8), ("Manix - Hardcore Junglism omni", 506, 11)]
catalog = [(9000000 + i, t, f"€{p:.2f}".replace('.', ','), s, False) for i, (t, s, p) in enumerate(SHOP)]
CSS = "body{margin:0;font-family:sans-serif}header{height:60px;border-bottom:1px solid #ddd}.feed-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:16px;padding:16px;max-width:1200px;margin:auto}.box{position:relative}.ph{aspect-ratio:3/4;background:#dfe3e2}.box a{position:absolute;inset:0}"
JS = """const I=%s;let n=0;window.loads=0;const g=document.querySelector('.feed-grid');
function more(){window.loads++;for(const [id,t,p,u,sold] of I.slice(n,n+%d)){const d=document.createElement('div');d.className='HmDNda_feed-grid__item';d.dataset.testid='grid-item';const b=document.createElement('div');b.className='box';b.innerHTML='<div class=ph></div><p>Very good</p><p></p>';b.children[2].textContent=p;const a=document.createElement('a');a.href='/items/'+id;const full=t+', staat: Heel goed, '+p+', €9,99 inclusief Kopersbescherming';a.setAttribute('aria-labelledby','L'+id);a.innerHTML='<span hidden></span><div aria-hidden=true></div>';a.children[0].id='L'+id;a.children[0].textContent=full;a.children[1].title=full;b.children[1].dataset.testid='product-item-id-'+id+'--description-title';b.children[1].textContent=t;a.dataset.testid='product-item-id-'+id+'--overlay-link';b.append(a);if(sold){const s=document.createElement('div');s.dataset.testid='product-item-id-'+id+'--status-text';s.textContent='Verkocht';b.append(s)}d.append(b);g.append(d)}n+=%d}
more();"""

def html(body, js): return f"<!doctype html><html lang=nl><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><style>{CSS}</style><body><header></header>{body}<script>{js}</script>"

def member(mid):
    items = closet if mid == '123' else [x for x in catalog if str(x[3]) == mid and 'Syro' not in x[1]]
    js = JS % (json.dumps(items), 20, 20) + "new IntersectionObserver(e=>{if(e[0].isIntersecting&&n<I.length)more()}).observe(document.getElementById('s'));"
    return html(f"<h1 data-testid=profile-username>seller_{mid}</h1><h2>{len(items)} artikelen</h2><div class=feed-grid></div><div id=s style=height:1px></div>", js)

def search(q):
    words = q.get('search_text', [''])[0].lower().split(); page = int(q.get('page', ['1'])[0]); size = 4
    found = [x for x in catalog if all(w in x[1].lower() for w in words)]; part = found[(page - 1) * size:page * size]
    link = f"<a data-testid=catalog-pagination--next-page href='/catalog?search_text={urllib.parse.quote(' '.join(words))}&page={page + 1}'>next</a>" if len(found) > page * size else ''
    rows = [{"type": "product", "data": {"productItem": {"id": x[0], "title": x[1], "photos": [{"id": 5}], "user": {"id": x[3], "photo": None}}}} for x in part]
    # page 1: the seller is only in the page source. Page 2: only in the live page, like after a click inside Vinted
    js = JS % (json.dumps([x[:3] + (0, x[4]) for x in part]), 96, 96)
    if page == 1: js = 'window.__f=[1,' + json.dumps(json.dumps({"items": rows}, separators=(",", ":"))) + '];' + js
    else: js += "document.querySelector('[data-testid=grid-item]')['__reactFiber$abc']={return:{memoizedProps:{a:1},return:{memoizedProps:{items:%s}}}};" % json.dumps(rows).replace('"productItem"', '"product"+"Item"').replace('"product"+"Item"', '["product"+"Item"]')
    return html("<h1>Music</h1><div class=feed-grid></div>" + link, js)

def serve(r):
    u = urllib.parse.urlparse(r.request.url)
    if r.request.resource_type != "document": return r.abort()
    m = re.match(r"/member/(\d+)", u.path)
    body = member(m[1]) if m else search(urllib.parse.parse_qs(u.query)) if u.path.startswith('/catalog') else html('<p>home</p>', '')
    r.fulfill(content_type="text/html; charset=utf-8", body=body, headers={"Content-Security-Policy": "style-src 'self' 'unsafe-inline'"})

# --- pretend Discogs ------------------------------------------------------
def bi(i, a, t, l, s, st=0): return {"rating": st, "basic_information": {"id": i, "master_id": i + 500, "artists": [{"name": x} for x in a], "title": t, "styles": s, "labels": [{"id": k, "name": n} for k, n in l]}}
W = [bi(1, ["Aphex Twin"], "Selected Ambient Works 85-92", [(1, "R&S Records")], ["Ambient", "Techno"]), bi(2, ["Foul Play (2)"], "Suspected", [(2, "Moving Shadow")], ["Jungle", "Hardcore"]), bi(3, ["Omni Trio"], "The Deepest Cut Vol 1", [(2, "Moving Shadow")], ["Jungle", "Drum n Bass"]), bi(8, ["Omni Trio"], "Skeleton Keys", [(2, "Moving Shadow")], ["Jungle", "Drum n Bass"])]
C = [bi(4, ["Goldie"], "Timeless", [(3, "FFRR")], ["Jungle", "Drum n Bass"], 5), bi(5, ["Massive Attack"], "Mezzanine", [(4, "Virgin")], ["Trip Hop"]), bi(6, ["Björk"], "Début", [(5, "One Little Indian")], ["Downtempo"]), bi(7, ["Acen"], "Trip II The Moon", [(6, "Production House")], ["Hardcore", "Breakbeat"], 5), bi(9, ["Aphex Twin"], "Drukqs", [(7, "Warp Records")], ["IDM"])]
api = {"/users/testuser/wants": ("wants", W), "/users/testuser/collection/folders/0/releases": ("releases", C), "/labels/2/releases": ("releases", [{"artist": "2 Bad Mice"}, {"artist": "Omni Trio"}, {"artist": "Various"}])}
def sr(i, t, s, l): return {"id": i, "title": t, "style": s, "label": l, "year": "1992", "master_id": i, "uri": "/release/%d" % i}
DB = [sr(909, "FFF - FR028", ["Breakcore", "Jungle"], ["Future Retro London"]), sr(905, "Aphex Twin - Syro", ["IDM"], ["Warp Records"]), sr(906, "Björk - Homogenic", ["Downtempo"], ["One Little Indian"]), sr(907, "Massive Attack - Blue Lines", ["Trip Hop"], ["Wild Bunch Records"]), sr(908, "2 Bad Mice - Bombscare", ["Hardcore"], ["Moving Shadow"]), sr(900, "Manix - Hardcore Junglism", ["Hardcore", "Breakbeat"], ["Reinforced Records"]), sr(901, "Nebula II - Seance", ["Hardcore", "Breakbeat"], ["Reinforced Records"]), sr(902, "Phil Collins - ...But Seriously", ["Pop Rock"], ["WEA"]), sr(903, "Enya - Watermark", ["New Age"], ["WEA"]), sr(904, "Simply Red - Stars", ["Soul", "Pop Rock"], ["EastWest"])]
GM = """window.__calls=[];const API=%s,DB=%s;
window.GM={getValue:async(k,d)=>{const v=localStorage.getItem('gm_'+k);return v==null?d:JSON.parse(v)},setValue:async(k,v)=>localStorage.setItem('gm_'+k,JSON.stringify(v)),
xmlHttpRequest:o=>{const u=new URL(o.url);window.__calls.push({path:u.pathname,q:u.searchParams.get('q')||('artist: '+u.searchParams.get('artist')),t:Date.now()});const R=(st,b)=>setTimeout(()=>o.onload({status:st,responseText:JSON.stringify(b)}),30);
if(o.headers.Authorization!=='Discogs token=goed'&&o.headers.Authorization!=='Discogs token=leeg'){R(401,{});return Promise.resolve()}
if(u.pathname==='/oauth/identity') R(200,{username:o.headers.Authorization.endsWith('leeg')?'leegman':'testuser'});
else if(u.pathname.startsWith('/users/leegman')) R(200,{pagination:{pages:1,items:0},wants:[],releases:[]});
else if(u.pathname==='/database/search'){const w=(u.searchParams.get('q')||u.searchParams.get('artist')||'').toLowerCase().split(' ');R(200,{results:DB.filter(x=>w.filter(t=>x.title.toLowerCase().includes(t)).length>=2)})}
else {const u2=API[u.pathname]; u2?R(200,{pagination:{pages:1,items:u2[1].length},[u2[0]]:u2[1]}):R(404,{})} return Promise.resolve()}};""" % (json.dumps(api), json.dumps(DB))
INIT = GM + "window.__s=%s;if(top===window)document.addEventListener('DOMContentLoaded',()=>{if(location.protocol!=='about:')(0,eval)(window.__s)});" % json.dumps(SCRIPT)

# --- the test -------------------------------------------------------------
bad = []
def check(what, ok, got=''):
    print('  ok  ' if ok else '  BAD ', what, got if not ok else '')
    if not ok: bad.append(what)

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp in [("desktop", dict(width=1280, height=860)), ("phone", dict(width=390, height=844))]:
        print(name)
        cx = b.new_context(viewport=vp, device_scale_factor=1.5, is_mobile=name == "phone", has_touch=name == "phone")
        cx.add_init_script(INIT)
        pg = cx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        cx.route("**/*", serve)
        shot = lambda n: pg.screenshot(path=f"{SHOTS}/{name}_{n}.png")
        tab = lambda n: (pg.locator(f".tabs [data-t={n}]").click(), pg.wait_for_timeout(250))
        txt = lambda s: pg.locator(s).first.inner_text().replace("\n", " | ")
        calls = lambda: pg.evaluate("__calls")

        # 1. start page, not connected yet
        pg.goto("https://www.vinted.be/"); pg.wait_for_timeout(600)
        if name == "phone": check('starts folded on a phone', pg.locator(".pill").is_visible()); pg.locator(".pill").click()
        pg.wait_for_timeout(300); shot('1_start'); check('asks to connect Discogs', 'Verbind eerst' in txt(".view:not([hidden])"), txt(".view:not([hidden])"))
        pg.get_by_role("button", name="Discogs verbinden").click()
        for tok, want in (("fout", "aanvaardt dit token niet"), ("leeg", "nog leeg")):
            pg.locator("#t").fill(tok); pg.locator(".set .main").click(); pg.wait_for_timeout(4200); check('token ' + tok, want in txt(".msg"), txt(".msg"))
        pg.get_by_text("Wijzigen", exact=True).click(); pg.locator("#t").fill("goed"); pg.locator(".set .main").click(); pg.wait_for_timeout(7000)
        check('connected', 'testuser' in txt(".linked"), txt(".linked"))
        pg.locator("#f_own").fill("Weg ermee"); pg.keyboard.press("Enter")
        pg.locator("#f_like").fill("Breakbeat, Breakcore, Hardcore"); pg.keyboard.press("Enter"); pg.get_by_label("Weg ermee verwijderen").click()
        check('tags', [x.inner_text().replace("\n", "") for x in pg.locator(".tag").all()] == ['Breakbeat✕', 'Breakcore✕', 'Hardcore✕']); shot('2_settings')
        c = calls(); check('1.1 s between Discogs requests', min(c[i + 1]['t'] - c[i]['t'] for i in range(len(c) - 1)) >= 1090)

        # 2. work through the wantlist
        tab('find'); shot('3_find')
        check('artist with most wants first', txt(".hero .main") == 'Zoek Omni Trio', txt(".hero .main")); check('progress', '0 van 3 gedaan' in txt(".under"), txt(".under"))
        pg.locator(".hero .main").click(); pg.wait_for_url("**/catalog/**"); pg.wait_for_timeout(1800)
        if name == "phone" and pg.locator(".pill").is_visible(): pg.locator(".pill").click()
        check('opens the music category', pg.url.endswith('/catalog/3036-music?search_text=Omni%20Trio'), pg.url)
        check('next artist ready', txt(".hero .main") == 'Zoek Aphex Twin' and '1 van 3' in txt(".under"), txt(".hero"))
        check('summary of this search', '3 resultaten, 3 voor jou' in txt(".found"), txt(".found")); shot('4_search')
        pg.locator(".found .go").click(); pg.wait_for_timeout(300); shot('5_results')
        check('rows link to the seller', '/member/501' in pg.evaluate("[...document.querySelector('#sleeves-panel').shadowRoot.querySelectorAll('.list a')].map(a=>a.href).join()"))
        check('says how many this seller has', 'Verkoper, 2 voor jou' in txt(".list"), txt(".list"))
        tab('find'); pg.locator(".hero .main").click(); pg.wait_for_timeout(1800)
        tab('find'); pg.get_by_text("Overslaan", exact=True).click(); pg.wait_for_timeout(200)
        check('list finished', 'Je hele lijst is gedaan' in txt(".hero"), txt(".hero")); shot('6_done')

        # 3. a broad search: two pages, and records only Discogs can judge
        pg.goto("https://www.vinted.be/catalog/3036-music?search_text=omni"); pg.wait_for_timeout(1500); tab('page')
        check('next page button', pg.locator(".tail a").count() == 1); pg.locator(".tail a").click(); pg.wait_for_timeout(1500)
        check('second page, still in music', '/catalog/3036-music' in pg.url and 'page=2' in pg.url, pg.url)
        pg.wait_for_function("document.querySelector('#sleeves-panel').shadowRoot.querySelector('.scan').hidden", timeout=40000); pg.wait_for_timeout(1500)

        # 4. best sellers
        tab('sellers'); shot('7_sellers'); rows = [x.inner_text().replace("\n", " | ") for x in pg.locator(".seller").all()]
        check('best seller first', rows and rows[0].startswith('Verkoper 501 | 4 voor jou'), rows[:1]); check('sum of prices', '79,50' in rows[0], rows[0])
        check('owned records do not count', not any('502' in r.split('|')[0] for r in rows)); check('finds from page 2 are remembered', any('506' in r.split('|')[0] and '2 voor jou' in r for r in rows), rows)
        pg.locator(".seller").first.get_by_text("Toon alle 4").click(); pg.wait_for_timeout(200); check('expands', pg.locator(".seller").first.locator("li").count() == 4)
        pg.locator(".seller").nth(1).get_by_text("Verberg", exact=True).click(); pg.wait_for_timeout(200); check('hide', pg.locator(".seller").count() == len(rows) - 1)
        pg.get_by_text("Toon 1 verborgen").click(); pg.get_by_text("Zet terug").click(); pg.wait_for_timeout(200); check('put back', pg.locator(".seller").count() == len(rows))
        pg.locator(".seller .go").first.click(); pg.wait_for_url("**/member/501"); pg.wait_for_timeout(2500)
        check('seller page opens on the list', pg.locator(".tabs [data-t=page]").get_attribute("aria-selected") == 'true')
        tab('sellers'); first = [x.inner_text().replace("\n", " | ") for x in pg.locator(".seller").all() if 'seller_501' in x.inner_text()]
        check('name learned, sold record gone', first and '3 voor jou' in first[0] and 'Hele kast bekeken' in first[0], first); shot('8_sellers_seen')

        # 5. a large closet
        pg.goto("https://www.vinted.be/member/123-platenman"); pg.wait_for_timeout(1500)
        check('asks to scroll', 'Scroll eerst' in txt(".load") and '20 van 180' in txt(".load"), txt(".load"))
        before = pg.evaluate("loads"); pg.locator("input[type=search]").fill("aphex"); pg.wait_for_timeout(900); check('filtering loads nothing', pg.evaluate("loads") == before)
        pg.locator("input[type=search]").fill("")
        for _ in range(9): pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(350)
        pg.evaluate("window.scrollTo(0,300)"); pg.wait_for_timeout(300); shot('9_closet_busy')
        pg.wait_for_function("document.querySelector('#sleeves-panel').shadowRoot.querySelector('.scan').hidden", timeout=60000); pg.wait_for_timeout(1200)
        check('everything loaded', 'Alles geladen: 180' in txt(".load"), txt(".load")); print('      ', [x.inner_text() for x in pg.locator(".chip").all()]); shot('10_closet')
        q = [x['q'] for x in calls() if x['path'] == '/database/search']; check('no double lookups', len(q) == len(set(q)))
        check('sold record is no tip', pg.evaluate("(()=>{const r=document.querySelector('#sleeves-panel').shadowRoot;return ![...r.querySelectorAll('.list a')].some(a=>a.href.endsWith('/8000004'))})()"))
        pg.locator(".chip").nth(3).click(); pg.locator(".step").nth(1).click(); pg.wait_for_timeout(1000); shot('11_filter')

        # 6. languages, other pages, reload
        for L in ("en", "de", "fr", "nl"):
            pg.locator(".head button").first.click(); pg.locator(f".langs [data-l={L}]").click(); pg.wait_for_timeout(200); shot(f'12_{L}_settings')
            for t in ('find', 'page', 'sellers'): tab(t); shot(f'12_{L}_{t}') if L != 'nl' else None
            wide = pg.evaluate("(()=>{const r=document.querySelector('#sleeves-panel').shadowRoot;return [...r.querySelectorAll('.panel *')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.className+':'+e.textContent.slice(0,30))})()"); check(L + ': text fits', not wide, wide)
        n = len(pg.evaluate("localStorage.gm_sellers")); pg.reload(); pg.wait_for_timeout(2500)
        check('no new Discogs requests after a reload', len(calls()) == 0, calls()); check('sellers kept', abs(len(pg.evaluate("localStorage.gm_sellers")) - n) < 400)
        pg.evaluate("history.pushState({},'','/settings')"); pg.wait_for_timeout(1000); check('hidden on other pages', pg.locator("#sleeves-panel").count() == 0)
        pg.evaluate("history.pushState({},'','/member/123')"); pg.wait_for_timeout(1000); check('back again', pg.locator("#sleeves-panel").count() == 1)
        tab('sellers'); pg.get_by_text("Lijst wissen").click(); pg.get_by_text("Zeker? Klik nog eens").click(); pg.wait_for_timeout(400); check('list cleared', 'Nog geen verkopers' in txt(".view:not([hidden])")); shot('13_cleared')
        check('no sideways scrolling', pg.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0); check('no errors', not errs, errs)
        cx.close()
    b.close()
print('\nAll good' if not bad else f'\n{len(bad)} problems: {bad}')
