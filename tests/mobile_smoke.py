"""Offline mobile regression suite. Python 3, pip install playwright; playwright install chromium.

Optionally set CHROMIUM_PATH to an existing Chromium executable.
Uses a fresh browser profile, blocks all network requests except the temporary local site.
"""
import os
import threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from collections import deque
from itertools import product
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def solve(e):
    grid = e["map"]
    stars = {(x, y) for y, row in enumerate(grid) for x, c in enumerate(row) if c == "*"}
    start = next((x, y) for y, row in enumerate(grid) for x, c in enumerate(row) if c == "R")
    initial = (*start, e["dir"], frozenset())
    def step(state, op):
        x, y, d, got = state
        if op in "lr":
            return x, y, (d + (-1 if op == "l" else 1)) % 4, got
        dx, dy = [(0,-1),(1,0),(0,1),(-1,0)][d]
        x, y = x + dx, y + dy
        if not (0 <= y < len(grid) and 0 <= x < len(grid[y])) or grid[y][x] == "#":
            return None
        return x, y, d, got | (frozenset({(x, y)}) & stars)
    def won(state):
        return state is not None and state[3] == stars and state[:2] in stars
    if e.get("loop"):
        for length in range(1, e["max"] + 1):
            for ops in product("flr", repeat=length):
                for n in range(2, 10):
                    state = initial
                    for op in ops * n:
                        state = step(state, op)
                        if state is None:
                            break
                    if won(state):
                        return ops, n
    else:
        queue = deque([(initial, ())])
        seen = {initial}
        while queue:
            state, ops = queue.popleft()
            if won(state):
                return ops, 0
            if len(ops) >= e["max"]:
                continue
            for op in "flr":
                nxt = step(state, op)
                if nxt is not None and nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, ops + (op,)))
    raise AssertionError(f"Unsolvable robot: {e.get('id')}")

def program(page, e):
    ops, n = solve(e)
    if n:
        for _ in range(abs(n-3)):
            page.locator(f'[data-n="{1 if n > 3 else -1}"]').click()
    for op in ops:
        page.locator(f'[data-add="{op}"]').click()
    page.locator("#lbtn").click()
    page.wait_for_function("L && L.state==='fb'")
    assert page.evaluate("L.lastOk"), e["id"]

def first_lesson(page):
    page.locator('[data-of="yazilim"]').click()
    page.locator('[data-onext]').click()
    page.locator('[data-os="zero"]').click()
    page.locator('[data-onext]').click()
    page.wait_for_selector('#lesson:not([hidden])')
    # User-side interactions, not direct mutation of answer/grade state.
    for _ in range(60):
        page.wait_for_function("L && ['q','fb','moment','gorev','end'].includes(L.state)")
        state = page.evaluate("L.state")
        if state == "end":
            assert page.evaluate("!!S.done.u1l1 && S.lessons===1")
            return
        if state == "moment":
            page.wait_for_function("L.state!=='moment'")
            continue
        if state in ("fb", "gorev"):
            page.locator("#lbtn").click()
            continue
        e = page.evaluate("L.cur.ex")
        t = e["t"]
        if t in ("story", "info"):
            page.locator("#lbtn").click()
        elif t in ("mc", "tahmin"):
            page.locator(f'.opt[data-i="{e["a"]}"]').click()
            page.locator("#lbtn").click()
            page.wait_for_function("L.state==='fb'")
        elif t == "robot":
            program(page, e)
        elif t == "hizli":
            page.locator(".xk-hzgo").click()
            for _ in e["kartlar"]:
                label = page.locator(".xk-hzk:not(.xk-gone) .xk-hztx").inner_text()
                side = next(side for text,side in e["kartlar"] if text == label)
                page.locator(f'.xk-hzb [data-s="{side}"]').click()
            page.locator("#lbtn").click()
            page.wait_for_function("L.state==='fb'")
        else:
            raise AssertionError(f"Unexpected first-lesson exercise {t}")
    raise AssertionError("First lesson did not finish")

def render_exercises(page):
    return page.evaluate("""()=>{
      const issues=[]; let count=0;
      if(L)closeLesson(); L={mode:'preview',combo:0,done:0,total:1};
      const target=document.getElementById('lbody');document.getElementById('lesson').hidden=false;
      for(const l of ALL_LESSONS)for(const e of l.ex){
        try{
          const o=buildEx(e,()=>{});target.replaceChildren(o.el);count++;
          if(!o.el.textContent.trim())issues.push([e.id,'empty']);
          if(e.fig&&!FIG[e.fig])issues.push([e.id,'missing fig']);
          if(e.t==='spot'&&!FIG[e.img])issues.push([e.id,'missing image']);
          if(['mc','fill','tahmin'].includes(e.t)&&(!Number.isInteger(e.a)||e.a<0||e.a>=e.opts.length||new Set(e.opts).size!==e.opts.length))issues.push([e.id,'invalid answer']);
          const wide=[...o.el.querySelectorAll('button,.rgrid,.xk-stage,.opts,.qh,.code')].filter(x=>x.getBoundingClientRect().right>innerWidth+2);
          if(wide.length)issues.push([e.id,'overflow',wide[0].className]);
        }catch(err){issues.push([e.id,String(err)])}
      }
      closeLesson();
      return {count,issues}
    }""")

