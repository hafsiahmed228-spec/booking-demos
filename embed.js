(function () {
  var s = document.currentScript;
  if (!s) return;
  var demoUrl = s.getAttribute("data-demo") || "https://ecoverde-booking.surge.sh";
  var label = s.getAttribute("data-label") || "⚡ Instant Quote & 24/7 AI";
  var accent = s.getAttribute("data-accent") || "#10b981";

  var style = document.createElement("style");
  style.textContent =
    "#apx-fab{position:fixed;bottom:20px;right:20px;z-index:2147483646;background:" + accent +
    ";color:#04130d;border:none;border-radius:999px;padding:13px 19px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.38);display:flex;align-items:center;gap:8px;transition:transform .16s ease}" +
    "#apx-fab:hover{transform:translateY(-2px)}" +
    "#apx-overlay{position:fixed;inset:0;z-index:2147483647;background:rgba(4,7,15,.72);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:14px}" +
    "#apx-overlay.open{display:flex}" +
    "#apx-modal{width:100%;max-width:480px;height:86vh;max-height:760px;background:#070a12;border:1px solid rgba(255,255,255,.14);border-radius:18px;overflow:hidden;position:relative;box-shadow:0 24px 60px rgba(0,0,0,.65)}" +
    "#apx-close{position:absolute;top:10px;right:10px;z-index:5;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(15,23,42,.92);color:#fff;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center}" +
    "#apx-frame{width:100%;height:100%;border:none}";
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.id = "apx-fab";
  btn.type = "button";
  btn.textContent = label;

  var ov = document.createElement("div");
  ov.id = "apx-overlay";
  ov.innerHTML =
    '<div id="apx-modal"><button id="apx-close" type="button" aria-label="Close">×</button><iframe id="apx-frame" title="Instant Quote & AI Concierge"></iframe></div>';

  document.body.appendChild(btn);
  document.body.appendChild(ov);

  var loaded = false;
  btn.onclick = function () {
    if (!loaded) {
      document.getElementById("apx-frame").src = demoUrl;
      loaded = true;
    }
    ov.classList.add("open");
  };
  document.getElementById("apx-close").onclick = function () {
    ov.classList.remove("open");
  };
  ov.onclick = function (e) {
    if (e.target === ov) ov.classList.remove("open");
  };
})();
