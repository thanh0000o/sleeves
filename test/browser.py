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
function more(){window.loads++;for(const [id,t,p,u,sold,fav] of I.slice(n,n+%d)){const d=document.createElement('div');d.className='HmDNda_feed-grid__item';d.dataset.testid='grid-item';const b=document.createElement('div');b.className='box';b.innerHTML='<div class=ph></div><p>Very good</p><p></p>';b.children[2].textContent=p;const a=document.createElement('a');a.href='/items/'+id;const full=t+', staat: Heel goed, '+p+', €9,99 inclusief Kopersbescherming';a.setAttribute('aria-labelledby','L'+id);a.innerHTML='<span hidden></span><div aria-hidden=true></div>';a.children[0].id='L'+id;a.children[0].textContent=full;a.children[1].title=full;b.children[1].dataset.testid='product-item-id-'+id+'--description-title';b.children[1].textContent=t;a.dataset.testid='product-item-id-'+id+'--overlay-link';b.append(a);if(sold){const s=document.createElement('div');s.dataset.testid='product-item-id-'+id+'--status-text';s.textContent='Verkocht';b.append(s)}const h=document.createElement('button');h.dataset.testid='product-item-id-'+id+'--favourite';h.setAttribute('aria-pressed',String(!!fav));h.textContent='♥';h.style.cssText='position:absolute;right:4px;top:4px;z-index:2';h.onclick=()=>h.setAttribute('aria-pressed',String(h.getAttribute('aria-pressed')!=='true'));b.append(h);if(u&&window.__react)a['__reactFiber$x']={memoizedProps:{href:1},return:{memoizedProps:{item:{id,title:t,user:{id:u,login:'seller_'+u}}},return:null}};d.append(b);g.append(d)}n+=%d}
more();"""

def html(body, js): return f"<!doctype html><html lang=nl><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><style>{CSS}</style><body><header></header>{body}<script>{js}</script>"

def member(mid):
    items = closet if mid == '123' else [x + (x[0] in (9000000, 9000006),) for x in catalog if str(x[3]) == mid and 'Syro' not in x[1]]
    js = JS % (json.dumps(items), 20, 20) + "new IntersectionObserver(e=>{if(e[0].isIntersecting&&n<I.length)more()}).observe(document.getElementById('s'));"
    return html(f"<h1 data-testid=profile-username>seller_{mid}</h1><h2>{len(items)} artikelen</h2><div class=feed-grid></div><div id=s style=height:1px></div>", js)

# 30 likes: 12 from seller 601, 2 from 501, 15 one-offs and one that was sold
LIKES = [(7000000 + i, f"Breakcore record {i} 12\"", f"€{5 + i},00", 601, False, True) for i in range(12)] + [(9000000, SHOP[0][0], "€24,00", 501, False, True), (9000006, SHOP[6][0], "€15,50", 501, False, True)] + [(7000100 + i, f"Trui nummer {i}", "€10,00", 700 + i, False, True) for i in range(15)] + [(7000200, "Sold like", "€3,00", 601, True, True)]
def record():
    cards = "".join(f"<div><a href='/items/{i}-x' title='{t}, staat: Heel goed, €{p},00'></a><button data-testid='other_user_items-{i}--favourite' aria-pressed='false'>♥</button></div>" for i, t, p in [(9000007, 'Omni – Networker', 4), (9000006, 'Omni Trio - Byte Size Life', 15)])
    return "<!doctype html><html lang=nl><meta charset=utf-8><title>Foul Play - Suspected | Vinted</title><body><header><a href='/member/999'>me</a></header><main><div data-testid=item-photo-1 style='height:300px'></div><h1>Vals spel</h1><button data-testid=favourite-button aria-pressed=true>♥</button><p data-testid=item-price>€ 12,00</p><a href='/member/501'><span data-testid=profile-username>seller_501</span></a><div data-testid=buy-bundle-banner><b>Koop een bundel</b> Krijg tot 10% korting</div>" + cards + "</main>"

def bundle(mid):
    cards = "".join(f"<div data-testid=grid-item><div data-testid=product-item-id-{x[0]}><img alt=\"{x[1]}, staat: Heel goed, {x[2]}\"><button data-testid=product-item-id-{x[0]}--favourite aria-pressed={'true' if x[0] in (9000000, 9000006) else 'false'}>♥</button><button>Toevoegen</button></div></div>" for x in catalog if str(x[3]) == mid)
    return html("<h1>Voeg 5 artikel(en) toe om 10% korting te krijgen</h1><h2>Bundelen maar!</h2><div class=feed-grid>" + cards + "</div>", "")

def favourites():
    js = "window.__react=1;" + JS % (json.dumps(LIKES), 20, 20) + "new IntersectionObserver(e=>{if(e[0].isIntersecting&&n<I.length)more()}).observe(document.getElementById('s'));"
    return html("<h1>Favourites</h1><div class=feed-grid></div><div id=s style=height:1px></div>", js)

def search(q):
    words = q.get('search_text', [''])[0].lower().split(); page = int(q.get('page', ['1'])[0]); size = 4
    found = [x for x in catalog if all(w in x[1].lower() for w in words)]; part = found[(page - 1) * size:page * size]
    link = f"<a data-testid=catalog-pagination--next-page href='/catalog?search_text={urllib.parse.quote(' '.join(words))}&page={page + 1}'>next</a>" if len(found) > page * size else ''
    rows = [{"type": "product", "data": {"productItem": {"id": x[0], "title": x[1], "photos": [{"id": 5}], "user": {"id": x[3], "photo": None}}}} for x in part]
    # page 1: the seller is only in the page source. Page 2: only in the live page, like after a click inside Vinted
    js = JS % (json.dumps([x[:3] + (0, x[4], x[0] in (9000000, 9000006)) for x in part]), 96, 96)
    if page == 1: js = 'window.__f=[1,' + json.dumps(json.dumps({"items": rows}, separators=(",", ":"))) + '];' + js
    else: js += "document.querySelector('[data-testid=grid-item]')['__reactFiber$abc']={return:{memoizedProps:{a:1},return:{memoizedProps:{items:%s}}}};" % json.dumps(rows).replace('"productItem"', '"product"+"Item"').replace('"product"+"Item"', '["product"+"Item"]')
    return html("<h1>Music</h1><div class=feed-grid></div>" + link, js)

def serve(r):
    u = urllib.parse.urlparse(r.request.url)
    if r.request.resource_type != "document": return r.abort()
    m = re.match(r"/member/(\d+)", u.path)
    body = favourites() if u.path.startswith('/member/items/favourite_list') else record() if u.path.startswith('/items/') else bundle(m[1]) if m and u.path.endswith('/bundles/new') else member(m[1]) if m else search(urllib.parse.parse_qs(u.query)) if u.path.startswith('/catalog') else html('<p>home</p>', '')
    r.fulfill(content_type="text/html; charset=utf-8", body=body, headers={"Content-Security-Policy": "style-src 'self' 'unsafe-inline'"})

# --- pretend Discogs ------------------------------------------------------
def bi(i, a, t, l, s, st=0): return {"rating": st, "basic_information": {"id": i, "master_id": i + 500, "artists": [{"name": x} for x in a], "title": t, "styles": s, "labels": [{"id": k, "name": n} for k, n in l]}}
W = [bi(1, ["Aphex Twin"], "Selected Ambient Works 85-92", [(1, "R&S Records")], ["Ambient", "Techno"]), bi(2, ["Foul Play (2)"], "Suspected", [(2, "Moving Shadow")], ["Jungle", "Hardcore"]), bi(3, ["Omni Trio"], "The Deepest Cut Vol 1", [(2, "Moving Shadow")], ["Jungle", "Drum n Bass"]), bi(8, ["Omni Trio"], "Skeleton Keys", [(2, "Moving Shadow")], ["Jungle", "Drum n Bass"])]
C = [bi(4, ["Goldie"], "Timeless", [(3, "FFRR")], ["Jungle", "Drum n Bass"], 5), bi(5, ["Massive Attack"], "Mezzanine", [(4, "Virgin")], ["Trip Hop"]), bi(6, ["Björk"], "Début", [(5, "One Little Indian")], ["Downtempo"]), bi(7, ["Acen"], "Trip II The Moon", [(6, "Production House")], ["Hardcore", "Breakbeat"], 5), bi(9, ["Aphex Twin"], "Drukqs", [(7, "Warp Records")], ["IDM"])]
api = {"/users/testuser/wants": ("wants", W), "/users/testuser/collection/folders/0/releases": ("releases", C), "/labels/2/releases": ("releases", [{"artist": "2 Bad Mice"}, {"artist": "Omni Trio"}, {"artist": "Various"}])}
def sr(i, t, s, l): return {"id": i, "title": t, "style": s, "label": l, "year": "1992", "master_id": i, "uri": "/release/%d" % i, "format": ["Vinyl", "12\""]}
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
        tab = lambda n: (pg.locator(".gear").click() if not pg.locator(".tabs").is_visible() else None, pg.locator(f".tabs [data-t={n}]").click(), pg.wait_for_timeout(250))
        txt = lambda s: pg.locator(s).first.inner_text().replace("\n", " | ")
        calls = lambda: pg.evaluate("__calls")

        # 1. just search: one screen, no tabs
        pg.goto("https://www.vinted.be/member/123-platenman"); pg.wait_for_timeout(700)
        if name == "phone": check('starts folded on a phone', pg.locator(".pill").is_visible()); pg.locator(".pill").click()
        pg.wait_for_timeout(300); shot('1_start'); check('new users get one screen without tabs', not pg.locator(".tabs").is_visible() and pg.locator(".search input").is_visible())
        pg.locator(".search input").fill("syro"); pg.wait_for_timeout(400); check('search works without Discogs', 'geladen spullen' in txt(".count"), txt(".count")); pg.locator(".search input").fill(""); pg.wait_for_timeout(200)
        pg.get_by_role("button", name="Discogs verbinden").click()
        for tok, want in (("fout", "aanvaardt dit token niet"), ("leeg", "nog leeg")):
            pg.locator("#t").fill(tok); pg.locator(".set .main").click(); pg.wait_for_timeout(4200); check('token ' + tok, want in txt(".msg"), txt(".msg"))
        pg.get_by_text("Wijzigen", exact=True).click(); pg.locator("#t").fill("goed"); pg.locator(".set .main").click(); pg.wait_for_timeout(7000)
        check('connected', 'testuser' in txt(".linked"), txt(".linked"))
        pg.locator("#f_own").fill("Weg ermee"); pg.keyboard.press("Enter")
        pg.locator("#f_like").fill("Breakbeat, Breakcore, Hardcore"); pg.keyboard.press("Enter"); pg.get_by_label("Weg ermee verwijderen").click()
        check('tags', [x.inner_text().replace("\n", "") for x in pg.locator(".tag").all()] == ['Breakbeat✕', 'Breakcore✕', 'Hardcore✕']); shot('2_settings')
        c = calls(); check('1.1 s between Discogs requests', min(c[i + 1]['t'] - c[i]['t'] for i in range(len(c) - 1)) >= 1090)

        pg.locator(".gear").click()
        for _ in range(3): pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(400)
        check('tips without tabs', not pg.locator(".tabs").is_visible() and pg.locator(".row").count() > 0); shot('2_simple')
        check('remembers no sellers in this view', pg.evaluate("localStorage.gm_sellers") in (None, '{}')) ; pg.locator(".gear").click(); pg.locator(".pick[data-v=all]").click()

        # 2. everything: work through the wantlist
        pg.goto("https://www.vinted.be/"); pg.wait_for_timeout(900)
        if name == "phone" and pg.locator(".pill").is_visible(): pg.locator(".pill").click()
        tab('find'); shot('3_find')
        check('artist with most wants first', txt(".hero .main") == 'Zoek Omni Trio', txt(".hero .main")); check('progress', '0 van 3 gedaan' in txt(".under"), txt(".under"))
        kinds = lambda: {x.inner_text().rsplit(' ', 1)[0]: int(x.inner_text().rsplit(' ', 1)[1]) for x in pg.locator('.kinds .chip').all()}
        check('five lists to pick from', len(kinds()) == 5 and all(kinds().values()), kinds())
        pg.locator('.kinds .chip', has_text='Nieuw voor jou').click(); pg.wait_for_timeout(200); shot('3b_new')
        check('new artists, with the label', '2 Bad Mice | op Moving Shadow' in txt('.queue') and 'Omni Trio' not in txt('.queue'), txt('.queue')); check('button follows the list', txt('.hero .main') == 'Zoek 2 Bad Mice', txt('.hero .main'))
        pg.locator('.ask input').fill('massive'); pg.wait_for_timeout(200); check('typing searches all lists', txt('.queue').startswith('Massive Attack'), txt('.queue')); check('typing keeps the focus', pg.evaluate("document.querySelector('#sleeves-panel').shadowRoot.activeElement.tagName") == 'INPUT')
        pg.locator('.ask input').fill(''); pg.locator('.kinds .chip', has_text='Wantlist').click(); pg.wait_for_timeout(200)
        pg.locator(".hero .main").click(); pg.wait_for_url("**/catalog/**"); pg.wait_for_timeout(1800)
        if name == "phone" and pg.locator(".pill").is_visible(): pg.locator(".pill").click()
        check('opens the music category', pg.url.endswith('/catalog/3036-music?search_text=Omni%20Trio'), pg.url)
        pg.locator('.view:not([hidden]) details summary', has_text='Gedaan (1)').click(); pg.wait_for_timeout(200)
        check('done has its own place', 'Omni Trio | terug over 7 dagen' in txt('.past') and 'Omni Trio' not in txt('.queue'), txt('.past')); pg.locator('.view:not([hidden]) details').first.scroll_into_view_if_needed(); shot('4b_done')
        pg.get_by_label('Zet terug: Omni Trio').click(); pg.wait_for_timeout(200); check('put back', txt('.hero .main') == 'Zoek Omni Trio'); pg.get_by_text('Overslaan', exact=True).click(); pg.wait_for_timeout(200)
        check('next artist ready', txt(".hero .main") == 'Zoek Aphex Twin' and '1 van 3' in txt(".under"), txt(".hero"))
        check('summary of this search', '3 resultaten, 3 voor jou' in txt(".found"), txt(".found")); shot('4_search')
        pg.locator(".found .go").click(); pg.wait_for_timeout(300); shot('5_results')
        check('legend always complete', pg.locator(".chip").count() >= 5 and pg.locator(".chip:disabled").count() >= 1, [x.inner_text() for x in pg.locator(".chip").all()])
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
        pg.locator(".seller").first.get_by_text("Open de kast").click(); pg.wait_for_url("**/member/501"); pg.wait_for_timeout(2500)
        check('seller page opens on the list', pg.locator(".tabs [data-t=page]").get_attribute("aria-selected") == 'true')
        tab('sellers'); first = [x.inner_text().replace("\n", " | ") for x in pg.locator(".seller").all() if 'seller_501' in x.inner_text()]
        check('name learned, sold record gone', first and '3 voor jou' in first[0] and 'Kast bekeken op' in first[0], first); shot('8_sellers_seen')

        # 4b. likes
        pg.locator(".modes [data-m=likes]").click(); pg.wait_for_timeout(250)
        likes = lambda: [x.inner_text().replace("\n", " | ") for x in pg.locator(".seller").all()]
        check('hearts seen while searching are known', likes() and likes()[0].startswith('seller_501 | 2 likes'), likes()); shot('8b_likes_few')
        pg.locator(".sum a").click(); pg.wait_for_url("**/favourite_list"); pg.wait_for_timeout(1500)
        check('likes page opens on the sellers', pg.locator(".tabs [data-t=sellers]").get_attribute("aria-selected") == 'true' and '20 likes gelezen' in txt(".sellers, .view:not([hidden]) .load"), txt(".view:not([hidden])"))
        shot('8c_likes_reading')
        for _ in range(3): pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(500)
        pg.wait_for_timeout(1500); rows = likes()
        check('most likes first, sold like left out', rows[0].startswith('seller_601 | 12 likes') and rows[1].startswith('seller_501 | 2 likes'), rows[:2]); check('sum of likes', '126,00' in rows[0], rows[0])
        check('other tips of the same seller', 'Ook voor jou' in rows[1] and 'Deepest Cut' in rows[1], rows[1]); check('all sellers listed', len(rows) == 17, len(rows)); shot('8d_likes')
        pg.evaluate("document.querySelector('[data-testid=\"product-item-id-9000006--favourite\"]').click()"); pg.wait_for_timeout(1800)
        check('heart off: like gone', any(x.startswith('seller_501 | 1 like') for x in likes()), likes()[:3])
        pg.goto("https://www.vinted.be/member/501"); pg.wait_for_timeout(2500); tab('page')
        pg.evaluate("document.querySelector('[data-testid$=\"--favourite\"]').click()"); pg.wait_for_timeout(1500)
        check('heart on: filter for likes', '1 like' in " ".join(x.inner_text() for x in pg.locator(".chip").all()), [x.inner_text() for x in pg.locator(".chip").all()]); shot('8e_closet_like')
        # 4c. the page of one record, then a bundle
        pg.goto("https://www.vinted.be/items/9000008-foul-play?referrer=catalog"); pg.wait_for_timeout(1500)
        check('folded on a record page', pg.locator(".pill").is_visible() and pg.locator(".pill b").inner_text() == '2', txt(".pill")); pg.locator(".pill").click(); pg.wait_for_timeout(300)
        check('knows the record itself', txt(".row").startswith('Foul Play - Suspected'), txt(".row")); shot('8f_record')
        tab('sellers'); pg.locator(".modes [data-m=likes]").click(); pg.wait_for_timeout(1200)
        r501 = [x for x in likes() if x.startswith('seller_501')]; check('like from a record page, with discount', r501 and 'Foul Play - Suspected' in r501[0] and 'Bundelkorting tot 10%' in r501[0], r501); shot('8g_bundle_button')
        pg.locator(".seller", has_text="seller_501").get_by_text("Maak bundel").click(); pg.wait_for_url("**/501/bundles/new"); pg.wait_for_timeout(1500)
        check('bundle page: likes first', txt(".row").startswith('Aphex Twin - Selected') and 'Byte Size Life' in pg.locator(".row").nth(1).inner_text(), [x.inner_text() for x in pg.locator(".row").all()]); shot('8h_bundle_page')
        check('stays clear of the bar below', pg.evaluate("innerHeight-document.querySelector('#sleeves-panel').shadowRoot.querySelector('.panel').getBoundingClientRect().bottom") >= 80)
        tab('sellers'); check('name not taken from the bundle heading', any(x.startswith('seller_501') for x in likes()))
        # refresh button
        pg.evaluate("localStorage.gm_names=JSON.stringify({...JSON.parse(localStorage.gm_names),501:'renamed'})"); pg.get_by_label("Ververs").click(); pg.wait_for_timeout(900)
        check('refresh button reads again', any(x.startswith('renamed') for x in likes()) and pg.locator(".tabs [data-t=sellers]").get_attribute("aria-selected") == 'true', likes()[:2])
        tab('page'); check('records still there after refresh', pg.locator(".row").count() >= 3)
        tab('sellers'); pg.locator(".modes [data-m=you]").click(); pg.wait_for_timeout(200)

        # 5. a large closet
        pg.goto("https://www.vinted.be/member/123-platenman"); pg.wait_for_timeout(1500)
        check('asks to scroll', 'Scroll eerst' in txt(".load") and '20 van 180' in txt(".load"), txt(".load"))
        before = pg.evaluate("loads"); pg.locator(".search input").fill("aphex"); pg.wait_for_timeout(900); check('filtering loads nothing', pg.evaluate("loads") == before)
        pg.locator(".search input").fill("")
        for _ in range(9): pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); pg.wait_for_timeout(350)
        pg.evaluate("window.scrollTo(0,300)"); pg.wait_for_timeout(300); shot('9_closet_busy')
        pg.wait_for_function("document.querySelector('#sleeves-panel').shadowRoot.querySelector('.scan').hidden", timeout=60000); pg.wait_for_timeout(1200)
        check('everything loaded', 'Alles geladen: 180' in txt(".load"), txt(".load")); print('      ', [x.inner_text() for x in pg.locator(".chip").all()]); shot('10_closet')
        q = [x['q'] for x in calls() if x['path'] == '/database/search']; check('no double lookups', len(q) == len(set(q)))
        fm = [x.inner_text() for x in pg.locator('.fmt').all()]; check('CD or vinyl shown', 'CD' in fm and 'Vinyl' in fm and 'Waarschijnlijk vinyl' in fm, fm)
        check('sold record is no tip', pg.evaluate("(()=>{const r=document.querySelector('#sleeves-panel').shadowRoot;return ![...r.querySelectorAll('.list a')].some(a=>a.href.endsWith('/8000004'))})()"))
        pg.locator(".chip").nth(3).click(); pg.locator(".step").nth(1).click(); pg.wait_for_timeout(1000); shot('11_filter')

        # 6. languages, other pages, reload
        for L in ("en", "de", "fr", "nl"):
            pg.locator(".gear").click(); pg.locator(f".langs [data-l={L}]").click(); pg.wait_for_timeout(200); shot(f'12_{L}_settings')
            for t in ('find', 'page', 'sellers'): tab(t); shot(f'12_{L}_{t}') if L != 'nl' else None
            pg.locator('.modes [data-m=likes]').click(); pg.wait_for_timeout(200); shot(f'12_{L}_likes')
            wide = pg.evaluate("(()=>{const r=document.querySelector('#sleeves-panel').shadowRoot;return [...r.querySelectorAll('.panel *')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.className+':'+e.textContent.slice(0,30))})()"); check(L + ': text fits', not wide, wide)
        lines = "[...document.querySelectorAll('[data-testid=grid-item]')].filter(x=>x.style.outline||x.style.opacity).length"
        spot = lambda: [round(v) for v in pg.locator('.power').bounding_box().values()]
        colored = pg.evaluate(lines); where = spot(); pg.locator('.power').click(); pg.wait_for_timeout(400)
        check('off: only the bar is left, colours gone', colored > 0 and pg.evaluate(lines) == 0 and not pg.locator('.tabs').is_visible() and not pg.locator('.gear').is_visible(), colored); shot('12_off')
        check('the button does not move', spot() == where, (where, spot()))
        check('page below can be clicked', pg.evaluate("(()=>{const b=document.querySelector('#sleeves-panel').shadowRoot.querySelector('.panel').getBoundingClientRect();return document.elementFromPoint(b.left-80,b.top+20).id!=='sleeves-panel'})()"))
        pg.locator('.power').click(); pg.wait_for_timeout(600); check('same spot turns it on', pg.locator('.row').count() > 0 and pg.locator('.power').get_attribute('aria-label') == 'Zet Sleeves uit'); pg.locator('.power').click()
        pg.goto("https://www.vinted.be/member/501"); pg.wait_for_timeout(1500); check('stays off on the next page, asks nothing', pg.evaluate(lines) == 0 and len(calls()) == 0 and pg.locator('.power').get_attribute('aria-label') == 'Zet Sleeves aan')
        pg.locator('.power').click(); pg.wait_for_timeout(900); check('on again', pg.evaluate(lines) > 0 and pg.locator('.row').count() > 0)
        if name == 'desktop':
            box = lambda q: pg.locator(q).bounding_box()
            def pull(q, dx, dy):
                b0 = box(q); x, y = b0['x'] + 20, b0['y'] + b0['height'] / 2; pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + dx / 2, y + dy / 2); pg.mouse.move(x + dx, y + dy); pg.mouse.up(); pg.wait_for_timeout(200)
            a0 = box('.panel'); pull('.head', -300, 100); a1 = box('.panel')
            check('window moves', round(a1['x'] - a0['x']) == -300 and round(a1['y'] - a0['y']) == 100, (a0, a1)); check('still fits on the screen', a1['y'] + a1['height'] <= 860, a1); shot('12_moved')
            w = spot(); pg.locator('.power').click(); pg.wait_for_timeout(300); check('off in the new place', spot() == w, (w, spot())); pull('.power', 200, -50)
            check('moving the button does not press it', pg.locator('.power').get_attribute('aria-label') == 'Zet Sleeves aan' and spot() != w); pg.locator('.power').click(); pg.wait_for_timeout(400)
            a2 = box('.panel'); pg.reload(); pg.wait_for_timeout(1500); check('place is remembered', box('.panel') == a2, (a2, box('.panel')))
            pull('.head', 2000, 2000); a3 = box('.panel'); check('cannot leave the screen', a3['x'] + a3['width'] <= 1280 and a3['y'] + a3['height'] <= 860 and a3['height'] >= 250, a3)
            pg.locator('.head strong').dblclick(); pg.wait_for_timeout(200); check('double-click puts it back', box('.panel') == a0, (a0, box('.panel')))
        pg.goto("https://www.vinted.be/member/123-platenman"); pg.wait_for_timeout(1500)
        n = len(pg.evaluate("localStorage.gm_sellers")); pg.reload(); pg.wait_for_timeout(2500)
        check('no new Discogs requests after a reload', len(calls()) == 0, calls()); check('sellers kept', abs(len(pg.evaluate("localStorage.gm_sellers")) - n) < 400)
        pg.evaluate("history.pushState({},'','/settings')"); pg.wait_for_timeout(1000); check('hidden on other pages', pg.locator("#sleeves-panel").count() == 0)
        pg.evaluate("history.pushState({},'','/member/123')"); pg.wait_for_timeout(1000); check('back again', pg.locator("#sleeves-panel").count() == 1)
        tab('sellers'); pg.locator('.modes [data-m=you]').click(); pg.get_by_text("Lijst wissen").click(); pg.get_by_text("Zeker? Klik nog eens").click(); pg.wait_for_timeout(400); check('list cleared', 'Nog geen verkopers' in txt(".view:not([hidden])")); shot('13_cleared')
        check('no sideways scrolling', pg.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0); check('no errors', not errs, errs)
        cx.close()
    b.close()
print('\nAll good' if not bad else f'\n{len(bad)} problems: {bad}')
