# Makes the numbered screenshots in docs/images, with made-up sellers on a copy of Vinted's pages.
# python docs/screenshots.py
import io, json, os, time
from PIL import Image
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'images'); os.makedirs(OUT, exist_ok=True)
src = open(os.path.join(HERE, '../test/browser.py')).read().split('# --- the test')[0]
first, rest = src.split('# --- pretend Discogs')
ns = {'__file__': os.path.join(HERE, '../test/browser.py')}
exec(first, ns)
discogs, gm = rest.split('GM = """')
exec('# ' + discogs, ns)
bi, sr = ns['bi'], ns['sr']
MS = [(2, 'Moving Shadow')]; J = ['Jungle', 'Drum n Bass']
wants = [('Omni Trio', 'The Deepest Cut Vol 1'), ('Omni Trio', 'Skeleton Keys'), ('Omni Trio', 'Byte Size Life'), ('Source Direct', 'Exorcise The Demons'), ('Source Direct', 'Approach & Identify'), ('Foul Play', 'Suspected'), ('Peshay', 'Miles From Home'), ('Dillinja', 'Cybotron'), ('4hero', 'Parallel Universe'), ('Nookie', 'The Sound Of Music')]
ns['W'] = [bi(i + 1, [a], t, MS, J) for i, (a, t) in enumerate(wants)]
ns['C'] = [bi(40, ['Goldie'], 'Timeless', [(3, 'FFRR')], J, 5), bi(41, ['Photek'], 'Modus Operandi', [(4, 'Science')], J, 5), bi(42, ['Aphex Twin'], 'Drukqs', [(7, 'Warp Records')], ['IDM']), bi(43, ['Acen'], 'Trip II The Moon', [(6, 'Production House')], ['Hardcore', 'Breakbeat'], 5)] + [bi(50 + i, [a], 'x%d' % i, [(20 + i, l)], J) for i, (a, l) in enumerate([('Blu Mar Ten', 'Good Looking Records'), ('Adam F', 'Section 5'), ('Hidden Agenda', 'Metalheadz'), ('J Majik', 'Infrared')])]
ns['api'] = {'/users/testuser/wants': ('wants', ns['W']), '/users/testuser/collection/folders/0/releases': ('releases', ns['C']), '/labels/2/releases': ('releases', [{'artist': x} for x in ('Omni Trio', '2 Bad Mice', 'Deep Blue', 'Aquasky', 'E-Z Rollers', 'Dom & Roland', 'Cloud 9', 'Hyper-On Experience', 'JMJ & Richie', 'Blame', 'Calyx', 'Technical Itch', 'Flytronix')])}
ns['DB'] = [{**sr(900, 'Manix - Hardcore Junglism', ['Hardcore', 'Breakbeat'], ['Reinforced Records']), 'format': ['Vinyl']}, {**sr(901, 'Photek - Form & Function', J, ['Science']), 'format': ['CD']}, {**sr(902, '2 Bad Mice - Bombscare', ['Hardcore', 'Breakbeat'], ['Moving Shadow']), 'format': ['Vinyl']}]
closet = ['Omni Trio - The Deepest Cut Vol 1 2LP', 'Photek - Form & Function CD', 'Manix - Hardcore Junglism', '2 Bad Mice Bombscare 12"', 'Goldie - Timeless CD', 'Phil Collins - But Seriously CD', 'Enya - Watermark CD', 'Simply Red - Stars CD', 'Peshay - Miles From Home CD', 'Source Direct - Approach & Identify 12"']
price = [18, 9, 14, 11, 8, 3, 4, 2, 10, 22]
ns['closet'] = [(8000000 + i, t, f'€{p},00', 123, False, i in (1, 8, 9)) for i, (t, p) in enumerate(zip(closet, price))]
old = ns['member']; ns['member'] = lambda mid: old(mid).replace('seller_123', 'jungle_corner')
exec('GM = """' + gm, ns)

now = int(time.time() * 1000)
item = lambda t, tier, p: [t, tier, 0.8, f'€{p},00', now]
sellers = {'123': {'n': 'jungle_corner', 'v': now, 'full': now, 'tot': 10, 'it': {'81': item('Omni Trio - The Deepest Cut Vol 1 2LP', 'want', 18), '82': item('Photek - Form & Function CD', 'artist', 9), '83': item('Manix - Hardcore Junglism 12"', 'taste', 14)}},
           '124': {'n': 'breaks_and_wax', 'it': {'91': item('Foul Play - Suspected CD', 'want', 12)}}}
