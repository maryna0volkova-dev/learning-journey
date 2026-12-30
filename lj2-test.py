"""Run: start HTTP server in repo root on port 8765, python lj2-test.py."""
import json, os, tempfile
from playwright.sync_api import sync_playwright
URL=os.environ.get("LJ2_TEST_URL","http://127.0.0.1:8765/")
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),args=["--no-sandbox"])
    errors=[]
    for width in [320,375,430,768,1280]:
        context=browser.new_context(viewport={"width":width,"height":800})
        page=context.new_page()
        page.on("pageerror",lambda e: errors.append(str(e)))
        for route in ["home","schedule","progress","subject/CHM","subject/BEL","reference/GEO","extras/CHM","list/RUS","revision/CHM"]:
            page.goto(URL+"#"+route)
            page.wait_for_selector("h1")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),(width,route)
        context.close()
    phy=browser.new_context(viewport={"width":320,"height":800})
    page=phy.new_page()
    page.goto(URL+"#lesson/DEMO-PHY-01")
    page.get_by_role("button", name="Начать", exact=True).click()
    assert page.locator(".formula-equation").is_visible()
    assert page.locator(".speed-segment").count()==4
    page.get_by_role("slider",name="Время движения в секундах").fill("5")
    assert page.locator(".speed-segment").count()==5
    assert "4 м/с" in page.locator(".speed-calc").inner_text()
    assert page.locator("dialog").count()==0
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    phy.close()
    ctx=browser.new_context(viewport={"width":375,"height":800},accept_downloads=True)
    page=ctx.new_page()
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto(URL+"#lesson/DEMO-CHM-01")
    page.get_by_role("button",name="Начать",exact=True).click()
    page.get_by_text("Название элемента",exact=True).click()
    page.reload()
    assert page.get_by_role("radio",name="Название элемента").is_checked()
    page.get_by_text("Массу тела",exact=True).click()
    page.get_by_role("button",name="Далее",exact=True).click()
    assert page.locator(".figure").is_visible()
    assert page.locator("dialog").count()==0
    assert page.get_by_role("button",name="Развернуть",exact=True).count()==0
    page.get_by_role("button",name="Далее",exact=True).click()
    page.get_by_role("button",name="Подсказка",exact=True).click()
    page.get_by_role("radio",name="2",exact=True).check()
    page.get_by_text("Насколько уверен в ответе?",exact=True).first.click()
    page.get_by_role("radio",name="Уверена",exact=True).check()
    page.get_by_role("radio",name="Самостоятельно",exact=True).check()
    page.get_by_role("button",name="Далее",exact=True).click()
    page.get_by_label("H",exact=True).select_option("Водород")
    page.get_by_label("O",exact=True).select_option("Кислород")
    page.get_by_role("button",name="Далее",exact=True).click()
    page.get_by_role("checkbox").check()
    page.get_by_role("button",name="Далее",exact=True).click()
    assert page.get_by_role("button",name="Подсказка",exact=True).count()==0
    assert page.get_by_text("Справочник",exact=True).count()==0
    page.get_by_label("Запиши ответ").fill("4")
    page.get_by_role("button",name="Завершить",exact=True).click()
    page.get_by_role("radio",name="Понятна",exact=True).check()
    page.get_by_role("button",name="Подтвердить завершение").click()
    def download(label):
        with page.expect_download() as d: page.get_by_role("button",name=label,exact=True).click()
        return json.load(open(d.value.path()))
    r=download("Скачать отчёт"); r2=download("Скачать отчёт")
    assert r==r2 and r["synthetic"] and r["reviewStatus"]=="awaiting_teacher"
    assert r["tasks"][0]["attempts"][0]["answer"]=="Название элемента"
    assert r["tasks"][1]["hintCount"]==1 and r["tasks"][1]["confidence"]=="Уверена"
    assert r["tasks"][3]["status"]=="notebook"
    backup=download("Резервная копия")
    page.on("dialog",lambda dialog:dialog.accept())
    page.get_by_role("button",name="Новая попытка").click()
    ids=page.evaluate("JSON.parse(localStorage.getItem('learning-journey:prototype:v2:synthetic')).lessons['DEMO-CHM-01'].attempts.map(a=>a.submissionId)")
    assert len(set(ids))==2
    ctx2=browser.new_context(accept_downloads=True); page=ctx2.new_page(); page.goto(URL)
    with tempfile.NamedTemporaryFile(suffix=".json",mode="w",delete=False) as f:
        json.dump(backup,f); path=f.name
    page.locator("#import").set_input_files(path);page.get_by_text("Резервная копия восстановлена").wait_for()
    page.goto(URL+"#lesson/DEMO-CHM-01")
    assert download("Скачать отчёт")==r
    os.unlink(path)
    assert not errors,errors
    print("PASS: 5 viewport sizes × 9 routes, resume, answer history, hint, confidence, independence, notebook, final isolation, repeated download, distinct attempt, backup restore.")
