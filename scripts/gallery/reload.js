const revision = Number(document.currentScript.dataset.revision);
function showError(message) {
  let panel = document.getElementById("hota-preview-build-error");
  if (!message) { panel?.remove(); return; }
  if (!panel) {
    panel = document.createElement("pre");
    panel.id = "hota-preview-build-error";
    panel.setAttribute("role","status");
    panel.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9999;max-width:min(40em,90vw);max-height:35vh;overflow:auto;padding:16px;white-space:pre-wrap;background:#fff4e8;color:#652b00;border:1px solid #b95d12";
    document.body.appendChild(panel);
  }
  panel.textContent = "预览构建失败，正在显示上一次可用版本。\n" + message;
}
async function poll() {
  try {
    const response = await fetch("/status",{cache:"no-store"});
    if (!response.ok) return;
    const latest = await response.json();
    if (latest.revision > revision) window.location.reload();
    else showError(latest.error);
  } catch {}
  finally { setTimeout(poll,1000); }
}
setTimeout(poll,1000);