like = lambda t, p, s: [t, f'€{p},00', s, now]
likes = {'73': like('Dillinja - Cybotron CD', 7, '124'), '74': like('LTJ Bukem - Logical Progression CD', 8, '124')}
STORE = {'sellers': sellers, 'likes': likes, 'names': {'123': 'jungle_corner', '124': 'breaks_and_wax'}, 'deals': {'123': 15}, 'checked': True, 'done': {'omni trio': now, 'source direct': now}, 'mode': 'likes'}

# What gets a number, from top to bottom
MARKS = {
    'page': ['.head', '.search', '.load', '.chips', '.row .top', '.row .btns'],
    'wantlist': ['.hero .main', '.under', '.ask', '.kinds', '.queue'],
    'sellers': ['.modes', '.sum', '.seller .name', '.seller ul', '.seller h3', '.seller .btns'],
    'settings': ['.set section:nth-of-type(1) h2', '.set section:nth-of-type(2) h2', '.set section:nth-of-type(3) h2', '.set section:nth-of-type(4) h2'],
}
DRAW = """(marks)=>{const r=document.querySelector('#sleeves-panel').shadowRoot,p=r.querySelector('.panel').getBoundingClientRect();document.querySelectorAll('.mark').forEach(x=>x.remove());
marks.forEach((q,i)=>{const b=r.querySelector(q).getBoundingClientRect(),y=b.top+Math.min(b.height/2,24),m=document.createElement('div');m.className='mark';m.style.cssText=`position:fixed;z-index:9;left:${p.left-44}px;top:${y-13}px;width:26px;height:26px;border-radius:50%;background:#1b1b1a;color:#fff;font:700 14px/26px Arial;text-align:center`;m.textContent=i+1;const l=document.createElement('div');l.className='mark';l.style.cssText=`position:fixed;z-index:8;left:${p.left-18}px;top:${y-1}px;width:18px;height:2px;background:#1b1b1a`;document.body.append(m,l)});
return {x:p.left-56,y:p.top-12,width:p.width+68,height:p.height+24}}"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in ('en', 'nl', 'de', 'fr'):
        hero = []
        cx = b.new_context(viewport=dict(width=700, height=720), device_scale_factor=2)
        cx.add_init_script(ns['INIT'] + "if(location.hostname.includes('vinted')&&!localStorage.gm_cfg){const s=%s;for(const k in s)localStorage['gm_'+k]=JSON.stringify(s[k]);localStorage.gm_cfg=JSON.stringify({token:'goed',own:'LTJ Bukem',like:'Jungle, Breakbeat',lang:'%s',view:'all'})}" % (json.dumps(STORE), lang))
        cx.route('**/*', ns['serve']); pg = cx.new_page()
        pg.goto('https://www.vinted.be/member/123'); pg.wait_for_timeout(16000)
        # hide the page behind the window
        pg.add_style_tag(content='body>*:not(#sleeves-panel):not(.mark){visibility:hidden!important}')
        for name, marks in MARKS.items():
            if name == 'sellers':
                pg.goto('https://www.vinted.be/'); pg.wait_for_timeout(1500)
                pg.add_style_tag(content='body>*:not(#sleeves-panel):not(.mark){visibility:hidden!important}')
            if name == 'settings': pg.locator('.gear').click()
            else: pg.locator(f".tabs [data-t={dict(page='page', wantlist='find', sellers='sellers')[name]}]").click()
            pg.mouse.move(5, 5); pg.wait_for_timeout(300)
            if name == 'sellers': pg.locator('.modes [data-m=likes]').click(); pg.mouse.move(5, 5); pg.wait_for_timeout(300)
            if name == 'wantlist': pg.evaluate("document.querySelector('#sleeves-panel').shadowRoot.querySelectorAll('details').forEach(x=>x.open=false)")
            if name != 'settings': # the three windows at the top of the README, without numbers
                pg.evaluate("c=>{document.querySelectorAll('.mark').forEach(x=>x.remove());document.documentElement.style.background=c}", '#efeeea'); pg.wait_for_timeout(100)
                clip = pg.evaluate("()=>{const b=document.querySelector('#sleeves-panel').shadowRoot.querySelector('.panel').getBoundingClientRect();return {x:b.left-12,y:0,width:b.width+24,height:720}}")
                hero.append(Image.open(io.BytesIO(pg.screenshot(clip=clip))).convert('RGB')); pg.evaluate("()=>{document.documentElement.style.background=''}")
            pg.screenshot(path=f'{OUT}/{lang}-{name}.png', clip=pg.evaluate(DRAW, marks))
        pic = Image.new('RGB', (sum(i.width for i in hero), hero[0].height)); x = 0
        for i in hero: pic.paste(i, (x, 0)); x += i.width
        pic.resize((1800, round(1800 * pic.height / pic.width)), Image.LANCZOS).save(f'{OUT}/{lang}-hero.png')
        cx.close()
    b.close()
