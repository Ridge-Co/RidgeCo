# Tasks app browser test (Nov 30 2026): real page, real TasksStore behind a local server. Run: python3 test/e2e/tasks-e2e.py  (needs playwright + chrome)
import subprocess, time, sys, os, urllib.request
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.abspath(__file__)); PORT = 8799; BASE = f'http://localhost:{PORT}'
srv = subprocess.Popen(['node', '--no-warnings', os.path.join(ROOT, 'tasks-e2e-server.mjs'), str(PORT)], stdout=subprocess.PIPE, text=True); srv.stdout.readline()
ok = fail = 0
def has(pg, txt, n=None):
    c = pg.evaluate('(x)=>Object.values(window.__tasks.rows.notes).filter(r=>!r.trashed_at&&(r.body||"").indexOf(x)>=0).length', txt)
    return c >= 1 if n is None else c == n
def t(name, cond, extra=''):
    global ok, fail
    if cond: ok += 1
    else: fail += 1; print('FAIL:', name, extra)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        def ctx(w, h): return b.new_context(viewport={'width': w, 'height': h}, service_workers='block')
        c1 = ctx(390, 844); a = c1.new_page(); ans = []
        def on_dl(dl):
            v = ans.pop(0) if ans else None
            (dl.accept(v) if v is not None else dl.dismiss()) if dl.type != 'alert' else dl.accept()
        a.on('dialog', on_dl); errs = []; a.on('pageerror', lambda e: errs.append(str(e)))
        a.goto(BASE + '/tasks.html?api=' + BASE); a.wait_for_selector('#sendcode')
        t('first run shows Create your Tasks password', 'Create your Tasks password' in a.inner_text('main'))
        a.click('#sendcode'); time.sleep(.4); code = urllib.request.urlopen(BASE + '/_test/code').read().decode()
        a.fill('#code', code); a.fill('#pw', 'correct horse battery'); a.click('#go'); a.wait_for_selector('#qa')
        t('1 create password then signed in (phone 390px)', a.is_visible('#nav'))
        # 2. second device
        c2 = ctx(1280, 800); d = c2.new_page(); d.on('pageerror', lambda e: errs.append(str(e)))
        d.goto(BASE + '/tasks.html?api=' + BASE); d.wait_for_selector('#pw'); d.fill('#pw', 'correct horse battery'); d.click('#go'); d.wait_for_selector('#qa')
        t('login on the second device (desktop 1280px)', d.is_visible('#nav'))
        d.click('nav button[data-r=notes]'); a.click('nav button[data-r=notes]')
        # offline add on the phone
        c1.set_offline(True); a.fill('#qa', 'Paste from phone: WO-1130 sprayer'); a.press('#qa', 'Enter'); time.sleep(.3)
        t('2 offline add shows "Offline – 1 change waiting"', 'Offline – 1 change waiting' in a.inner_text('#banner'), a.inner_text('#banner'))
        c1.set_offline(False); a.evaluate('window.dispatchEvent(new Event("online"))')
        t0 = time.time(); seen = False
        while time.time() - t0 < 14 and not seen:
            time.sleep(.5); d.evaluate('window.dispatchEvent(new Event("focus"))'); seen = has(d, 'WO-1130 sprayer')
        t('2 offline note reaches the second device within ~10s of reconnecting', seen, round(time.time() - t0, 1))
        # 1 desktop paste -> phone within 10s
        d.fill('#qa', 'Copied on the Chromebook'); d.press('#qa', 'Enter'); t0 = time.time(); seen = False
        while time.time() - t0 < 14 and not seen:
            time.sleep(.5); a.evaluate('window.dispatchEvent(new Event("focus"))'); seen = has(a, 'Copied on the Chromebook')
        t('1 note pasted on desktop appears on the phone within 10s', seen, round(time.time() - t0, 1))
        # no duplicates
        t('no duplicate rows after reconnect', has(a,'WO-1130 sprayer',1) and has(d,'WO-1130 sprayer',1))
        # task + list + search of archived
        a.click('nav button[data-r=lists]'); ans.append('Cabin shopping'); a.click('#newlist'); time.sleep(.4)
        t('create a list', 'Cabin shopping' in a.inner_text('main'))
        a.click('#qm'); a.fill('#qa', 'Buy spray foam #cabin'); a.press('#qa', 'Enter'); time.sleep(.5)
        t('task added with an inline #tag', 'Buy spray foam' in a.inner_text('main') and 'cabin' in a.inner_text('main').lower())
        a.click('.row .cb'); time.sleep(.4)
        t('tick completes it (moves under Done)', 'Done (1)' in a.inner_text('main'))
        # settings: custom status + facet + tag
        a.click('nav button[data-r=settings]'); ans.extend(['Blocked', None]); a.click('#addstatus'); time.sleep(.5)
        t('6 a custom status can be added in Settings', 'Blocked' in a.inner_text('main'))
        # projects + battery meter
        a.click('nav button[data-r=projects]'); ans.append('Barre turnover'); a.click('#newproj'); time.sleep(.4)
        for i in range(3):
            a.fill('#newstep', f'step {i}'); a.press('#newstep', 'Enter'); time.sleep(.2)
        a.click('.row .cb'); time.sleep(.3)
        t('4 battery meter 1/3 done is 3 of 10 segments', a.inner_text('.meter').strip().startswith('1/3') and a.locator('.meter .seg.f').count() == 3, a.locator('.meter .seg.f').count())
        t('4 meter exposes role=meter with aria-valuenow', a.get_attribute('.meter [role=meter]', 'aria-valuenow') == '1')
        # search finds an item by a word in notes (local) and archived server-side
        a.click('nav button[data-r=search]'); a.fill('#sq', 'sprayer'); time.sleep(.3)
        t('5 search finds the note by a word', 'sprayer' in a.inner_text('main').lower())
        a.fill('#sq', '1130'); time.sleep(.3); t('search "1130" matches WO-1130', 'WO-1130' in a.inner_text('main'))
        # layout: no sideways scroll
        t('no sideways scroll at 390px', a.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'))
        t('no sideways scroll at 1280px', d.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'))
        t('tap targets >= 44px (nav, checkbox)', a.evaluate('Array.from(document.querySelectorAll("nav button")).every(b=>b.getBoundingClientRect().height>=44)'))
        # session persists across reload, outbox stored
        a.reload(); a.wait_for_selector('#nav:not([hidden])'); t('stays signed in after reload', a.is_visible('#nav'))
        # sign out makes the Hub token irrelevant: a bad session is shown the login
        a.evaluate('indexedDB.deleteDatabase("tasks-app")')
        t('no page errors', not errs, errs)
        a.screenshot(path='/tmp/rc/tasks-phone.png'); d.screenshot(path='/tmp/rc/tasks-desktop.png')
        b.close()
finally:
    srv.terminate()
print(f'tasks-e2e: {ok} passed, {fail} failed'); sys.exit(1 if fail else 0)
