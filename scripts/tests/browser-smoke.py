import argparse
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--project", required=True)
parser.add_argument("--output", required=True)
args = parser.parse_args()
project = Path(args.project).resolve()
output = Path(args.output).resolve()
output.mkdir(parents=True, exist_ok=True)
chrome = os.environ.get("HOTA_CHROME_PATH", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
errors = []
failed_resources = []
external = []
checks = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=chrome, headless=True, args=["--disable-background-networking"])
    context = browser.new_context(viewport={"width": 1440, "height": 1000}, locale="zh-CN")
    context.route("https://**/*", lambda route: route.abort())
    context.route("http://**/*", lambda route: route.abort())
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("requestfailed", lambda request: failed_resources.append(request.url))
    page.on("request", lambda request: external.append(request.url) if request.url.startswith(("https://", "http://")) else None)
    page.goto((project / "index.page.html").as_uri(), wait_until="load")
    expect(page.locator(".el-table__row")).to_have_count(10)
    expect(page.locator(".el-pagination__total")).to_contain_text("36")
    page.screenshot(path=str(output / "desktop-light.png"), full_page=True)
    checks.append("offline-first render: 10 rows / 36 records")

    page.locator(".el-pagination .btn-next").click()
    expect(page.locator(".el-table__row").first).to_contain_text("边缘网关-11")
    page.get_by_placeholder("搜索设备名称或 IP").fill("边缘网关-02")
    page.get_by_role("button", name="查询", exact=True).click()
    expect(page.locator(".el-table__row")).to_have_count(1)
    expect(page.locator(".el-table__row").first).to_contain_text("边缘网关-02")
    expect(page.locator(".el-pager .is-active")).to_have_text("1")
    page.get_by_role("button", name="重置", exact=True).click()
    expect(page.locator(".el-table__row")).to_have_count(10)
    checks.append("pagination / keyword search / reset stay consistent")

    page.get_by_role("button", name="详情", exact=True).first.click()
    detail = page.get_by_role("dialog", name="设备详情")
    expect(detail).to_be_visible()
    expect(detail).to_contain_text("边缘网关-01")
    page.locator(".el-drawer__close-btn").click()
    expect(detail).not_to_be_visible()

    page.get_by_role("button", name="演示加载失败", exact=True).click()
    expect(page.locator(".hota-state[role='alert']")).to_contain_text("本地演示")
    page.get_by_role("button", name="重试", exact=True).click()
    expect(page.locator(".hota-state[role='alert']")).to_have_count(0)
    expect(page.locator(".el-table__row")).to_have_count(10)
    checks.append("detail drawer and failure/retry")

    page.get_by_role("button", name="新增设备", exact=True).click()
    editor = page.get_by_role("dialog", name="新增设备")
    expect(editor).to_be_visible()
    editor.get_by_role("button", name="保存", exact=True).click()
    expect(page.locator("#device-name-error")).to_have_text("请输入设备名称")
    assert page.evaluate("document.activeElement.id") == "device-name"
    page.locator("#device-name").fill("HOTA 验证设备")
    page.locator("#device-ip").fill("198.51.100.25")
    editor.get_by_role("button", name="保存", exact=True).click()
    expect(editor).not_to_be_visible()
    expect(page.locator(".el-table__row").first).to_contain_text("HOTA 验证设备")
    expect(page.locator(".el-pagination__total")).to_contain_text("37")
    checks.append("validation, first-error focus, create service and refresh")

    page.get_by_role("button", name="切换深色", exact=True).click()
    expect(page.locator("html")).to_have_class("dark")
    page.screenshot(path=str(output / "desktop-dark.png"), full_page=True)
    page.set_viewport_size({"width": 960, "height": 720})
    page.wait_for_timeout(400)
    expect(page.get_by_role("button", name="设备管理", exact=True)).to_be_visible()
    assert page.evaluate("getComputedStyle(document.documentElement).fontSize") == "16px"
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
    page.screenshot(path=str(output / "narrow-dark.png"), full_page=True)
    checks.append("dark theme / narrow reflow / stable 16px root / no page overflow")

    page.get_by_role("button", name="运行概览", exact=True).click()
    expect(page.locator(".ict-chart svg")).to_be_visible()
    segments = page.locator("input[aria-label^='ipv6 segment']")
    expect(segments).to_have_count(8)
    assert segments.nth(2).input_value() == "0" and segments.nth(7).input_value() == "1"
    page.screenshot(path=str(output / "overview-narrow-dark.png"), full_page=True)
    checks.append("chart renders and IPv6 :: expands")

    actions = page.locator(".hota-button-actions")
    expect(actions.get_by_role("button")).to_have_text(["预览", "确认"])
    actions.get_by_role("button", name="确认", exact=True).click()
    expect(page.get_by_role("status")).to_have_text("已点击确认")
    page.get_by_role("button", name="设备管理", exact=True).click()
    expect(page.locator(".el-table__row")).to_have_count(10)
    checks.append("button actions and view navigation")

    assert not errors, errors
    assert not failed_resources, failed_resources
    assert not external, external
    context.close()
    browser.close()
report = {"checks": checks, "pageErrors": errors, "failedResources": failed_resources, "externalRequests": external}
(output / "browser-results.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(report, ensure_ascii=False, indent=2))