def view_routes(page):
    for route in ["ogren","atolye","yuva","magaza","gorevler","profil","cizim","sozluk","ogretmen","hakkinda","yonetici"]:
        page.evaluate("r=>location.hash=r", route)
        page.wait_for_function("r=>document.querySelector('main > section:not([hidden])')?.dataset.page===r",arg=route)
        assert page.evaluate("document.querySelector('#main').scrollWidth<=innerWidth+2"), route
    for lab in page.evaluate("EXPS.map(x=>x.id)"):
        page.evaluate("id=>location.hash='lab-'+id", lab)
        page.wait_for_selector("#xp")
        for i in range(5):
            page.evaluate("i=>startLevel(i)",i)
            page.wait_for_timeout(50)
            assert page.evaluate("""()=>{const xp=$('#xp'),tray=$('#xpTray'),stage=$('#xpStage');return xp.scrollWidth<=innerWidth+2&&tray.getBoundingClientRect().bottom<=innerHeight+2&&stage.clientHeight>80}"""), (lab,i)
    page.evaluate("location.hash='ogren'")

def lab_interactions(page):
    page.evaluate("location.hash='lab-devre'")
    page.wait_for_selector("#xp")
    page.evaluate("startLevel(0)")
    page.locator('[data-drag="kablo"]').tap()
    # Convert the missing edge's midpoint from the canvas model to touch coordinates.
    position=page.evaluate("""()=>{
      const edges=GM.x.levels[0].edges,m=edges.find(e=>e[4]==='?');
      const xs=edges.flatMap(e=>[e[0],e[2]]),ys=edges.flatMap(e=>[e[1],e[3]]);
      const loX=Math.min(...xs),hiX=Math.max(...xs),loY=Math.min(...ys),hiY=Math.max(...ys);
      const s=Math.min((GM.W-110)/Math.max(1,hiX-loX),(GM.H-150)/Math.max(1,hiY-loY),110);
      const r=GM.cv.getBoundingClientRect(),x=GM.W/2+((m[0]+m[2]-loX-hiX)/2)*s,y=GM.H/2+20+((m[1]+m[3]-loY-hiY)/2)*s;
      return [r.left+x*r.width/GM.W,r.top+y*r.height/GM.H];
    }""")
    page.touchscreen.tap(*position)
    page.wait_for_selector("#xpWin:not([hidden])",timeout=10000)
    assert page.evaluate("!!S.lab.tasks['devre-0']")
    page.evaluate("location.hash='lab-yogunluk'")
    page.wait_for_function("GM && GM.x.id==='yogunluk'")
    page.evaluate("startLevel(4)")
    for _ in range(3):
        page.locator('[data-act="crate"][data-v="2"]').tap()
    page.locator('[data-act="sail"]').tap()
    page.wait_for_selector("#xpWin:not([hidden])",timeout=10000)
    assert page.evaluate("!!S.lab.tasks['yogunluk-4']")
    page.evaluate("location.hash='ogren'")
    page.wait_for_function("!GM")

def main():
    server=ThreadingHTTPServer(("127.0.0.1",0),Quiet)
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base=f"http://127.0.0.1:{server.server_port}"
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None,args=["--no-sandbox"])
        for w,h in [(320,640),(390,844),(430,932)]:
            context=browser.new_context(viewport={"width":w,"height":h},device_scale_factor=1,is_mobile=True,has_touch=True,reduced_motion="reduce",color_scheme="dark" if w==430 else "light")
            context.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda error:errors.append(str(error)))
            page.on("console",lambda msg:errors.append(msg.text) if msg.type=="error" and "Failed to load resource" not in msg.text else None)
            page.goto(base)
            page.evaluate("S.share=false;S.sound=false;S.tts=false;S.vib=false;save()")
            if w==390:
                first_lesson(page)
                page.evaluate("if(L)closeLesson()")
            else:
                page.evaluate("S.onb=true;save()")
                page.reload()
            view_routes(page)
            if w==390:
                lab_interactions(page)
            result=render_exercises(page)
            assert result["count"]>0 and not result["issues"],result
            print(f"{w}×{h}: {result['count']} exercise screens, 11 routes, 30 lab levels")
            if w==390:
                robots=page.evaluate("ALL_LESSONS.flatMap(l=>l.ex).filter(e=>e.t==='robot').concat(DAILY.map((e,i)=>Object.assign({t:'robot',id:'daily-'+i},e)))")
                for robot in robots:
                    solve(robot)
                page.evaluate("""e=>{if(L)closeLesson();startMode('preview',{lesson:{id:'test',title:'Test',ex:[Object.assign({},e,{boss:false})]}})}""",robots[0])
                program(page,robots[0])
                # The first exercise ends as soon as the target is reached.
                # Extra commands after the target are intentionally allowed.
                page.evaluate("""e=>{closeLesson();startMode('preview',{lesson:{id:'test',title:'Test',ex:[Object.assign({},e,{boss:false})]}})}""",robots[0])
                for _ in range(3):
                    page.locator('[data-add="f"]').click()
                page.locator("#lbtn").click()
                page.wait_for_function("L.state==='fb'")
                assert page.evaluate("L.lastOk"), "Extra steps after reaching goal must not be penalized"
                # An actual mistake before reaching the target is rejected; keep the draft.
                page.evaluate("""e=>{closeLesson();startMode('preview',{lesson:{id:'test',title:'Test',ex:[Object.assign({},e,{boss:false})]}})}""",robots[0])
                page.locator('[data-add="l"]').click()
                page.locator('#lbtn').click()
                page.wait_for_function("L.state==='fb'")
                assert not page.evaluate("L.lastOk")
                page.locator('#lbtn').click()
                page.wait_for_function("L.state==='q'")
                assert page.locator('[data-del]').count()==1
                print(f"{len(robots)} robot puzzles have complete, valid solutions")
            assert not errors, errors[:10]
            context.close()
        browser.close()
    server.shutdown()
if __name__=="__main__":
    main()
