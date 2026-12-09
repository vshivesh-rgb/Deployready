// Animated workflow demos moved out of index.html during the publication refactor.
// Kept for reuse on the blueprint pages: initMarkdownDemo() renders into #mdContainer,
// initRevIntelDemo() renders into #riContainer. The claims demo is clarity_ai_real_demo.html.
// ── Demo ──
// ── Tab switching ──
let activeImplTab = 0;
let mdInited = false;
let riInited = false;

function switchImplTab(idx) {
  if(idx === activeImplTab) return;
  activeImplTab = idx;
  document.querySelectorAll('.impl-tab').forEach((t,i)=>t.classList.toggle('act',i===idx));
  document.querySelectorAll('.impl-tab-panel').forEach((p,i)=>p.classList.toggle('act',i===idx));
  if(idx===1 && !mdInited){ initMarkdownDemo(); mdInited=true; }
  if(idx===2 && !riInited){ initRevIntelDemo(); riInited=true; }
}

// ── Markdown Demo (Tab 2) — lazy init ──
function initMarkdownDemo(){
  document.getElementById('mdContainer').innerHTML = `
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
.dw{width:100%;background:#f5f6f8;border-radius:12px;overflow:hidden;font-family:'Inter',system-ui,sans-serif;position:relative;box-shadow:0 8px 40px rgba(0,0,0,0.12),0 1px 3px rgba(0,0,0,0.08);}

/* Browser chrome */
.bc{background:#ffffff;padding:10px 16px 10px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #e5e7eb;}
.dots{display:flex;gap:6px;}
.dot{width:11px;height:11px;border-radius:50%;}
.dot-r{background:#ff5f57;}.dot-y{background:#febc2e;}.dot-g{background:#28c840;}
.ub{flex:1;background:#f3f4f6;border-radius:6px;padding:5px 14px;font-size:11px;color:#9ca3af;display:flex;align-items:center;gap:6px;font-family:'Inter',sans-serif;}
.ud{color:#374151;font-weight:500;}.up{color:#9ca3af;}
.dm{background:#fef3c7;color:#92400e;font-size:8px;padding:2px 8px;border-radius:4px;font-weight:600;letter-spacing:0.5px;border:1px solid #fde68a;}

/* Sidebar + main layout */
.layout{display:grid;grid-template-columns:180px 1fr;min-height:520px;}

/* Sidebar */
.sidebar{background:#ffffff;border-right:1px solid #e5e7eb;padding:16px 0;display:flex;flex-direction:column;}
.sb-logo{padding:0 16px 16px;border-bottom:1px solid #f3f4f6;margin-bottom:8px;}
.sb-logo-text{font-size:14px;font-weight:700;color:#111827;letter-spacing:-0.3px;}
.sb-logo-text span{color:#166534;}
.sb-logo-sub{font-size:9px;color:#9ca3af;letter-spacing:0.5px;text-transform:uppercase;margin-top:2px;}
.sb-section{font-size:9px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;padding:8px 16px 4px;}
.sb-item{display:flex;align-items:center;gap:8px;padding:7px 16px;font-size:11px;color:#6b7280;cursor:pointer;transition:all 0.15s;border-left:2px solid transparent;font-weight:500;}
.sb-item:hover{background:#f9fafb;color:#111827;}
.sb-item.a{background:#f0fdf4;color:#166534;border-left-color:#166534;font-weight:600;}
.sb-icon{width:14px;height:14px;opacity:0.7;}
.sb-badge{margin-left:auto;font-size:8px;background:#fef3c7;color:#92400e;padding:1px 5px;border-radius:8px;font-weight:600;}
.sb-badge.g{background:#dcfce7;color:#166534;}
.sidebar-bottom{margin-top:auto;padding:12px 16px;border-top:1px solid #f3f4f6;}
.sb-user{display:flex;align-items:center;gap:8px;}
.sb-avatar{width:26px;height:26px;border-radius:50%;background:#166534;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;}
.sb-uname{font-size:10px;color:#374151;font-weight:500;}
.sb-urole{font-size:8px;color:#9ca3af;}

/* Main content */
.main{background:#f5f6f8;overflow:hidden;position:relative;}
.topbar{background:#ffffff;border-bottom:1px solid #e5e7eb;padding:10px 20px;display:flex;align-items:center;justify-content:space-between;}
.tb-title{font-size:13px;font-weight:600;color:#111827;}
.tb-sub{font-size:10px;color:#9ca3af;margin-top:1px;}
.tb-actions{display:flex;gap:6px;align-items:center;}
.tb-btn{padding:5px 12px;border-radius:5px;font-size:10px;font-weight:600;border:none;cursor:pointer;font-family:'Inter',sans-serif;}
.tb-btn-p{background:#166534;color:#fff;}
.tb-btn-s{background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;}
.tb-tag{font-size:8px;background:#fef3c7;color:#92400e;padding:3px 8px;border-radius:12px;font-weight:600;border:1px solid #fde68a;display:flex;align-items:center;gap:4px;}
.tb-tag::before{content:'';width:5px;height:5px;border-radius:50%;background:#f59e0b;display:inline-block;}

/* Content area */
.co{padding:16px 20px;height:100%;overflow:hidden;}

/* Frames */
.df{position:absolute;inset:0;opacity:0;transition:opacity 0.6s ease;display:flex;flex-direction:column;}
.df.act{opacity:1;position:relative;}

/* Scene cards */
.sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#ffffff;z-index:10;opacity:0;transition:opacity 0.4s ease;pointer-events:none;}
.sc.act{opacity:1;}
.sc-pill{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#fff;background:#166534;padding:4px 14px;border-radius:20px;margin-bottom:14px;}
.sc-title{font-size:24px;font-weight:700;color:#111827;text-align:center;line-height:1.25;max-width:360px;letter-spacing:-0.5px;}
.sc-sub{font-size:12px;color:#6b7280;margin-top:8px;text-align:center;line-height:1.6;max-width:320px;}
.sc-divider{width:40px;height:2px;background:#166534;margin:14px auto;}

/* KPI cards */
.kr{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px;}
.kc{background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;opacity:0;transform:translateY(8px);transition:opacity 0.4s ease,transform 0.4s ease;}
.kc.show{opacity:1;transform:translateY(0);}
.kc.warn{border-top:2px solid #f59e0b;}
.kc.danger{border-top:2px solid #ef4444;}
.kc.good{border-top:2px solid #166534;}
.kl{font-size:8px;color:#6b7280;margin-bottom:4px;font-weight:500;text-transform:uppercase;letter-spacing:0.5px;}
.kv{font-size:16px;font-weight:700;color:#111827;letter-spacing:-0.5px;font-family:'JetBrains Mono',monospace;}
.kd{font-size:8px;margin-top:3px;font-weight:500;}
.kd.g{color:#166534;}.kd.r{color:#ef4444;}.kd.a{color:#f59e0b;}

/* Table */
.tbl-wrap{background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:10px;}
.tbl-header{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #f3f4f6;}
.tbl-title{font-size:11px;font-weight:600;color:#111827;}
.tbl-meta{font-size:9px;color:#9ca3af;}
.tbl-th{display:grid;grid-template-columns:1.8fr 0.6fr 0.6fr 0.7fr 0.8fr 0.9fr 1fr 1fr;padding:6px 14px;font-size:8px;color:#9ca3af;border-bottom:1px solid #f3f4f6;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;background:#f9fafb;}
.tbl-row{display:grid;grid-template-columns:1.8fr 0.6fr 0.6fr 0.7fr 0.8fr 0.9fr 1fr 1fr;padding:8px 14px;border-bottom:1px solid #f9fafb;align-items:center;font-size:9px;color:#6b7280;opacity:0;transform:translateX(-6px);transition:opacity 0.35s ease,transform 0.35s ease;}
.tbl-row.show{opacity:1;transform:translateX(0);}
.tbl-row.hl{background:#fffbeb;}
.tbl-row.focus{background:#f0fdf4;border-left:3px solid #166534;}
.sku-name{font-size:9px;font-weight:600;color:#111827;font-family:'JetBrains Mono',monospace;}
.sku-desc{font-size:8px;color:#9ca3af;font-weight:400;font-family:'Inter',sans-serif;}
.age-chip{padding:2px 6px;border-radius:4px;font-size:8px;font-weight:600;font-family:'JetBrains Mono',monospace;}
.age-r{background:#fee2e2;color:#991b1b;}
.age-a{background:#fef3c7;color:#92400e;}
.age-g{background:#dcfce7;color:#166534;}
.st-bar{height:4px;background:#f3f4f6;border-radius:2px;overflow:hidden;width:48px;display:inline-block;}
.st-fill{height:100%;border-radius:2px;transition:width 1s ease;}
.act-chip{font-size:8px;font-weight:700;padding:2px 7px;border-radius:4px;}
.act-r{background:#fef3c7;color:#92400e;}
.act-g{background:#dcfce7;color:#166534;}

/* Two-col */
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.three-col{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;}

/* Card base */
.card{background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;padding:12px;opacity:0;transform:translateY(6px);transition:opacity 0.4s ease,transform 0.4s ease;}
.card.show{opacity:1;transform:translateY(0);}
.card-title{font-size:9px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;}
.card-title-tag{font-size:8px;color:#166534;background:#dcfce7;padding:2px 6px;border-radius:4px;font-weight:600;text-transform:none;letter-spacing:0;}

/* AI recommendation */
.ai-panel{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:12px;margin-bottom:10px;opacity:0;transform:translateY(8px);transition:opacity 0.5s ease,transform 0.5s ease;}
.ai-panel.show{opacity:1;transform:translateY(0);}
.ai-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}
.ai-label{font-size:9px;font-weight:700;color:#166534;text-transform:uppercase;letter-spacing:0.8px;display:flex;align-items:center;gap:5px;}
.ai-conf{font-size:9px;background:#166534;color:#fff;padding:3px 8px;border-radius:12px;font-weight:600;}
.ai-rec-text{font-size:13px;font-weight:700;color:#111827;margin-bottom:5px;letter-spacing:-0.3px;}
.ai-rec-text em{color:#166534;font-style:normal;}
.ai-reason{font-size:9px;color:#374151;line-height:1.7;}

/* Markdown options */
.md-option{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:6px;margin-bottom:4px;border:1px solid #f3f4f6;opacity:0;transition:opacity 0.3s ease;}
.md-option.show{opacity:1;}
.md-option.recommended{background:#f0fdf4;border-color:#bbf7d0;}
.md-option.insufficient{background:#fff7ed;border-color:#fed7aa;}
.md-option.aggressive{background:#fef2f2;border-color:#fecaca;}
.md-depth{font-size:13px;font-weight:700;font-family:'JetBrains Mono',monospace;}
.md-price{font-size:9px;color:#6b7280;}
.md-st{font-size:9px;font-weight:600;}
.md-margin-txt{font-size:8px;}
.md-tag{font-size:8px;font-weight:700;padding:2px 7px;border-radius:4px;}
.tag-rec{background:#166534;color:#fff;}
.tag-insuf{background:#fed7aa;color:#92400e;}
.tag-bad{background:#fecaca;color:#991b1b;}

/* Elasticity SVG */
.elas-wrap{background:#f9fafb;border-radius:6px;padding:8px;margin-bottom:8px;opacity:0;transition:opacity 0.4s ease;}
.elas-wrap.show{opacity:1;}

/* Simulator table */
.sim-row-item{display:grid;grid-template-columns:1.6fr 0.6fr 0.7fr 0.5fr 0.6fr 0.8fr;gap:4px;padding:6px 10px;border-bottom:1px solid #f3f4f6;align-items:center;font-size:9px;color:#6b7280;opacity:0;transform:translateX(-4px);transition:opacity 0.3s ease,transform 0.3s ease;}
.sim-row-item.show{opacity:1;transform:translateX(0);}
.sim-row-item.approved{background:#f0fdf4;}
.sim-sku{font-family:'JetBrains Mono',monospace;font-size:8px;font-weight:600;color:#111827;}
.sim-cat{font-size:7px;color:#9ca3af;}
.sim-price-old{color:#9ca3af;text-decoration:line-through;font-family:'JetBrains Mono',monospace;font-size:8px;}
.sim-price-new{color:#166534;font-weight:700;font-family:'JetBrains Mono',monospace;font-size:9px;}
.sim-depth{font-weight:700;color:#f59e0b;font-family:'JetBrains Mono',monospace;}
.sim-margin.ok{color:#166534;font-weight:600;}
.sim-margin.warn{color:#f59e0b;}
.sim-margin.bad{color:#ef4444;}
.approve-btn{padding:3px 8px;border-radius:4px;font-size:8px;font-weight:700;border:none;cursor:pointer;background:#dcfce7;color:#166534;font-family:'Inter',sans-serif;}
.approve-btn.approved{background:#166534;color:#fff;}

/* Waterfall */
.wf{display:flex;align-items:flex-end;gap:4px;height:80px;margin:8px 0 4px;}
.wf-col{display:flex;flex-direction:column;align-items:center;gap:3px;flex:1;}
.wf-bar2{width:100%;border-radius:3px 3px 0 0;opacity:0;transition:height 0.8s ease,opacity 0.4s ease;}
.wf-bar2.show{opacity:1;}
.wf-lbl{font-size:7px;color:#9ca3af;text-align:center;line-height:1.3;}

/* Approval */
.appr-steps{display:flex;align-items:flex-start;gap:0;margin-bottom:14px;}
.appr-step{flex:1;display:flex;flex-direction:column;align-items:center;position:relative;}
.appr-step::after{content:'';position:absolute;top:14px;left:50%;width:100%;height:1.5px;background:#e5e7eb;z-index:0;}
.appr-step:last-child::after{display:none;}
.appr-circle{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;position:relative;z-index:1;transition:all 0.4s ease;}
.apc-done{background:#dcfce7;border:2px solid #166534;color:#166534;}
.apc-active{background:#166534;border:2px solid #166534;color:#fff;animation:gpulse 1.5s infinite;}
@keyframes gpulse{0%,100%{box-shadow:0 0 0 0 rgba(22,101,52,0.3)}50%{box-shadow:0 0 0 6px rgba(22,101,52,0)}}
.apc-pending{background:#f9fafb;border:2px solid #e5e7eb;color:#9ca3af;}
.appr-lbl{font-size:8px;color:#6b7280;text-align:center;margin-top:5px;line-height:1.4;font-weight:500;}
.appr-active-txt{color:#166534;font-weight:700;}

/* POS rows */
.pos-item{display:flex;align-items:center;justify-content:space-between;padding:7px 12px;background:#f9fafb;border-radius:6px;margin-bottom:4px;border:1px solid #f3f4f6;opacity:0;transform:translateY(4px);transition:opacity 0.3s,transform 0.3s;}
.pos-item.show{opacity:1;transform:translateY(0);}
.pos-item.live{background:#f0fdf4;border-color:#bbf7d0;}
.pos-store{font-size:10px;font-weight:600;color:#111827;}
.pos-sku{font-size:8px;color:#9ca3af;font-family:'JetBrains Mono',monospace;}
.pos-price-old{font-size:9px;color:#9ca3af;text-decoration:line-through;}
.pos-price-new{font-size:10px;font-weight:700;color:#166534;font-family:'JetBrains Mono',monospace;}
.pos-chip{font-size:8px;font-weight:600;padding:3px 8px;border-radius:12px;}
.chip-live{background:#dcfce7;color:#166534;}
.chip-sched{background:#f3f4f6;color:#9ca3af;}

/* Audit trail */
.audit-row{display:flex;gap:8px;padding:5px 0;border-bottom:1px solid #f3f4f6;font-size:9px;opacity:0;transition:opacity 0.3s;}
.audit-row.show{opacity:1;}
.audit-row:last-child{border-bottom:none;}
.audit-time{color:#9ca3af;font-family:'JetBrains Mono',monospace;flex-shrink:0;font-size:8px;}
.audit-text{color:#374151;}
.audit-text.success{color:#166534;font-weight:600;}

/* Summary strip */
.summary-strip{background:#111827;border-radius:8px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;margin-top:8px;opacity:0;transition:opacity 0.5s ease;}
.summary-strip.show{opacity:1;}
.ss-item{text-align:center;}
.ss-num{font-size:18px;font-weight:700;color:#fff;font-family:'JetBrains Mono',monospace;letter-spacing:-0.5px;}
.ss-lbl{font-size:8px;color:#6b7280;margin-top:2px;text-transform:uppercase;letter-spacing:0.5px;}
.ss-num.g{color:#4ade80;}
.ss-divider{width:1px;height:36px;background:#374151;}

/* Progress bar */
.pb{position:absolute;bottom:0;left:0;height:3px;background:linear-gradient(90deg,#166534,#4ade80);transition:width linear;z-index:50;border-radius:0 2px 2px 0;}

/* Caption bar */
.cap{background:#ffffff;border-top:1px solid #e5e7eb;padding:0 20px;min-height:64px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-shrink:0;}
.cm{font-size:16px;font-weight:700;color:#111827;letter-spacing:-0.3px;opacity:0;transition:opacity 0.4s ease;line-height:1.3;flex:1;}
.cm.v{opacity:1;}
.cm em{color:#166534;font-style:normal;}
.cm strong{color:#166534;font-style:normal;}
.sds{display:flex;gap:6px;align-items:center;flex-shrink:0;}
.sdt{width:6px;height:6px;border-radius:50%;background:#e5e7eb;transition:background 0.3s;}
.sdt.a{background:#166534;}

/* AI Scan scene */
.scan-scene{position:absolute;inset:0;background:#ffffff;z-index:15;opacity:0;transition:opacity 0.4s ease;pointer-events:none;display:flex;flex-direction:column;}
.scan-scene.act{opacity:1;}
.scan-topbar{background:#f9fafb;border-bottom:1px solid #e5e7eb;padding:10px 20px;display:flex;align-items:center;justify-content:space-between;}
.scan-content{padding:16px 20px;flex:1;display:flex;flex-direction:column;gap:10px;}
.scan-header{display:flex;align-items:center;gap:10px;margin-bottom:4px;}
.scan-spinner{width:18px;height:18px;border:2px solid #e5e7eb;border-top-color:#166534;border-radius:50%;animation:spin 0.8s linear infinite;flex-shrink:0;}
@keyframes spin{to{transform:rotate(360deg)}}
.scan-title{font-size:13px;font-weight:600;color:#111827;}
.scan-sub{font-size:10px;color:#9ca3af;}
.scan-progress-wrap{background:#f3f4f6;border-radius:6px;height:6px;overflow:hidden;margin-bottom:2px;}
.scan-progress-fill{height:100%;background:linear-gradient(90deg,#166534,#4ade80);border-radius:6px;width:0%;transition:width 0.1s linear;}
.scan-progress-lbl{font-size:9px;color:#9ca3af;display:flex;justify-content:space-between;}
.scan-log{background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;flex:1;overflow:hidden;}
.scan-log-title{font-size:9px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:8px;}
.scan-log-row{display:flex;align-items:center;gap:8px;padding:4px 0;border-bottom:1px solid #f3f4f6;font-size:9px;opacity:0;transition:opacity 0.3s ease;}
.scan-log-row.show{opacity:1;}
.scan-log-row:last-child{border-bottom:none;}
.scan-log-icon{width:14px;height:14px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:8px;}
.sli-ok{background:#dcfce7;color:#166534;}
.sli-warn{background:#fef3c7;color:#92400e;}
.sli-scan{background:#dbeafe;color:#1d4ed8;animation:dp2 1s infinite;}
@keyframes dp2{0%,100%{opacity:1}50%{opacity:0.4}}
.scan-log-text{color:#374151;font-weight:500;}
.scan-log-meta{margin-left:auto;color:#9ca3af;font-size:8px;font-family:'JetBrains Mono',monospace;}
.scan-emerging{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px;}
.scan-em-card{background:#ffffff;border:1px solid #e5e7eb;border-radius:6px;padding:8px 10px;opacity:0;transform:translateY(4px);transition:opacity 0.35s ease,transform 0.35s ease;}
.scan-em-card.show{opacity:1;transform:translateY(0);}
.scan-em-card.flagged{border-top:2px solid #ef4444;}
.scan-em-card.warn{border-top:2px solid #f59e0b;}
.scan-em-card.ok{border-top:2px solid #166534;}
.scan-em-num{font-size:18px;font-weight:700;color:#111827;font-family:'JetBrains Mono',monospace;letter-spacing:-0.5px;}
.scan-em-lbl{font-size:8px;color:#6b7280;margin-top:2px;}
.scan-em-delta{font-size:8px;font-weight:600;margin-top:3px;}
.scan-result{background:#111827;border-radius:8px;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;opacity:0;transition:opacity 0.5s ease;}
.scan-result.show{opacity:1;}
.scan-result-left{display:flex;align-items:center;gap:10px;}
.scan-result-icon{width:32px;height:32px;border-radius:50%;background:#166534;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;}
.scan-result-text{font-size:12px;font-weight:700;color:#fff;letter-spacing:-0.2px;}
.scan-result-sub{font-size:9px;color:#6b7280;margin-top:2px;}
.scan-result-action{background:#166534;color:#fff;border:none;padding:6px 14px;border-radius:5px;font-size:10px;font-weight:700;cursor:pointer;font-family:'Inter',sans-serif;}

/* Approved badge overlay *//* Approved badge overlay */
.appr-overlay{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff;border:1px solid #bbf7d0;border-radius:12px;padding:20px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.15);z-index:20;opacity:0;pointer-events:none;transition:opacity 0.4s ease;min-width:240px;}
.appr-overlay.show{opacity:1;}
.appr-overlay-icon{width:44px;height:44px;border-radius:50%;background:#dcfce7;border:2px solid #166534;display:flex;align-items:center;justify-content:center;font-size:18px;margin:0 auto 10px;}
.appr-overlay-title{font-size:13px;font-weight:700;color:#166534;margin-bottom:4px;}
.appr-overlay-sub{font-size:10px;color:#6b7280;line-height:1.6;}
</style>

<div class="dw">
  <!-- Browser chrome -->
  <div class="bc">
    <div class="dots"><div class="dot dot-r"></div><div class="dot dot-y"></div><div class="dot dot-g"></div></div>
    <div class="ub"><span style="color:#9ca3af;">🔒</span><span class="ud">markdowniq.internal</span><span class="up" id="durl">/clearance-planner</span></div>
    <div class="dm">DEMO MODE</div>
  </div>

  <!-- App layout -->
  <div class="layout">
    <!-- Sidebar -->
    <div class="sidebar">
      <div class="sb-logo">
        <div class="sb-logo-text"><span>Markdown</span>IQ</div>
        <div class="sb-logo-sub">Clearance Intelligence</div>
      </div>
      <div class="sb-section">Planning</div>
      <div class="sb-item a" id="sb0">
        <svg class="sb-icon" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1" fill="#166534"/><rect x="9" y="1" width="6" height="6" rx="1" fill="#d1fae5"/><rect x="1" y="9" width="6" height="6" rx="1" fill="#d1fae5"/><rect x="9" y="9" width="6" height="6" rx="1" fill="#d1fae5"/></svg>
        Clearance Planner
        <span class="sb-badge">847</span>
      </div>
      <div class="sb-item" id="sb1">
        <svg class="sb-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="#6b7280" stroke-width="1.5"/><path d="M5 8l2 2 4-4" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round"/></svg>
        AI Recommendations
        <span class="sb-badge">798</span>
      </div>
      <div class="sb-item" id="sb2">
        <svg class="sb-icon" viewBox="0 0 16 16" fill="none"><path d="M2 12 L5 8 L8 10 L11 5 L14 3" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round"/></svg>
        Margin Simulator
      </div>
      <div class="sb-section">Execution</div>
      <div class="sb-item" id="sb3">
        <svg class="sb-icon" viewBox="0 0 16 16" fill="none"><rect x="1" y="4" width="14" height="10" rx="1.5" stroke="#6b7280" stroke-width="1.5"/><path d="M5 4V3a3 3 0 016 0v1" stroke="#6b7280" stroke-width="1.5"/></svg>
        Approval & POS Push
        <span class="sb-badge" style="background:#fef3c7;color:#92400e;">1</span>
      </div>
      <div class="sb-item">
        <svg class="sb-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="#6b7280" stroke-width="1.5"/><path d="M8 5v3l2 2" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round"/></svg>
        Audit Trail
      </div>
      <div class="sidebar-bottom">
        <div class="sb-user">
          <div class="sb-avatar">RM</div>
          <div><div class="sb-uname">R. Mehta</div><div class="sb-urole">Head of Merchandising</div></div>
        </div>
      </div>
    </div>

    <!-- Main area -->
    <div class="main">
      <div style="position:relative;height:100%;display:flex;flex-direction:column;">

        <!-- SCAN SCENE: AI overnight analysis -->
        <div class="scan-scene" id="scanScene">
          <div class="scan-topbar">
            <div><div class="tb-title">MarkdownIQ — AI Inventory Scan</div><div class="tb-sub">Overnight analysis · SS26 Summer · 12,847 SKUs</div></div>
            <div class="tb-actions"><div class="tb-tag" id="scanTag">Scanning...</div></div>
          </div>
          <div class="scan-content">
            <!-- Progress -->
            <div>
              <div class="scan-header">
                <div class="scan-spinner" id="scanSpinner"></div>
                <div><div class="scan-title" id="scanTitle">Scanning inventory — checking sell-through against targets</div><div class="scan-sub" id="scanSubtitle">Analysing 12,847 SKUs across 47 stores · Week 21 · SS26</div></div>
              </div>
              <div class="scan-progress-wrap"><div class="scan-progress-fill" id="scanFill"></div></div>
              <div class="scan-progress-lbl"><span id="scanCount">0 SKUs scanned</span><span id="scanPct">0%</span></div>
            </div>
            <!-- Scan log -->
            <div class="scan-log">
              <div class="scan-log-title">Live Detection Log</div>
              <div class="scan-log-row" id="sl1"><div class="scan-log-icon sli-ok">✓</div><span class="scan-log-text">Footwear · 2,140 SKUs · Sell-through on track</span><span class="scan-log-meta">avg 61%</span></div>
              <div class="scan-log-row" id="sl2"><div class="scan-log-icon sli-ok">✓</div><span class="scan-log-text">Accessories · 1,820 SKUs · Within target range</span><span class="scan-log-meta">avg 58%</span></div>
              <div class="scan-log-row" id="sl3"><div class="scan-log-icon sli-warn">⚠</div><span class="scan-log-text">Tops · 3,240 SKUs · <strong style="color:#92400e;">847 SKUs below 40% sell-through</strong></span><span class="scan-log-meta">avg 38%</span></div>
              <div class="scan-log-row" id="sl4"><div class="scan-log-icon sli-warn">⚠</div><span class="scan-log-text">Bottoms · 2,180 SKUs · 312 SKUs ageing past 60 days</span><span class="scan-log-meta">avg 44%</span></div>
              <div class="scan-log-row" id="sl5"><div class="scan-log-icon sli-ok">✓</div><span class="scan-log-text">Dresses · 1,940 SKUs · Seasonal mix healthy</span><span class="scan-log-meta">avg 55%</span></div>
              <div class="scan-log-row" id="sl6"><div class="scan-log-icon sli-scan">●</div><span class="scan-log-text">Outerwear · 1,527 SKUs · Scanning...</span><span class="scan-log-meta">—</span></div>
            </div>
            <!-- Emerging numbers -->
            <div class="scan-emerging">
              <div class="scan-em-card flagged" id="sec1"><div class="scan-em-num" id="secn1">0</div><div class="scan-em-lbl">SKUs at risk</div><div class="scan-em-delta" style="color:#ef4444;">↓ below sell-thru target</div></div>
              <div class="scan-em-card warn" id="sec2"><div class="scan-em-num" id="secn2">₹0</div><div class="scan-em-lbl">Margin at risk</div><div class="scan-em-delta" style="color:#f59e0b;">If no action taken</div></div>
              <div class="scan-em-card ok" id="sec3"><div class="scan-em-num" id="secn3">0%</div><div class="scan-em-lbl">AI rec coverage</div><div class="scan-em-delta" style="color:#166534;">SKUs with rec ready</div></div>
            </div>
            <!-- Result strip -->
            <div class="scan-result" id="scanResult">
              <div class="scan-result-left">
                <div class="scan-result-icon">✓</div>
                <div><div class="scan-result-text">Scan complete · 847 SKUs flagged · AI recommendations ready</div><div class="scan-result-sub">Sorted by recovery opportunity · Margin floor applied · Ready for merchant review</div></div>
              </div>
              <button class="scan-result-action" id="scanCTA">Review Now →</button>
            </div>
          </div>
        </div>

        <!-- Scene card: Intro -->
        <div class="sc act" id="sc0">
          <div class="sc-pill">MarkdownIQ · Retail Clearance Intelligence</div>
          <div class="sc-title">AI-powered markdown planning.<br/>Built for merchandising teams.</div>
          <div class="sc-divider"></div>
          <div class="sc-sub">Replaces Excel. Surfaces optimal clearance depth.<br/>Margin-floor guardrails. One-click POS push.</div>
        </div>

        <!-- FRAME 1: Clearance Planner -->
        <div class="df" id="df1" style="position:absolute;inset:0;flex-direction:column;">
          <div class="topbar">
            <div><div class="tb-title">Clearance Planner — SS26 Summer</div><div class="tb-sub">Week 21 · 847 SKUs flagged · 24 days to season end</div></div>
            <div class="tb-actions">
              <div class="tb-tag">⚠ 847 SKUs past threshold</div>
              <button class="tb-btn tb-btn-p">Run AI Analysis</button>
            </div>
          </div>
          <div class="co" style="overflow-y:auto;">
            <!-- KPIs -->
            <div class="kr" id="kpis1">
              <div class="kc danger" id="k1"><div class="kl">At-Risk Value</div><div class="kv">₹4.2Cr</div><div class="kd r">847 SKUs flagged</div></div>
              <div class="kc danger" id="k2"><div class="kl">Avg Sell-Through</div><div class="kv">38%</div><div class="kd r">↓ vs 62% target</div></div>
              <div class="kc warn" id="k3"><div class="kl">Days to Season End</div><div class="kv">24d</div><div class="kd a">Action needed now</div></div>
              <div class="kc danger" id="k4"><div class="kl">Margin at Risk</div><div class="kv">₹1.8Cr</div><div class="kd r">If no action</div></div>
              <div class="kc good" id="k5"><div class="kl">AI Rec Coverage</div><div class="kv">94%</div><div class="kd g">798 SKUs ready</div></div>
            </div>
            <!-- Table -->
            <div class="tbl-wrap">
              <div class="tbl-header">
                <div class="tbl-title">Flagged Inventory — Sorted by Recovery Opportunity</div>
                <div class="tbl-meta">Showing 5 of 847 · <span style="color:#166534;font-weight:600;">AI recs available</span></div>
              </div>
              <div class="tbl-th"><span>SKU / Description</span><span>Cat.</span><span>Age</span><span>Units</span><span>Sell-Thru</span><span>Price</span><span>AI Action</span><span>Est. Recovery</span></div>
              <div class="tbl-row hl" id="r1">
                <div><div class="sku-name">WS-LIN-BLU-M</div><div class="sku-desc">Linen Shirt Blue M</div></div>
                <span>Tops</span>
                <span><span class="age-chip age-r">84d</span></span>
                <span>312</span>
                <span><div class="st-bar"><div class="st-fill" id="sf1" style="width:0%;background:#ef4444;"></div></div> <span style="font-size:8px;color:#ef4444;">22%</span></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;">₹2,499</span>
                <span><span class="act-chip act-r">↓ 40% off</span></span>
                <span style="color:#166534;font-weight:700;font-size:9px;">₹4.67L</span>
              </div>
              <div class="tbl-row hl" id="r2">
                <div><div class="sku-name">TR-CHN-KHK-32</div><div class="sku-desc">Chino Khaki W32</div></div>
                <span>Bottoms</span>
                <span><span class="age-chip age-r">91d</span></span>
                <span>189</span>
                <span><div class="st-bar"><div class="st-fill" id="sf2" style="width:0%;background:#ef4444;"></div></div> <span style="font-size:8px;color:#ef4444;">31%</span></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;">₹3,299</span>
                <span><span class="act-chip act-r">↓ 35% off</span></span>
                <span style="color:#166534;font-weight:700;font-size:9px;">₹4.03L</span>
              </div>
              <div class="tbl-row" id="r3">
                <div><div class="sku-name">DR-FLR-YLW-S</div><div class="sku-desc">Floral Dress Yellow S</div></div>
                <span>Dresses</span>
                <span><span class="age-chip age-a">62d</span></span>
                <span>94</span>
                <span><div class="st-bar"><div class="st-fill" id="sf3" style="width:0%;background:#f59e0b;"></div></div> <span style="font-size:8px;color:#f59e0b;">48%</span></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;">₹4,199</span>
                <span><span class="act-chip act-r">↓ 20% off</span></span>
                <span style="color:#166534;font-weight:700;font-size:9px;">₹1.59L</span>
              </div>
              <div class="tbl-row" id="r4">
                <div><div class="sku-name">JK-DNM-BLK-L</div><div class="sku-desc">Denim Jacket Black L</div></div>
                <span>Outwear</span>
                <span><span class="age-chip age-a">55d</span></span>
                <span>67</span>
                <span><div class="st-bar"><div class="st-fill" id="sf4" style="width:0%;background:#f59e0b;"></div></div> <span style="font-size:8px;color:#f59e0b;">41%</span></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;">₹5,999</span>
                <span><span class="act-chip act-r">↓ 25% off</span></span>
                <span style="color:#166534;font-weight:700;font-size:9px;">₹2.39L</span>
              </div>
              <div class="tbl-row" id="r5">
                <div><div class="sku-name">SH-PPR-WHT-41</div><div class="sku-desc">Slip-on White 41</div></div>
                <span>Footwear</span>
                <span><span class="age-chip age-g">38d</span></span>
                <span>143</span>
                <span><div class="st-bar"><div class="st-fill" id="sf5" style="width:0%;background:#166534;"></div></div> <span style="font-size:8px;color:#166534;">58%</span></span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:9px;">₹2,199</span>
                <span><span class="act-chip act-g">Hold price</span></span>
                <span style="color:#9ca3af;font-size:9px;">—</span>
              </div>
            </div>
            <div style="font-size:9px;color:#9ca3af;text-align:right;">+ 842 more SKUs · <span style="color:#166534;font-weight:600;">Export full list →</span></div>
          </div>
        </div>

        <!-- SCENE 1 -->
        <div class="sc" id="sc1">
          <div class="sc-pill">Module 02</div>
          <div class="sc-title">AI Markdown Recommendations</div>
          <div class="sc-divider"></div>
          <div class="sc-sub">Elasticity-adjusted · margin-floor guardrails<br/>Confidence-scored per SKU</div>
        </div>

        <!-- FRAME 2: AI Recommendations -->
        <div class="df" id="df2" style="position:absolute;inset:0;flex-direction:column;">
          <div class="topbar">
            <div><div class="tb-title">AI Recommendations — WS-LIN-BLU-M</div><div class="tb-sub">Linen Shirt Blue M · 312 units · 84 days aged · HIGH PRIORITY</div></div>
            <div class="tb-actions">
              <button class="tb-btn tb-btn-s">← Back to list</button>
              <button class="tb-btn tb-btn-p">Apply Recommendation</button>
            </div>
          </div>
          <div class="co" style="overflow-y:auto;">
            <!-- AI panel -->
            <div class="ai-panel" id="aip">
              <div class="ai-header">
                <div class="ai-label">✦ AI Recommendation Engine</div>
                <div class="ai-conf">Confidence: 91%</div>
              </div>
              <div class="ai-rec-text">Recommend <em>40% markdown</em> → New price ₹1,499 · Push by Thursday Week 21</div>
              <div class="ai-reason">84-day age · 22% sell-through vs 62% category benchmark · 24 days remaining · Price elasticity −1.8 (Tops SS26) · Margin floor ₹820/unit · At 40% off: <strong style="color:#166534;">87% probability of full clearance before season end.</strong></div>
            </div>
            <div class="two-col">
              <div>
                <div class="card" id="mocard" style="margin-bottom:8px;">
                  <div class="card-title">Markdown Options <span class="card-title-tag">AI recommended ★</span></div>
                  <div class="md-option insufficient" id="mo1">
                    <div><div class="md-depth" style="color:#f59e0b;">−20%</div><div class="md-price">₹1,999 · Low impact</div></div>
                    <div style="text-align:right"><div class="md-st" style="color:#374151;">Est. 51% sell-thru</div><div class="md-margin-txt" style="color:#f59e0b;">Margin ₹1,180 · Insufficient</div></div>
                    <div class="md-tag tag-insuf">Insufficient</div>
                  </div>
                  <div class="md-option recommended" id="mo2">
                    <div><div class="md-depth" style="color:#166534;">−40% ★</div><div class="md-price">₹1,499 · Optimal</div></div>
                    <div style="text-align:right"><div class="md-st" style="color:#166534;font-weight:700;">Est. 87% sell-thru</div><div class="md-margin-txt" style="color:#166534;">Margin ₹820 ✓ Above floor</div></div>
                    <div class="md-tag tag-rec">Recommended</div>
                  </div>
                  <div class="md-option aggressive" id="mo3">
                    <div><div class="md-depth" style="color:#ef4444;">−50%</div><div class="md-price">₹1,249 · Aggressive</div></div>
                    <div style="text-align:right"><div class="md-st" style="color:#166534;">Est. 96% sell-thru</div><div class="md-margin-txt" style="color:#ef4444;">Margin ₹570 ✗ Below floor</div></div>
                    <div class="md-tag tag-bad">Below floor</div>
                  </div>
                </div>
                <!-- Historical -->
                <div class="card" id="histcard">
                  <div class="card-title">Historical Benchmark <span style="font-size:8px;color:#9ca3af;font-weight:400;">Same category · 3 seasons</span></div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div style="display:flex;justify-content:space-between;font-size:9px;padding:4px 0;border-bottom:1px solid #f3f4f6;"><span style="color:#6b7280;">SS25 Linen · 40% markdown</span><span style="color:#166534;font-weight:600;">89% clearance · 22d</span></div>
                    <div style="display:flex;justify-content:space-between;font-size:9px;padding:4px 0;border-bottom:1px solid #f3f4f6;"><span style="color:#6b7280;">SS24 Cotton shirts · 35% markdown</span><span style="color:#f59e0b;font-weight:600;">71% clearance · 28d</span></div>
                    <div style="display:flex;justify-content:space-between;font-size:9px;padding:4px 0;"><span style="color:#6b7280;">SS24 Linen · 50% markdown</span><span style="color:#166534;font-weight:600;">97% clearance · 14d</span></div>
                  </div>
                </div>
              </div>
              <div>
                <!-- Elasticity chart -->
                <div class="elas-wrap" id="elaswrap">
                  <div style="font-size:9px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:6px;">Price Elasticity Curve · Tops SS26</div>
                  <svg width="100%" height="100" viewBox="0 0 240 100">
                    <defs>
                      <linearGradient id="egr" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#166534" stop-opacity="0.15"/>
                        <stop offset="100%" stop-color="#166534" stop-opacity="0"/>
                      </linearGradient>
                    </defs>
                    <line x1="28" y1="8" x2="28" y2="78" stroke="#e5e7eb" stroke-width="1"/>
                    <line x1="28" y1="78" x2="232" y2="78" stroke="#e5e7eb" stroke-width="1"/>
                    <line x1="28" y1="25" x2="232" y2="25" stroke="#f3f4f6" stroke-width="1" stroke-dasharray="3,3"/>
                    <line x1="28" y1="45" x2="232" y2="45" stroke="#f3f4f6" stroke-width="1" stroke-dasharray="3,3"/>
                    <line x1="28" y1="62" x2="232" y2="62" stroke="#f3f4f6" stroke-width="1" stroke-dasharray="3,3"/>
                    <path d="M32 72 Q70 70 100 58 Q130 44 158 28 Q178 18 228 10" fill="none" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M32 72 Q70 70 100 58 Q130 44 158 28 Q178 18 228 10 L228 78 L32 78 Z" fill="url(#egr)"/>
                    <!-- 40% marker -->
                    <line x1="158" y1="8" x2="158" y2="78" stroke="#166534" stroke-width="1.5" stroke-dasharray="4,2"/>
                    <circle cx="158" cy="28" r="5" fill="#166534" stroke="#fff" stroke-width="2"/>
                    <text x="162" y="26" font-size="8" fill="#166534" font-weight="700" font-family="'JetBrains Mono',monospace">40%→87%</text>
                    <!-- Margin floor -->
                    <line x1="28" y1="55" x2="232" y2="55" stroke="#ef4444" stroke-width="1" stroke-dasharray="4,2" opacity="0.5"/>
                    <text x="30" y="52" font-size="7" fill="#ef4444" font-family="Inter,sans-serif">Margin floor</text>
                    <!-- Axis labels -->
                    <text x="14" y="82" font-size="7" fill="#9ca3af" font-family="Inter,sans-serif">0%</text>
                    <text x="216" y="82" font-size="7" fill="#9ca3af" font-family="Inter,sans-serif">60%</text>
                    <text x="2" y="30" font-size="7" fill="#9ca3af" font-family="Inter,sans-serif" transform="rotate(-90 10 50)">Sell-thru</text>
                    <text x="100" y="90" font-size="7" fill="#9ca3af" font-family="Inter,sans-serif">Markdown depth</text>
                  </svg>
                </div>
                <!-- Simulation -->
                <div class="card" id="simcard">
                  <div class="card-title">Outcome Simulation <span class="card-title-tag">40% scenario</span></div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div style="display:flex;justify-content:space-between;font-size:9px;padding:3px 0;border-bottom:1px solid #f3f4f6;"><span style="color:#6b7280;">Units to clear</span><span style="font-family:'JetBrains Mono',monospace;color:#111827;font-weight:600;">271 / 312</span></div>
                    <div style="display:flex;justify-content:space-between;font-size:9px;padding:3px 0;border-bottom:1px solid #f3f4f6;"><span style="color:#6b7280;">Revenue recovered</span><span style="color:#166534;font-weight:700;font-family:'JetBrains Mono',monospace;">₹4,06,629</span></div>
                    <div style="display:flex;justify-content:space-between;font-size:9px;padding:3px 0;border-bottom:1px solid #f3f4f6;"><span style="color:#6b7280;">Margin per unit</span><span style="color:#166534;font-weight:600;font-family:'JetBrains Mono',monospace;">₹820 ✓</span></div>
                    <div style="display:flex;justify-content:space-between;font-size:9px;padding:3px 0;"><span style="color:#6b7280;">Estimated clear-by</span><span style="color:#166534;font-weight:600;">Week 23 · 14 days</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- SCENE 2 -->
        <div class="sc" id="sc2">
          <div class="sc-pill">Module 03</div>
          <div class="sc-title">Margin Simulator</div>
          <div class="sc-divider"></div>
          <div class="sc-sub">Bulk review · what-if modelling<br/>All SKUs validated against margin floor</div>
        </div>

        <!-- FRAME 3: Margin Simulator -->
        <div class="df" id="df3" style="position:absolute;inset:0;flex-direction:column;">
          <div class="topbar">
            <div><div class="tb-title">Margin Simulator — Bulk Review</div><div class="tb-sub">14 SKUs selected · Week 21 batch · Tops & Bottoms</div></div>
            <div class="tb-actions">
              <button class="tb-btn tb-btn-s">Adjust filters</button>
              <button class="tb-btn tb-btn-p" id="approveAllBtn">✓ Approve All</button>
            </div>
          </div>
          <div class="co" style="overflow-y:auto;">
            <div class="two-col">
              <div>
                <div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:8px;">
                  <div style="padding:8px 12px;border-bottom:1px solid #f3f4f6;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:10px;font-weight:600;color:#111827;">Recommended Markdowns</span>
                    <span style="font-size:9px;color:#166534;font-weight:600;">14 SKUs · All margin-compliant</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.6fr 0.6fr 0.7fr 0.5fr 0.6fr 0.8fr;gap:4px;padding:5px 10px;font-size:8px;color:#9ca3af;border-bottom:1px solid #f3f4f6;text-transform:uppercase;letter-spacing:0.5px;font-weight:600;">
                    <span>SKU</span><span>Current</span><span>New</span><span>Depth</span><span>Margin</span><span>Action</span>
                  </div>
                  <div id="simtable">
                    <div class="sim-row-item" id="sr1"><div><div class="sim-sku">WS-LIN-BLU-M</div><div class="sim-cat">Linen Shirt</div></div><span class="sim-price-old">₹2,499</span><span class="sim-price-new">₹1,499</span><span class="sim-depth">−40%</span><span class="sim-margin ok">₹820</span><button class="approve-btn" id="ab1">Approve</button></div>
                    <div class="sim-row-item" id="sr2"><div><div class="sim-sku">TR-CHN-KHK-32</div><div class="sim-cat">Chino Khaki</div></div><span class="sim-price-old">₹3,299</span><span class="sim-price-new">₹2,144</span><span class="sim-depth">−35%</span><span class="sim-margin ok">₹940</span><button class="approve-btn" id="ab2">Approve</button></div>
                    <div class="sim-row-item" id="sr3"><div><div class="sim-sku">DR-FLR-YLW-S</div><div class="sim-cat">Floral Dress</div></div><span class="sim-price-old">₹4,199</span><span class="sim-price-new">₹3,359</span><span class="sim-depth">−20%</span><span class="sim-margin ok">₹1,620</span><button class="approve-btn" id="ab3">Approve</button></div>
                    <div class="sim-row-item" id="sr4"><div><div class="sim-sku">JK-DNM-BLK-L</div><div class="sim-cat">Denim Jacket</div></div><span class="sim-price-old">₹5,999</span><span class="sim-price-new">₹4,499</span><span class="sim-depth">−25%</span><span class="sim-margin warn">₹1,240</span><button class="approve-btn" id="ab4">Approve</button></div>
                    <div style="font-size:9px;color:#9ca3af;padding:8px 10px;text-align:center;border-top:1px solid #f3f4f6;">+ 10 more SKUs in batch</div>
                  </div>
                </div>
                <!-- Summary strip -->
                <div class="summary-strip" id="sumstrip">
                  <div class="ss-item"><div class="ss-num">14</div><div class="ss-lbl">SKUs</div></div>
                  <div class="ss-divider"></div>
                  <div class="ss-item"><div class="ss-num">32%</div><div class="ss-lbl">Avg depth</div></div>
                  <div class="ss-divider"></div>
                  <div class="ss-item"><div class="ss-num g">84%</div><div class="ss-lbl">Proj. sell-thru</div></div>
                  <div class="ss-divider"></div>
                  <div class="ss-item"><div class="ss-num g">₹3.1Cr</div><div class="ss-lbl">Recovery</div></div>
                  <div class="ss-divider"></div>
                  <div class="ss-item"><div class="ss-num" style="color:#f87171;">14/14</div><div class="ss-lbl">Floor compliant</div></div>
                </div>
              </div>
              <div>
                <!-- Waterfall -->
                <div class="card show" style="margin-bottom:8px;">
                  <div class="card-title">P&L Impact — Week 21 Batch</div>
                  <div class="wf" id="wfall">
                    <div class="wf-col"><div class="wf-bar2" id="wb1" style="height:0;background:#e5e7eb;border:1px solid #d1d5db;"></div><div class="wf-lbl">Current<br/>value<br/>₹4.2Cr</div></div>
                    <div class="wf-col" style="font-size:10px;color:#9ca3af;justify-content:center;padding-bottom:20px;display:flex;align-items:center;">−</div>
                    <div class="wf-col"><div class="wf-bar2" id="wb2" style="height:0;background:#fee2e2;border:1px solid #fecaca;"></div><div class="wf-lbl">Markdown<br/>cost<br/>₹1.1Cr</div></div>
                    <div class="wf-col" style="font-size:10px;color:#9ca3af;justify-content:center;padding-bottom:20px;display:flex;align-items:center;">=</div>
                    <div class="wf-col"><div class="wf-bar2" id="wb3" style="height:0;background:#dcfce7;border:1px solid #bbf7d0;"></div><div class="wf-lbl" style="color:#166534;">Recovered<br/>₹3.1Cr</div></div>
                    <div class="wf-col" style="font-size:10px;color:#9ca3af;justify-content:center;padding-bottom:20px;display:flex;align-items:center;">vs</div>
                    <div class="wf-col"><div class="wf-bar2" id="wb4" style="height:0;background:#fee2e2;border:1px solid #fecaca;"></div><div class="wf-lbl" style="color:#ef4444;">No action<br/>loss ₹1.8Cr</div></div>
                  </div>
                </div>
                <!-- Category breakdown -->
                <div class="card show">
                  <div class="card-title">Category Breakdown</div>
                  <div style="display:flex;flex-direction:column;gap:5px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;font-size:9px;"><span style="color:#374151;font-weight:500;">Tops (6 SKUs)</span><div style="display:flex;align-items:center;gap:6px;"><div style="width:80px;height:5px;background:#f3f4f6;border-radius:2px;overflow:hidden;"><div style="width:82%;height:100%;background:#166534;border-radius:2px;"></div></div><span style="color:#166534;font-weight:600;">82% proj</span></div></div>
                    <div style="display:flex;justify-content:space-between;align-items:center;font-size:9px;"><span style="color:#374151;font-weight:500;">Bottoms (4 SKUs)</span><div style="display:flex;align-items:center;gap:6px;"><div style="width:80px;height:5px;background:#f3f4f6;border-radius:2px;overflow:hidden;"><div style="width:78%;height:100%;background:#166534;border-radius:2px;"></div></div><span style="color:#166534;font-weight:600;">78% proj</span></div></div>
                    <div style="display:flex;justify-content:space-between;align-items:center;font-size:9px;"><span style="color:#374151;font-weight:500;">Dresses (3 SKUs)</span><div style="display:flex;align-items:center;gap:6px;"><div style="width:80px;height:5px;background:#f3f4f6;border-radius:2px;overflow:hidden;"><div style="width:91%;height:100%;background:#166534;border-radius:2px;"></div></div><span style="color:#166534;font-weight:600;">91% proj</span></div></div>
                    <div style="display:flex;justify-content:space-between;align-items:center;font-size:9px;"><span style="color:#374151;font-weight:500;">Outerwear (1 SKU)</span><div style="display:flex;align-items:center;gap:6px;"><div style="width:80px;height:5px;background:#f3f4f6;border-radius:2px;overflow:hidden;"><div style="width:68%;height:100%;background:#f59e0b;border-radius:2px;"></div></div><span style="color:#f59e0b;font-weight:600;">68% proj</span></div></div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Approved overlay -->
            <div class="appr-overlay" id="approvedOverlay">
              <div class="appr-overlay-icon">✓</div>
              <div class="appr-overlay-title">14 SKUs Approved</div>
              <div class="appr-overlay-sub">Sending to GMM for final sign-off.<br/>POS push scheduled Thursday 06:00.</div>
            </div>
          </div>
        </div>

        <!-- SCENE 3 -->
        <div class="sc" id="sc3">
          <div class="sc-pill">Module 04</div>
          <div class="sc-title">Approval & POS Push</div>
          <div class="sc-divider"></div>
          <div class="sc-sub">GMM sign-off · automated price sync<br/>47 stores · ERP · E-commerce · App</div>
        </div>

        <!-- FRAME 4: Approval & POS Push -->
        <div class="df" id="df4" style="position:absolute;inset:0;flex-direction:column;">
          <div class="topbar">
            <div><div class="tb-title">Approval & POS Push — MD-2026-W21-TOPS</div><div class="tb-sub">14 SKUs · ₹3.1Cr recovery · Pending GMM approval</div></div>
            <div class="tb-actions">
              <div class="tb-tag">1 pending approval</div>
            </div>
          </div>
          <div class="co" style="overflow-y:auto;">
            <!-- Approval flow -->
            <div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:14px;margin-bottom:10px;">
              <div style="font-size:9px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:12px;">Approval Workflow</div>
              <div class="appr-steps">
                <div class="appr-step"><div class="appr-circle apc-done">✓</div><div class="appr-lbl">AI Analysis<br/>Complete</div></div>
                <div class="appr-step"><div class="appr-circle apc-done">✓</div><div class="appr-lbl">Margin Floor<br/>Validated</div></div>
                <div class="appr-step"><div class="appr-circle apc-done">✓</div><div class="appr-lbl">Merchant<br/>Review Done</div></div>
                <div class="appr-step"><div class="appr-circle apc-active" id="gmmCircle">4</div><div class="appr-lbl appr-active-txt">GMM<br/>Approval</div></div>
                <div class="appr-step"><div class="appr-circle apc-pending" id="posCircle">5</div><div class="appr-lbl">POS<br/>Push</div></div>
              </div>
              <!-- GMM card -->
              <div style="background:#f9fafb;border-radius:6px;padding:12px;border:1px solid #f3f4f6;">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <div style="width:30px;height:30px;border-radius:50%;background:#166534;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;">PS</div>
                    <div><div style="font-size:11px;font-weight:600;color:#111827;">Priya Sharma — GMM</div><div style="font-size:8px;color:#9ca3af;">Notified 14 min ago via email + app</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center;">
                    <div><div style="font-size:14px;font-weight:700;color:#111827;font-family:'JetBrains Mono',monospace;">14</div><div style="font-size:7px;color:#9ca3af;">SKUs</div></div>
                    <div><div style="font-size:14px;font-weight:700;color:#f59e0b;font-family:'JetBrains Mono',monospace;">32%</div><div style="font-size:7px;color:#9ca3af;">Avg depth</div></div>
                    <div><div style="font-size:14px;font-weight:700;color:#166534;font-family:'JetBrains Mono',monospace;">₹3.1Cr</div><div style="font-size:7px;color:#9ca3af;">Recovery</div></div>
                    <div><div style="font-size:14px;font-weight:700;color:#166534;font-family:'JetBrains Mono',monospace;">14/14</div><div style="font-size:7px;color:#9ca3af;">Floor ✓</div></div>
                  </div>
                </div>
                <div style="display:flex;gap:6px;" id="gmmBtns">
                  <button style="flex:1;padding:8px 14px;background:#166534;color:#fff;border:none;border-radius:6px;font-size:10px;font-weight:700;cursor:pointer;font-family:'Inter',sans-serif;" id="gmmApprBtn">✓ Approve & Schedule POS Push</button>
                  <button style="padding:8px 14px;background:#fff;color:#6b7280;border:1px solid #e5e7eb;border-radius:6px;font-size:10px;cursor:pointer;font-family:'Inter',sans-serif;">Request Changes</button>
                </div>
              </div>
            </div>
            <div class="two-col">
              <!-- POS push -->
              <div>
                <div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
                  <div style="padding:8px 12px;border-bottom:1px solid #f3f4f6;display:flex;justify-content:space-between;">
                    <span style="font-size:10px;font-weight:600;color:#111827;">POS Push Status</span>
                    <span id="posStatusLbl" style="font-size:9px;color:#9ca3af;">Awaiting approval</span>
                  </div>
                  <div style="padding:8px;">
                    <div class="pos-item" id="pi1"><div><div class="pos-store">All 47 Stores</div><div class="pos-sku">WS-LIN-BLU-M + 13 SKUs</div></div><div><div class="pos-price-old">Various</div><div class="pos-price-new">−30–40%</div></div><span class="pos-chip chip-sched" id="pc1">Scheduled Thu 06:00</span></div>
                    <div class="pos-item" id="pi2"><div><div class="pos-store">E-commerce</div><div class="pos-sku">Auto-sync on approval</div></div><div></div><span class="pos-chip chip-sched" id="pc2">Queued</span></div>
                    <div class="pos-item" id="pi3"><div><div class="pos-store">Mobile App</div><div class="pos-sku">Push notification + price update</div></div><div></div><span class="pos-chip chip-sched" id="pc3">Queued</span></div>
                  </div>
                </div>
              </div>
              <!-- Audit trail -->
              <div>
                <div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
                  <div style="padding:8px 12px;border-bottom:1px solid #f3f4f6;"><span style="font-size:10px;font-weight:600;color:#111827;">Audit Trail</span></div>
                  <div style="padding:8px 12px;">
                    <div class="audit-row show"><span class="audit-time">14:22</span><span class="audit-text">AI analysis complete · 798 SKUs processed</span></div>
                    <div class="audit-row show"><span class="audit-time">14:24</span><span class="audit-text">Margin floor validation passed · 14/14</span></div>
                    <div class="audit-row show"><span class="audit-time">14:31</span><span class="audit-text">Merchant review · R. Mehta approved batch</span></div>
                    <div class="audit-row show"><span class="audit-time">14:45</span><span class="audit-text">GMM notification sent · Priya Sharma</span></div>
                    <div class="audit-row" id="finalAudit"><span class="audit-time">—</span><span class="audit-text" style="color:#9ca3af;">Awaiting GMM approval...</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="pb" id="dpb"></div>
      </div>
    </div>
  </div>

  <!-- Caption -->
  <div class="cap">
    <div class="cm v" id="dcap">847 SKUs. ₹4.2Cr at risk. <em>AI has a clearance plan.</em></div>
    <div class="sds">
      <div class="sdt a" id="ds0"></div><div class="sdt" id="ds1"></div><div class="sdt" id="ds2"></div><div class="sdt" id="ds3"></div>
    </div>
  </div>
</div>`;
  (function(){
  // ── Animation Engine — Progressive Reveal ──
(function(){
  const pbar = document.getElementById('dpb');
  const capEl = document.getElementById('dcap');
  if(!pbar||!capEl) return;

  const TOTAL = 39000;
  let timers = [];
  const t = (ms,fn) => { const id=setTimeout(fn,ms); timers.push(id); };

  const show = (id) => { const el=document.getElementById(id); if(el) el.classList.add('show'); };
  const hide = (id) => { const el=document.getElementById(id); if(el) el.classList.remove('show'); };
  const setProgress = (pct,dur) => { pbar.style.transition=`width ${dur}ms linear`; pbar.style.width=pct+'%'; };
  const setCaption = txt => { capEl.classList.remove('v'); setTimeout(()=>{ capEl.innerHTML=txt; capEl.classList.add('v'); },350); };

  const setDots = idx => { document.querySelectorAll('.sdt').forEach((d,i)=>d.classList.toggle('a',i===idx)); };
  const setUrl = url => { const u=document.getElementById('durl'); if(u) u.textContent=url; };
  const setSidebar = idx => {
    document.querySelectorAll('.sb-item').forEach((s,i)=>s.classList.toggle('a',i===idx));
  };

  const showScene = (scId, navIdx, url) => {
    document.querySelectorAll('.sc').forEach(s=>s.classList.remove('act'));
    document.querySelectorAll('.df').forEach(f=>{ f.classList.remove('act'); f.style.position='absolute'; });
    const sc=document.getElementById(scId); if(sc) sc.classList.add('act');
    setDots(navIdx); setSidebar(navIdx); setUrl(url);
  };

  const showFrame = (frId, navIdx, url) => {
    document.querySelectorAll('.sc').forEach(s=>s.classList.remove('act'));
    document.querySelectorAll('.df').forEach(f=>{ f.classList.remove('act'); f.style.position='absolute'; });
    const fr=document.getElementById(frId);
    if(fr){ fr.classList.add('act'); fr.style.position='relative'; }
    setDots(navIdx); setSidebar(navIdx); setUrl(url);
  };

  const animateWaterfall = () => {
    const bars = [
      {id:'wb1', h:'90%', delay:0},
      {id:'wb2', h:'40%', delay:300},
      {id:'wb3', h:'60%', delay:600},
      {id:'wb4', h:'18%', delay:900},
    ];
    bars.forEach(({id,h,delay}) => {
      setTimeout(()=>{
        const el=document.getElementById(id);
        if(el){ el.style.height=h; el.classList.add('show'); }
      }, delay);
    });
  };

  function runSeq(){
    timers.forEach(clearTimeout); timers=[];

    // Hide scan scene initially (handled by loop reset)
    const ssi=document.getElementById('scanScene'); if(ssi) ssi.classList.remove('act');

    // Reset all reveals
    document.querySelectorAll('.kc,.tbl-row,.card,.ai-panel,.md-option,.elas-wrap,.sim-row-item,.pos-item,.audit-row,.summary-strip,.appr-overlay').forEach(el=>{
      el.classList.remove('show','approved');
    });
    ['wb1','wb2','wb3','wb4'].forEach(id=>{ const el=document.getElementById(id); if(el){el.style.height='0';el.classList.remove('show');} });
    ['sf1','sf2','sf3','sf4','sf5'].forEach(id=>{ const el=document.getElementById(id); if(el) el.style.width='0%'; });
    const gc=document.getElementById('gmmCircle'); if(gc){gc.className='appr-circle apc-active';gc.textContent='4';}
    const pc=document.getElementById('posCircle'); if(pc){pc.className='appr-circle apc-pending';pc.textContent='5';}
    ['pc1','pc2','pc3'].forEach(id=>{ const el=document.getElementById(id); if(el){el.className='pos-chip chip-sched';el.textContent=id==='pc1'?'Scheduled Thu 06:00':'Queued';} });
    const fa=document.getElementById('finalAudit'); if(fa){fa.classList.remove('show'); fa.innerHTML='<span class="audit-time">—</span><span class="audit-text" style="color:#9ca3af;">Awaiting GMM approval...</span>';}
    const ps=document.getElementById('posStatusLbl'); if(ps){ps.textContent='Awaiting approval';ps.style.color='#9ca3af';}
    const gb=document.getElementById('gmmBtns'); if(gb) gb.style.opacity='1';
    ['ab1','ab2','ab3','ab4'].forEach(id=>{ const el=document.getElementById(id); if(el){el.className='approve-btn';el.textContent='Approve';} });
    const ao=document.getElementById('approvedOverlay'); if(ao) ao.classList.remove('show');
    ['pi1','pi2','pi3'].forEach(id=>{ const el=document.getElementById(id); if(el){el.classList.remove('show','live');} });

    // ── SCAN SCENE: AI overnight scan (0–7s) ──
    t(0,()=>{
      // Show scan scene
      document.querySelectorAll('.sc,.df').forEach(el=>{el.classList.remove('act');if(el.classList.contains('df')) el.style.position='absolute';});
      const ss=document.getElementById('scanScene'); if(ss) ss.classList.add('act');
      setProgress(0,100);
      setCaption('Every Monday. 12,847 SKUs. <em>Which ones are bleeding margin?</em>');
      setDots(0); setSidebar(0);
      setUrl('/inventory-scan');
      // Animate progress bar fill
      const fill=document.getElementById('scanFill');
      const count=document.getElementById('scanCount');
      const pct=document.getElementById('scanPct');
      let progress=0;
      const scanInterval=setInterval(()=>{
        progress+=2.2;
        if(progress>=100){ progress=100; clearInterval(scanInterval); }
        if(fill) fill.style.width=progress+'%';
        const scanned=Math.round((progress/100)*12847);
        if(count) count.textContent=scanned.toLocaleString()+' SKUs scanned';
        if(pct) pct.textContent=Math.round(progress)+'%';
      },60);
    });
    // Log rows appear
    t(600,()=>show('sl1'));
    t(1100,()=>show('sl2'));
    t(1700,()=>{
      show('sl3');
      setCaption('847 SKUs. Tops category. <em>38% sell-through vs 62% target.</em>');
    });
    t(2300,()=>show('sl4'));
    t(2800,()=>show('sl5'));
    t(3100,()=>show('sl6'));
    // Emerging numbers count up
    t(3400,()=>{
      show('sec1'); show('sec2'); show('sec3');
      // Count up SKUs
      let n=0; const ni=setInterval(()=>{ n+=47; if(n>=847){n=847;clearInterval(ni);} const el=document.getElementById('secn1'); if(el) el.textContent=n; },40);
      // Count up margin
      let m=0; const mi=setInterval(()=>{ m+=0.09; if(m>=1.8){m=1.8;clearInterval(mi);} const el=document.getElementById('secn2'); if(el) el.textContent='₹'+m.toFixed(1)+'Cr'; },50);
      // Count up coverage
      let c=0; const ci=setInterval(()=>{ c+=5; if(c>=94){c=94;clearInterval(ci);} const el=document.getElementById('secn3'); if(el) el.textContent=c+'%'; },40);
    });
    // Update log row 6 to done
    t(4200,()=>{
      const sl6=document.getElementById('sl6');
      if(sl6) sl6.innerHTML='<div class="scan-log-icon sli-ok">✓</div><span class="scan-log-text">Outerwear · 1,527 SKUs · On track</span><span class="scan-log-meta">avg 52%</span>';
      const st=document.getElementById('scanTag'); if(st){st.textContent='✓ Scan complete';st.style.background='#dcfce7';st.style.color='#166534';st.style.borderColor='#bbf7d0';}
      const sp=document.getElementById('scanSpinner'); if(sp){sp.style.animation='none';sp.style.borderColor='#166534';sp.style.borderTopColor='#166534';sp.textContent='✓';sp.style.display='flex';sp.style.alignItems='center';sp.style.justifyContent='center';sp.style.fontSize='10px';sp.style.color='#166534';}
      const st2=document.getElementById('scanTitle'); if(st2) st2.textContent='Scan complete — 847 SKUs require clearance action';
      show('scanResult');
      setCaption('Scan complete. <em>847 SKUs flagged.</em> AI recommendations ready.');
    });
    t(6200,()=>{
      // Transition out scan scene
      const ss=document.getElementById('scanScene'); if(ss) ss.classList.remove('act');
    });

    t(6200,()=>{
      // Transition out scan scene — handled above
    });

    // ── FRAME 1: Clearance Planner (8–14s) ──
    t(8000,()=>{ showFrame('df1',0,'/clearance-planner'); setProgress(20,32000); });
    t(8400,()=>show('k1'));
    t(8650,()=>show('k2'));
    t(8900,()=>show('k3'));
    t(9150,()=>show('k4'));
    t(9400,()=>show('k5'));
    t(9800,()=>{ show('r1'); setTimeout(()=>{ const e=document.getElementById('sf1'); if(e) e.style.width='22%'; },200); });
    t(10150,()=>{ show('r2'); setTimeout(()=>{ const e=document.getElementById('sf2'); if(e) e.style.width='31%'; },200); });
    t(10500,()=>{ show('r3'); setTimeout(()=>{ const e=document.getElementById('sf3'); if(e) e.style.width='48%'; },200); });
    t(10850,()=>{ show('r4'); setTimeout(()=>{ const e=document.getElementById('sf4'); if(e) e.style.width='41%'; },200); });
    t(11200,()=>{ show('r5'); setTimeout(()=>{ const e=document.getElementById('sf5'); if(e) e.style.width='58%'; },200); });
    t(11800,()=>setCaption('38% sell-through. 24 days left. <em>Every day costs margin.</em>'));

    // ── TRANSITION: AI Recommendations (14s) ──
    t(14000,()=>{
      showScene('sc1',1,'/ai-recommendations');
      setCaption('40% markdown. <em>87% sell-through projected.</em> Margin floor: ₹820.');
    });

    // ── FRAME 2: AI Recommendations (16–21s) ──
    t(16000,()=>{ showFrame('df2',1,'/ai-recommendations'); });
    t(16400,()=>show('aip'));
    t(16900,()=>show('mocard'));
    t(17200,()=>show('mo1'));
    t(17550,()=>show('mo2'));
    t(17900,()=>show('mo3'));
    t(18300,()=>show('elaswrap'));
    t(18800,()=>show('histcard'));
    t(19200,()=>show('simcard'));
    t(19600,()=>setCaption('Margin floor guardrail active. <em>50% markdown blocked.</em> 40% is optimal.'));

    // ── TRANSITION: Margin Simulator (21s) ──
    t(21000,()=>{
      showScene('sc2',2,'/margin-simulator');
      setCaption('14 SKUs. Bulk review. <em>₹3.1Cr recovered vs ₹1.8Cr lost.</em>');
    });

    // ── FRAME 3: Margin Simulator (23–30s) ──
    t(23000,()=>{ showFrame('df3',2,'/margin-simulator'); });
    t(23400,()=>show('sr1'));
    t(23700,()=>show('sr2'));
    t(24000,()=>show('sr3'));
    t(24300,()=>show('sr4'));
    t(24800,()=>animateWaterfall());
    t(25600,()=>show('sumstrip'));
    t(26400,()=>{
      setCaption('Merchant reviews. <em>One click.</em> All 14 SKUs approved.');
      ['ab1','ab2','ab3','ab4'].forEach((id,i)=>{
        setTimeout(()=>{
          const el=document.getElementById(id);
          const row=document.getElementById('sr'+(i+1));
          if(el){el.className='approve-btn approved';el.textContent='✓ Approved';}
          if(row) row.classList.add('approved');
        }, i*250);
      });
    });
    t(27600,()=>{
      const ao=document.getElementById('approvedOverlay');
      if(ao){ ao.classList.add('show'); setTimeout(()=>ao.classList.remove('show'),2000); }
    });

    // ── TRANSITION: Approval & POS (29s) ──
    t(29000,()=>{
      showScene('sc3',3,'/approval-pos');
      setCaption('GMM approves. <em>47 stores.</em> Price synced to POS · ERP · App.');
    });

    // ── FRAME 4: Approval & POS (31–40s) ──
    t(31000,()=>{ showFrame('df4',3,'/approval-pos'); });
    t(31400,()=>{ show('pi1'); show('pi2'); show('pi3'); });
    t(33000,()=>{
      setCaption('<strong>Approved.</strong> Price update live across 47 stores. <em>Zero manual effort.</em>');
      const gc=document.getElementById('gmmCircle'); if(gc){gc.className='appr-circle apc-done';gc.textContent='✓';}
      const pc=document.getElementById('posCircle'); if(pc){pc.className='appr-circle apc-done';pc.textContent='✓';}
      setTimeout(()=>{
        ['pc1','pc2','pc3'].forEach(id=>{
          const el=document.getElementById(id);
          const pi=document.getElementById('pi'+id.slice(2));
          if(el){el.className='pos-chip chip-live';el.textContent='● Live';}
          if(pi) pi.classList.add('live');
        });
        const ps=document.getElementById('posStatusLbl'); if(ps){ps.textContent='✓ Live across all channels';ps.style.color='#166534';}
        const fa=document.getElementById('finalAudit');
        if(fa){ fa.innerHTML='<span class="audit-time" style="color:#166534;">15:02</span><span class="audit-text success">GMM approved · Priya Sharma · POS push live</span>'; fa.classList.add('show'); }
        const gb=document.getElementById('gmmBtns'); if(gb) gb.style.opacity='0.4';
      }, 600);
    });
    t(36000,()=>setCaption('Excel replaced. End-to-end in one platform. <em>₹3.1Cr recovered.</em>'));

    // ── LOOP ──
    t(39000,()=>{
      // Reset scan scene state
      const ss=document.getElementById('scanScene'); if(ss) ss.classList.remove('act');
      ['sl1','sl2','sl3','sl4','sl5','sl6'].forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.remove('show'); });
      ['sec1','sec2','sec3'].forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.remove('show'); });
      const sr=document.getElementById('scanResult'); if(sr) sr.classList.remove('show');
      const fill=document.getElementById('scanFill'); if(fill) fill.style.width='0%';
      const sc=document.getElementById('scanCount'); if(sc) sc.textContent='0 SKUs scanned';
      const sp2=document.getElementById('scanPct'); if(sp2) sp2.textContent='0%';
      const secn1=document.getElementById('secn1'); if(secn1) secn1.textContent='0';
      const secn2=document.getElementById('secn2'); if(secn2) secn2.textContent='₹0';
      const secn3=document.getElementById('secn3'); if(secn3) secn3.textContent='0%';
      const sl6el=document.getElementById('sl6'); if(sl6el) sl6el.innerHTML='<div class="scan-log-icon sli-scan">●</div><span class="scan-log-text">Outerwear · 1,527 SKUs · Scanning...</span><span class="scan-log-meta">—</span>';
      const stag=document.getElementById('scanTag'); if(stag){stag.textContent='Scanning...';stag.style.background='';stag.style.color='';stag.style.borderColor='';}
      const spin=document.getElementById('scanSpinner'); if(spin){spin.style.animation='spin 0.8s linear infinite';spin.style.borderColor='#e5e7eb';spin.style.borderTopColor='#166534';spin.textContent='';spin.style.fontSize='';}
      const sti=document.getElementById('scanTitle'); if(sti) sti.textContent='Scanning inventory — checking sell-through against targets';
      setProgress(0,100);
      setTimeout(()=>{ setProgress(100,39000); runSeq(); },200);
    });
  }

  setTimeout(()=>{ setProgress(100,TOTAL); runSeq(); },500);
})();

  })();
}

// ── RevIntel Demo (Tab 3) — lazy init ──
function initRevIntelDemo(){
  document.getElementById('riContainer').innerHTML = `
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
.app{width:100%;background:#0d1117;border-radius:14px;overflow:hidden;font-family:'Inter',system-ui,sans-serif;box-shadow:0 40px 120px rgba(0,0,0,0.7),0 0 0 1px rgba(255,255,255,0.06);}

/* Chrome */
.chrome{background:#161b27;padding:10px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(255,255,255,0.06);}
.dots{display:flex;gap:6px;}
.dot{width:11px;height:11px;border-radius:50%;}
.dot-r{background:#ff5f57;}.dot-y{background:#febc2e;}.dot-g{background:#28c840;}
.urlbar{flex:1;background:#0d1117;border-radius:6px;padding:5px 14px;font-size:11px;color:#4b5563;display:flex;align-items:center;gap:6px;font-family:'JetBrains Mono',monospace;}
.urlbar-d{color:#94a3b8;font-weight:500;}
.dm-tag{background:rgba(59,130,246,0.15);color:#60a5fb;font-size:8px;padding:2px 8px;border-radius:4px;font-weight:700;letter-spacing:0.8px;border:1px solid rgba(59,130,246,0.25);}

/* Layout */
.layout{display:grid;grid-template-columns:200px 1fr;min-height:540px;}

/* Sidebar */
.sb{background:#111827;border-right:1px solid rgba(255,255,255,0.05);padding:16px 0;display:flex;flex-direction:column;}
.sb-brand{padding:0 16px 14px;border-bottom:1px solid rgba(255,255,255,0.05);margin-bottom:10px;}
.sb-brand-name{font-size:15px;font-weight:700;letter-spacing:-0.3px;}
.sb-brand-name .rev{color:#60a5fb;}.sb-brand-name .intel{color:#e2e8f0;}
.sb-brand-sub{font-size:8px;color:#4b5563;text-transform:uppercase;letter-spacing:1px;margin-top:2px;}
.sb-section{font-size:8px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:1.2px;padding:8px 16px 4px;}
.sb-item{display:flex;align-items:center;gap:8px;padding:7px 16px;font-size:11px;color:#6b7280;cursor:pointer;border-left:2px solid transparent;font-weight:500;transition:all 0.15s;}
.sb-item.act{background:rgba(59,130,246,0.08);color:#60a5fb;border-left-color:#3b82f6;font-weight:600;}
.sb-item:hover:not(.act){background:rgba(255,255,255,0.03);color:#94a3b8;}
.sb-dot{width:6px;height:6px;border-radius:50%;background:#374151;flex-shrink:0;}
.sb-item.act .sb-dot{background:#3b82f6;}
.sb-badge{margin-left:auto;font-size:8px;background:rgba(239,68,68,0.15);color:#f87171;padding:1px 5px;border-radius:8px;font-weight:700;border:1px solid rgba(239,68,68,0.2);}
.sb-badge.b{background:rgba(59,130,246,0.15);color:#60a5fb;border-color:rgba(59,130,246,0.2);}
.sb-bottom{margin-top:auto;padding:12px 16px;border-top:1px solid rgba(255,255,255,0.05);}
.sb-user{display:flex;align-items:center;gap:8px;}
.sb-av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;}
.sb-uname{font-size:10px;color:#94a3b8;font-weight:500;}
.sb-urole{font-size:8px;color:#4b5563;}

/* Main */
.main{background:#0d1117;overflow:hidden;position:relative;display:flex;flex-direction:column;}
.topbar{background:#111827;border-bottom:1px solid rgba(255,255,255,0.05);padding:10px 20px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;}
.tb-left{display:flex;flex-direction:column;}
.tb-title{font-size:13px;font-weight:600;color:#e2e8f0;}
.tb-sub{font-size:9px;color:#4b5563;margin-top:1px;}
.tb-right{display:flex;gap:6px;align-items:center;}
.tb-btn{padding:5px 12px;border-radius:5px;font-size:10px;font-weight:600;border:none;cursor:pointer;font-family:'Inter',sans-serif;}
.tb-btn-p{background:#3b82f6;color:#fff;}
.tb-btn-s{background:rgba(255,255,255,0.05);color:#94a3b8;border:1px solid rgba(255,255,255,0.08);}
.tb-pill{font-size:8px;background:rgba(59,130,246,0.12);color:#60a5fb;padding:3px 8px;border-radius:12px;font-weight:600;border:1px solid rgba(59,130,246,0.2);}

/* Screen area */
.screen{flex:1;position:relative;overflow:hidden;}

/* Frames */
.fr{position:absolute;inset:0;opacity:0;transition:opacity 0.7s ease;overflow:hidden;}
.fr.act{opacity:1;}

/* Scene cards */
.sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0d1117;z-index:20;opacity:0;transition:opacity 0.4s ease;pointer-events:none;}
.sc.act{opacity:1;}
.sc-pill{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#0d1117;background:#3b82f6;padding:4px 14px;border-radius:20px;margin-bottom:14px;}
.sc-title{font-size:24px;font-weight:700;color:#e2e8f0;text-align:center;line-height:1.25;max-width:380px;letter-spacing:-0.5px;}
.sc-line{width:40px;height:2px;background:linear-gradient(90deg,#3b82f6,#8b5cf6);margin:14px auto;}
.sc-sub{font-size:12px;color:#4b5563;margin-top:4px;text-align:center;line-height:1.6;max-width:340px;}

/* Content */
.co{padding:14px 18px;height:100%;overflow:hidden;}

/* Reveal animations */
.rv{opacity:0;transform:translateY(8px);transition:opacity 0.4s ease,transform 0.4s ease;}
.rv.show{opacity:1;transform:translateY(0);}
.rvx{opacity:0;transform:translateX(-6px);transition:opacity 0.35s ease,transform 0.35s ease;}
.rvx.show{opacity:1;transform:translateX(0);}

/* Cards */
.card{background:#111827;border:1px solid rgba(255,255,255,0.06);border-radius:8px;padding:12px;}
.card-title{font-size:8px;font-weight:700;color:#4b5563;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;}
.card-tag{font-size:7px;padding:2px 6px;border-radius:4px;font-weight:700;text-transform:none;letter-spacing:0;}
.tag-blue{background:rgba(59,130,246,0.15);color:#60a5fb;border:1px solid rgba(59,130,246,0.2);}
.tag-purple{background:rgba(139,92,246,0.15);color:#a78bfa;border:1px solid rgba(139,92,246,0.2);}
.tag-green{background:rgba(16,185,129,0.15);color:#34d399;border:1px solid rgba(16,185,129,0.2);}
.tag-amber{background:rgba(245,158,11,0.15);color:#fbbf24;border:1px solid rgba(245,158,11,0.2);}

/* Search bar */
.search-bar{background:#0d1117;border:1px solid rgba(59,130,246,0.3);border-radius:8px;padding:10px 14px;display:flex;align-items:center;gap:10px;margin-bottom:12px;}
.search-bar input{background:none;border:none;outline:none;font-family:'Inter',sans-serif;font-size:13px;color:#e2e8f0;flex:1;}
.search-bar input::placeholder{color:#374151;}
.search-btn{background:#3b82f6;color:#fff;border:none;padding:5px 12px;border-radius:5px;font-size:10px;font-weight:700;cursor:pointer;font-family:'Inter',sans-serif;}

/* Account card */
.acc-card{background:#111827;border:1px solid rgba(255,255,255,0.06);border-radius:8px;padding:12px;display:flex;align-items:flex-start;gap:12px;margin-bottom:8px;cursor:pointer;transition:border-color 0.2s;}
.acc-card.sel{border-color:#3b82f6;background:rgba(59,130,246,0.05);}
.acc-logo{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;}
.acc-info{flex:1;}
.acc-name{font-size:12px;font-weight:600;color:#e2e8f0;margin-bottom:2px;}
.acc-meta{font-size:9px;color:#4b5563;}
.acc-tags{display:flex;gap:4px;margin-top:5px;flex-wrap:wrap;}
.acc-tag{font-size:7px;padding:2px 6px;border-radius:3px;font-weight:600;}
.acc-score{text-align:right;flex-shrink:0;}
.acc-score-num{font-size:16px;font-weight:700;font-family:'JetBrains Mono',monospace;}
.acc-score-lbl{font-size:7px;color:#4b5563;margin-top:1px;}

/* Org chart */
.org{display:flex;flex-direction:column;gap:3px;}
.org-row{display:flex;align-items:center;gap:8px;padding:6px 10px;background:#0d1117;border-radius:5px;border:1px solid rgba(255,255,255,0.04);}
.org-row.hl{border-color:rgba(59,130,246,0.3);background:rgba(59,130,246,0.04);}
.org-indent{width:12px;height:1px;background:#374151;flex-shrink:0;}
.org-av{width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;flex-shrink:0;}
.org-name{font-size:9px;font-weight:600;color:#e2e8f0;}
.org-role{font-size:8px;color:#4b5563;}
.org-badge{margin-left:auto;font-size:7px;padding:2px 5px;border-radius:3px;font-weight:700;}
.ob-dm{background:rgba(59,130,246,0.15);color:#60a5fb;}
.ob-ch{background:rgba(139,92,246,0.15);color:#a78bfa;}
.ob-inf{background:rgba(16,185,129,0.15);color:#34d399;}
.ob-end{background:rgba(245,158,11,0.15);color:#fbbf24;}

/* KPI strip */
.kpi-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;}
.kpi{background:#111827;border:1px solid rgba(255,255,255,0.06);border-radius:6px;padding:8px 10px;}
.kpi-lbl{font-size:7px;color:#4b5563;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:3px;}
.kpi-val{font-size:15px;font-weight:700;font-family:'JetBrains Mono',monospace;color:#e2e8f0;line-height:1;}
.kpi-sub{font-size:7px;margin-top:2px;font-weight:500;}

/* Two col */
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;}

/* Intel sections */
.intel-section{margin-bottom:8px;}
.intel-row{display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.04);font-size:9px;}
.intel-row:last-child{border-bottom:none;}
.intel-icon{width:16px;height:16px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:8px;flex-shrink:0;margin-top:1px;}
.intel-text{color:#94a3b8;line-height:1.5;flex:1;}
.intel-text strong{color:#e2e8f0;font-weight:600;}
.signal-bar{display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.04);}
.signal-bar:last-child{border-bottom:none;}
.signal-lbl{font-size:8px;color:#6b7280;width:100px;flex-shrink:0;}
.signal-track{flex:1;height:4px;background:rgba(255,255,255,0.05);border-radius:2px;overflow:hidden;}
.signal-fill{height:100%;border-radius:2px;transition:width 1s ease;width:0%;}
.signal-val{font-size:8px;font-weight:600;font-family:'JetBrains Mono',monospace;width:28px;text-align:right;}

/* Persona card */
.persona{background:#0d1117;border-radius:6px;padding:10px;border:1px solid rgba(255,255,255,0.05);}
.persona-header{display:flex;align-items:center;gap:8px;margin-bottom:8px;}
.persona-av{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;flex-shrink:0;}
.persona-name{font-size:11px;font-weight:600;color:#e2e8f0;}
.persona-role{font-size:8px;color:#4b5563;}
.kpi-chips{display:flex;flex-wrap:wrap;gap:3px;margin-bottom:6px;}
.kpi-chip{font-size:7px;padding:2px 6px;border-radius:3px;background:rgba(255,255,255,0.04);color:#6b7280;border:1px solid rgba(255,255,255,0.06);}
.motiv-row{display:flex;align-items:center;gap:6px;font-size:8px;color:#94a3b8;padding:3px 0;}
.motiv-dot{width:4px;height:4px;border-radius:50%;flex-shrink:0;}

/* Knowledge graph */
.kg-interface{background:#0d1117;border-radius:8px;border:1px solid rgba(255,255,255,0.06);overflow:hidden;}
.kg-topbar{background:#111827;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,0.05);display:flex;align-items:center;gap:8px;}
.kg-dot{width:6px;height:6px;border-radius:50%;}
.kg-title{font-size:9px;font-weight:600;color:#94a3b8;}
.kg-query-row{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,0.04);}
.kg-query{font-size:11px;font-weight:500;color:#e2e8f0;display:flex;align-items:center;gap:8px;}
.kg-query-icon{width:18px;height:18px;border-radius:4px;background:rgba(59,130,246,0.15);display:flex;align-items:center;justify-content:center;font-size:9px;flex-shrink:0;}
.kg-thinking{display:flex;align-items:center;gap:6px;padding:8px 12px;font-size:9px;color:#4b5563;}
.kg-think-dot{width:5px;height:5px;border-radius:50%;background:#3b82f6;animation:kgpulse 1s infinite;}
.kg-think-dot:nth-child(2){animation-delay:0.2s;}
.kg-think-dot:nth-child(3){animation-delay:0.4s;}
@keyframes kgpulse{0%,100%{opacity:0.3}50%{opacity:1}}
.kg-answer{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,0.04);}
.kg-answer-label{font-size:8px;font-weight:700;color:#3b82f6;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:6px;display:flex;align-items:center;gap:5px;}
.kg-answer-text{font-size:10px;color:#94a3b8;line-height:1.7;}
.kg-answer-text strong{color:#e2e8f0;}
.kg-sources{display:flex;gap:4px;margin-top:6px;flex-wrap:wrap;}
.kg-source{font-size:7px;padding:2px 6px;border-radius:3px;background:rgba(255,255,255,0.04);color:#4b5563;border:1px solid rgba(255,255,255,0.06);}
.kg-proof{background:rgba(59,130,246,0.05);border:1px solid rgba(59,130,246,0.15);border-radius:5px;padding:8px 10px;margin:8px 12px;font-size:9px;color:#94a3b8;line-height:1.6;}
.kg-proof strong{color:#60a5fb;}

/* Coach interface */
.coach-panel{background:#111827;border-radius:8px;border:1px solid rgba(255,255,255,0.06);overflow:hidden;margin-bottom:8px;}
.coach-header{padding:8px 12px;border-bottom:1px solid rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:space-between;}
.coach-title{font-size:9px;font-weight:700;color:#60a5fb;display:flex;align-items:center;gap:6px;}
.coach-status{font-size:8px;color:#34d399;display:flex;align-items:center;gap:4px;}
.coach-status::before{content:'';width:5px;height:5px;border-radius:50%;background:#10b981;display:inline-block;animation:kgpulse 1.5s infinite;}
.coach-messages{padding:10px 12px;display:flex;flex-direction:column;gap:8px;max-height:200px;}
.msg{display:flex;gap:8px;align-items:flex-start;}
.msg-av{width:22px;height:22px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;}
.msg-av.ai{background:linear-gradient(135deg,#3b82f6,#8b5cf6);}
.msg-av.usr{background:#374151;color:#94a3b8;}
.msg-bubble{background:#0d1117;border-radius:6px;padding:8px 10px;font-size:9px;color:#94a3b8;line-height:1.6;flex:1;border:1px solid rgba(255,255,255,0.05);}
.msg-bubble strong{color:#e2e8f0;}
.msg-bubble.ai-bubble{border-color:rgba(59,130,246,0.15);}
.msg-bubble em{color:#60a5fb;font-style:normal;}

/* Draft panel */
.draft-panel{background:#0d1117;border:1px solid rgba(59,130,246,0.2);border-radius:8px;padding:10px 12px;margin-bottom:8px;}
.draft-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}
.draft-title{font-size:9px;font-weight:700;color:#60a5fb;display:flex;align-items:center;gap:5px;}
.draft-channel{display:flex;gap:4px;}
.channel-btn{font-size:8px;padding:3px 8px;border-radius:4px;font-weight:600;cursor:pointer;border:none;font-family:'Inter',sans-serif;}
.ch-active{background:#3b82f6;color:#fff;}
.ch-inactive{background:rgba(255,255,255,0.05);color:#4b5563;}
.draft-to{font-size:9px;color:#4b5563;margin-bottom:6px;display:flex;align-items:center;gap:6px;}
.draft-to-name{color:#60a5fb;font-weight:600;}
.draft-body{font-size:10px;color:#94a3b8;line-height:1.7;padding:8px;background:rgba(255,255,255,0.02);border-radius:4px;border:1px solid rgba(255,255,255,0.04);}
.draft-body strong{color:#e2e8f0;}
.draft-body em{color:#60a5fb;font-style:normal;}
.draft-actions{display:flex;gap:6px;margin-top:8px;}
.draft-btn{padding:5px 12px;border-radius:4px;font-size:9px;font-weight:700;border:none;cursor:pointer;font-family:'Inter',sans-serif;}
.draft-send{background:#3b82f6;color:#fff;}
.draft-edit{background:rgba(255,255,255,0.05);color:#94a3b8;}

/* Next actions */
.nba-row{display:flex;align-items:center;gap:8px;padding:6px 10px;background:#111827;border-radius:5px;margin-bottom:4px;border:1px solid rgba(255,255,255,0.05);}
.nba-priority{font-size:7px;font-weight:700;padding:2px 5px;border-radius:3px;}
.p-high{background:rgba(239,68,68,0.15);color:#f87171;}
.p-med{background:rgba(245,158,11,0.15);color:#fbbf24;}
.p-low{background:rgba(16,185,129,0.15);color:#34d399;}
.nba-text{font-size:9px;color:#94a3b8;flex:1;}
.nba-text strong{color:#e2e8f0;}
.nba-due{font-size:8px;color:#4b5563;font-family:'JetBrains Mono',monospace;}

/* Comms log */
.comms-row{display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.04);}
.comms-row:last-child{border-bottom:none;}
.comms-ch{width:16px;height:16px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:8px;flex-shrink:0;}
.comms-body{flex:1;}
.comms-sender{font-size:8px;font-weight:600;color:#e2e8f0;}
.comms-preview{font-size:8px;color:#4b5563;margin-top:1px;line-height:1.4;}
.comms-time{font-size:7px;color:#374151;font-family:'JetBrains Mono',monospace;flex-shrink:0;}

/* Progress bar */
.pb{position:absolute;bottom:0;left:0;height:2px;background:linear-gradient(90deg,#3b82f6,#8b5cf6,#3b82f6);transition:width linear;z-index:50;}

/* Caption */
.cap{background:#111827;border-top:1px solid rgba(255,255,255,0.05);padding:0 20px;min-height:64px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-shrink:0;}
.cm{font-size:16px;font-weight:700;color:#f8fafc;letter-spacing:-0.3px;opacity:0;transition:opacity 0.4s ease;line-height:1.3;flex:1;}
.cm.v{opacity:1;}
.cm em{color:#60a5fb;font-style:normal;}
.cm strong{color:#a78bfa;font-style:normal;}
.sds{display:flex;gap:5px;align-items:center;}
.sdt{width:5px;height:5px;border-radius:50%;background:#1e2d40;transition:background 0.3s;}
.sdt.a{background:#3b82f6;}
</style>

<div class="app">
  <!-- Chrome -->
  <div class="chrome">
    <div class="dots"><div class="dot dot-r"></div><div class="dot dot-y"></div><div class="dot dot-g"></div></div>
    <div class="urlbar"><span style="color:#4b5563">🔒</span><span class="urlbar-d">revintel.ai</span><span id="durl" style="color:#4b5563">/accounts</span></div>
    <div class="dm-tag">DEMO MODE</div>
  </div>

  <!-- Layout -->
  <div class="layout">
    <!-- Sidebar -->
    <div class="sb">
      <div class="sb-brand">
        <div class="sb-brand-name"><span class="rev">Rev</span><span class="intel">Intel</span></div>
        <div class="sb-brand-sub">Revenue Intelligence</div>
      </div>
      <div class="sb-section">Intelligence</div>
      <div class="sb-item act" id="sb0"><div class="sb-dot"></div>Account Discovery<span class="sb-badge b">12</span></div>
      <div class="sb-item" id="sb1"><div class="sb-dot"></div>Persona Intelligence</div>
      <div class="sb-item" id="sb2"><div class="sb-dot"></div>Knowledge Graph</div>
      <div class="sb-section">Execution</div>
      <div class="sb-item" id="sb3"><div class="sb-dot"></div>AI Account Coach<span class="sb-badge">3</span></div>
      <div class="sb-item" id="sb4"><div class="sb-dot"></div>Unified Comms</div>
      <div class="sb-item" id="sb5"><div class="sb-dot"></div>Campaign Sequences</div>
      <div class="sb-section">Analytics</div>
      <div class="sb-item"><div class="sb-dot"></div>Deal Intelligence</div>
      <div class="sb-item"><div class="sb-dot"></div>Team Collaboration</div>
      <div class="sb-bottom">
        <div class="sb-user">
          <div class="sb-av">RK</div>
          <div><div class="sb-uname">R. Kumar</div><div class="sb-urole">Enterprise AE · West India</div></div>
        </div>
      </div>
    </div>

    <!-- Main -->
    <div class="main">
      <!-- Scene: Intro -->
      <div class="sc act" id="sc0">
        <div class="sc-pill">RevIntel · AI Revenue Intelligence</div>
        <div class="sc-title">From research to outreach.<br/>In minutes, not days.</div>
        <div class="sc-line"></div>
        <div class="sc-sub">AI-powered account intelligence, knowledge graph,<br/>and personalised outreach — built for enterprise sales.</div>
      </div>

      <!-- FRAME 1: Account Discovery -->
      <div class="fr" id="fr1" style="display:flex;flex-direction:column;">
        <div class="topbar">
          <div class="tb-left"><div class="tb-title">Account Discovery</div><div class="tb-sub">Search · map org structure · assign access</div></div>
          <div class="tb-right"><div class="tb-pill">● 12 accounts tracked</div><button class="tb-btn tb-btn-p">+ Add Account</button></div>
        </div>
        <div class="co" style="overflow:hidden;">
          <!-- Search -->
          <div class="search-bar rv" id="f1s1">
            <span style="color:#374151;font-size:14px;">🔍</span>
            <input type="text" id="searchInput" placeholder="Search account — e.g. HDFC Bank, Reliance, Infosys..." readonly/>
            <button class="search-btn">Search</button>
          </div>
          <!-- Account results -->
          <div class="rv" id="f1s2" style="margin-bottom:10px;">
            <div style="font-size:9px;color:#374151;margin-bottom:6px;font-weight:600;text-transform:uppercase;letter-spacing:0.8px;">Top Match</div>
            <div class="acc-card sel" id="acc1">
              <div class="acc-logo" style="background:rgba(59,130,246,0.15);color:#60a5fb;">HB</div>
              <div class="acc-info">
                <div class="acc-name">HDFC Bank Ltd.</div>
                <div class="acc-meta">Financial Services · Mumbai · 177,000 employees · NSE: HDFCBANK</div>
                <div class="acc-tags">
                  <span class="acc-tag" style="background:rgba(59,130,246,0.12);color:#60a5fb;">Enterprise</span>
                  <span class="acc-tag" style="background:rgba(16,185,129,0.12);color:#34d399;">Active ICP</span>
                  <span class="acc-tag" style="background:rgba(139,92,246,0.12);color:#a78bfa;">Digital Transformation</span>
                  <span class="acc-tag" style="background:rgba(245,158,11,0.12);color:#fbbf24;">AI Buying Signal</span>
                </div>
              </div>
              <div class="acc-score">
                <div class="acc-score-num" style="color:#34d399;">87</div>
                <div class="acc-score-lbl">ICP Score</div>
              </div>
            </div>
            <div class="acc-card" style="opacity:0.5;">
              <div class="acc-logo" style="background:rgba(139,92,246,0.12);color:#a78bfa;">AT</div>
              <div class="acc-info">
                <div class="acc-name">Axis Bank Ltd.</div>
                <div class="acc-meta">Financial Services · Mumbai · 84,000 employees</div>
              </div>
              <div class="acc-score"><div class="acc-score-num" style="color:#fbbf24;">72</div><div class="acc-score-lbl">ICP Score</div></div>
            </div>
          </div>
          <!-- Org chart -->
          <div class="rv" id="f1s3">
            <div style="font-size:9px;color:#374151;margin-bottom:6px;font-weight:600;text-transform:uppercase;letter-spacing:0.8px;">HDFC Bank — Org Structure · Technology & Digital</div>
            <div class="org">
              <div class="org-row hl rvx" id="o1">
                <div class="org-av" style="background:rgba(59,130,246,0.15);color:#60a5fb;">SS</div>
                <div><div class="org-name">Sashidhar Jagdishan</div><div class="org-role">MD & CEO</div></div>
                <span class="org-badge ob-end">Economic Buyer</span>
              </div>
              <div class="org-row rvx" id="o2">
                <div class="org-indent"></div>
                <div class="org-av" style="background:rgba(139,92,246,0.15);color:#a78bfa;">RV</div>
                <div><div class="org-name">Ramesh Venkatesan</div><div class="org-role">Chief Technology Officer</div></div>
                <span class="org-badge ob-dm">Decision Maker</span>
              </div>
              <div class="org-row rvx" id="o3">
                <div class="org-indent"></div><div class="org-indent"></div>
                <div class="org-av" style="background:rgba(16,185,129,0.15);color:#34d399;">PK</div>
                <div><div class="org-name">Priya Krishnan</div><div class="org-role">Head of Digital Banking</div></div>
                <span class="org-badge ob-ch">Champion</span>
              </div>
              <div class="org-row rvx" id="o4">
                <div class="org-indent"></div><div class="org-indent"></div>
                <div class="org-av" style="background:rgba(245,158,11,0.15);color:#fbbf24;">AM</div>
                <div><div class="org-name">Amit Mehta</div><div class="org-role">VP — Enterprise Architecture</div></div>
                <span class="org-badge ob-inf">Influencer</span>
              </div>
              <div class="org-row rvx" id="o5">
                <div class="org-indent"></div><div class="org-indent"></div>
                <div class="org-av" style="background:rgba(239,68,68,0.15);color:#f87171;">SR</div>
                <div><div class="org-name">Sunita Rao</div><div class="org-role">Chief Risk & Compliance Officer</div></div>
                <span class="org-badge ob-inf">Influencer</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scene: Persona Intel -->
      <div class="sc" id="sc1">
        <div class="sc-pill">Module 02</div>
        <div class="sc-title">Account & Persona Intelligence</div>
        <div class="sc-line"></div>
        <div class="sc-sub">360° deep intel · buying motivations · live signals<br/>from News API, LinkedIn, website</div>
      </div>

      <!-- FRAME 2: Persona Intelligence -->
      <div class="fr" id="fr2" style="display:flex;flex-direction:column;">
        <div class="topbar">
          <div class="tb-left"><div class="tb-title">Account Intelligence — HDFC Bank</div><div class="tb-sub">360° view · industry trends · persona motivations · buying signals</div></div>
          <div class="tb-right"><div class="tb-pill">Last refreshed: 2 hrs ago</div><button class="tb-btn tb-btn-s">Refresh Intel</button></div>
        </div>
        <div class="co" style="overflow:hidden;">
          <div class="kpi-strip">
            <div class="kpi rv" id="f2k1"><div class="kpi-lbl">ICP Score</div><div class="kpi-val" style="color:#34d399;">87</div><div class="kpi-sub" style="color:#34d399;">Strong fit</div></div>
            <div class="kpi rv" id="f2k2"><div class="kpi-lbl">Buying Stage</div><div class="kpi-val" style="color:#60a5fb;font-size:11px;">Evaluating</div><div class="kpi-sub" style="color:#60a5fb;">Active signals</div></div>
            <div class="kpi rv" id="f2k3"><div class="kpi-lbl">Stakeholders</div><div class="kpi-val">5</div><div class="kpi-sub" style="color:#a78bfa;">Mapped</div></div>
            <div class="kpi rv" id="f2k4"><div class="kpi-lbl">Engagement</div><div class="kpi-val" style="color:#fbbf24;">Medium</div><div class="kpi-sub" style="color:#fbbf24;">1 open email</div></div>
          </div>
          <div class="two">
            <div>
              <!-- Account priorities -->
              <div class="card rv" id="f2c1" style="margin-bottom:6px;">
                <div class="card-title">Account Priorities <span class="card-tag tag-blue">AI Analysed</span></div>
                <div class="intel-section">
                  <div class="intel-row">
                    <div class="intel-icon" style="background:rgba(59,130,246,0.12);color:#60a5fb;">📋</div>
                    <div class="intel-text"><strong>Core Banking Modernisation</strong> — ₹3,200Cr digital investment announced Q3 FY26. Migrating to cloud-native architecture by 2027.</div>
                  </div>
                  <div class="intel-row">
                    <div class="intel-icon" style="background:rgba(139,92,246,0.12);color:#a78bfa;">🤖</div>
                    <div class="intel-text"><strong>AI & GenAI Adoption</strong> — CTO stated "AI-first" mandate in Jan 2026 earnings call. Evaluating AI vendors across credit, fraud, and ops.</div>
                  </div>
                  <div class="intel-row">
                    <div class="intel-icon" style="background:rgba(239,68,68,0.12);color:#f87171;">🛡️</div>
                    <div class="intel-text"><strong>RBI Compliance</strong> — Model Risk Management guidelines effective Apr 2026. Actively seeking governance tooling.</div>
                  </div>
                </div>
              </div>
              <!-- Buying signals -->
              <div class="card rv" id="f2c2">
                <div class="card-title">Buying Signals <span class="card-tag tag-amber">Live · News API</span></div>
                <div class="signal-bar">
                  <span class="signal-lbl">Budget intent</span>
                  <div class="signal-track"><div class="signal-fill" id="sig1" style="background:#34d399;"></div></div>
                  <span class="signal-val" style="color:#34d399;">91%</span>
                </div>
                <div class="signal-bar">
                  <span class="signal-lbl">Tech stack fit</span>
                  <div class="signal-track"><div class="signal-fill" id="sig2" style="background:#60a5fb;"></div></div>
                  <span class="signal-val" style="color:#60a5fb;">84%</span>
                </div>
                <div class="signal-bar">
                  <span class="signal-lbl">Urgency</span>
                  <div class="signal-track"><div class="signal-fill" id="sig3" style="background:#fbbf24;"></div></div>
                  <span class="signal-val" style="color:#fbbf24;">76%</span>
                </div>
                <div class="signal-bar">
                  <span class="signal-lbl">Competitor risk</span>
                  <div class="signal-track"><div class="signal-fill" id="sig4" style="background:#f87171;"></div></div>
                  <span class="signal-val" style="color:#f87171;">62%</span>
                </div>
              </div>
            </div>
            <div>
              <!-- Persona report -->
              <div class="card rv" id="f2c3">
                <div class="card-title">Persona Report — Champion <span class="card-tag tag-purple">Deep Analysis</span></div>
                <div class="persona">
                  <div class="persona-header">
                    <div class="persona-av" style="background:rgba(16,185,129,0.15);color:#34d399;">PK</div>
                    <div>
                      <div class="persona-name">Priya Krishnan</div>
                      <div class="persona-role">Head of Digital Banking · HDFC Bank</div>
                    </div>
                  </div>
                  <div style="font-size:8px;color:#4b5563;margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">KPIs she owns</div>
                  <div class="kpi-chips">
                    <span class="kpi-chip">Digital txn volume</span>
                    <span class="kpi-chip">App NPS score</span>
                    <span class="kpi-chip">STP rate</span>
                    <span class="kpi-chip">Downtime SLA</span>
                    <span class="kpi-chip">Cost per txn</span>
                  </div>
                  <div style="font-size:8px;color:#4b5563;margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Buying motivations</div>
                  <div class="motiv-row"><div class="motiv-dot" style="background:#34d399;"></div><span>Wants to reduce manual ops cost by 40% — key board KPI</span></div>
                  <div class="motiv-row"><div class="motiv-dot" style="background:#60a5fb;"></div><span>Needs AI that integrates with existing Finacle stack</span></div>
                  <div class="motiv-row"><div class="motiv-dot" style="background:#a78bfa;"></div><span>RBI compliance is non-negotiable — any AI must be auditable</span></div>
                  <div class="motiv-row"><div class="motiv-dot" style="background:#fbbf24;"></div><span>Prefers proof-of-concept before full commitment</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scene: Knowledge Graph -->
      <div class="sc" id="sc2">
        <div class="sc-pill">Module 03</div>
        <div class="sc-title">GTM Knowledge Graph</div>
        <div class="sc-line"></div>
        <div class="sc-sub">Query your product, collaterals, CRM, and case studies.<br/>AI surfaces the right proof point in real-time.</div>
      </div>

      <!-- FRAME 3: Knowledge Graph -->
      <div class="fr" id="fr3" style="display:flex;flex-direction:column;">
        <div class="topbar">
          <div class="tb-left"><div class="tb-title">GTM Knowledge Graph</div><div class="tb-sub">Sources: Product docs · Case studies · CRM · SharePoint · Website · 847 documents indexed</div></div>
          <div class="tb-right"><div class="tb-pill">847 docs indexed</div><button class="tb-btn tb-btn-s">Add Source</button></div>
        </div>
        <div class="co" style="overflow:hidden;">
          <div class="two">
            <div>
              <!-- Query interface -->
              <div class="kg-interface rv" id="f3q1" style="margin-bottom:8px;">
                <div class="kg-topbar">
                  <div class="kg-dot" style="background:#34d399;"></div>
                  <div class="kg-dot" style="background:#fbbf24;"></div>
                  <div class="kg-dot" style="background:#f87171;"></div>
                  <div class="kg-title">Knowledge Query Interface</div>
                </div>
                <div class="kg-query-row">
                  <div class="kg-query">
                    <div class="kg-query-icon">?</div>
                    <span id="kgQueryText" style="color:#4b5563;font-style:italic;">What proof points do we have for AI in banking fraud detection?</span>
                  </div>
                </div>
                <div class="kg-thinking" id="kgThinking" style="display:none;">
                  <div class="kg-think-dot"></div><div class="kg-think-dot"></div><div class="kg-think-dot"></div>
                  <span>Searching 847 documents...</span>
                </div>
                <div class="kg-answer" id="kgAnswer" style="display:none;">
                  <div class="kg-answer-label">✦ Knowledge Graph Result</div>
                  <div class="kg-answer-text">Found <strong>3 relevant case studies</strong> and <strong>2 product datasheets</strong> matching fraud detection in banking. Top match: <strong>Axis Bank pilot — 43% reduction in false positives</strong> using our real-time transaction scoring module. Also surfaced RBI Model Risk Management alignment documentation.</div>
                  <div class="kg-sources">
                    <span class="kg-source">📄 Axis Bank Case Study</span>
                    <span class="kg-source">📄 Fraud Detection Datasheet</span>
                    <span class="kg-source">📋 RBI MRM Compliance Doc</span>
                    <span class="kg-source">📊 BFSI ROI Calculator</span>
                  </div>
                </div>
              </div>
              <!-- Second query -->
              <div class="kg-interface rv" id="f3q2">
                <div class="kg-topbar">
                  <div class="kg-dot" style="background:#34d399;"></div><div class="kg-dot" style="background:#fbbf24;"></div><div class="kg-dot" style="background:#f87171;"></div>
                  <div class="kg-title">Knowledge Query Interface</div>
                </div>
                <div class="kg-query-row">
                  <div class="kg-query">
                    <div class="kg-query-icon">?</div>
                    <span>Best value proposition for a Head of Digital Banking persona?</span>
                  </div>
                </div>
                <div class="kg-answer">
                  <div class="kg-answer-label">✦ Knowledge Graph Result</div>
                  <div class="kg-answer-text">For <strong>Head of Digital Banking</strong> persona: lead with <strong>operational cost reduction</strong> (avg 38% reduction in manual processing) and <strong>STP rate improvement</strong>. Reference the ICICI Digital Banking deployment — <em>STP improved from 61% to 89% in 6 months.</em> Pair with RBI compliance narrative — critical for HDFC specifically.</div>
                  <div class="kg-sources">
                    <span class="kg-source">📄 ICICI Case Study</span>
                    <span class="kg-source">📊 Digital Banking ROI</span>
                    <span class="kg-source">📋 Persona Playbook</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <!-- Proof point card -->
              <div class="card rv" id="f3p1" style="margin-bottom:8px;">
                <div class="card-title">Recommended Proof Points <span class="card-tag tag-purple">For HDFC · Priya Krishnan</span></div>
                <div class="intel-row">
                  <div class="intel-icon" style="background:rgba(16,185,129,0.12);color:#34d399;">✓</div>
                  <div class="intel-text"><strong>Axis Bank:</strong> 43% reduction in fraud false positives. 18-week deployment. RBI-compliant audit trail.</div>
                </div>
                <div class="intel-row">
                  <div class="intel-icon" style="background:rgba(59,130,246,0.12);color:#60a5fb;">✓</div>
                  <div class="intel-text"><strong>ICICI Bank:</strong> STP rate 61%→89% in 6 months. Cost per txn down 34%. Finacle-integrated.</div>
                </div>
                <div class="intel-row">
                  <div class="intel-icon" style="background:rgba(139,92,246,0.12);color:#a78bfa;">✓</div>
                  <div class="intel-text"><strong>Kotak Mahindra:</strong> AI governance framework certified under RBI MRM guidelines. Model explainability built-in.</div>
                </div>
              </div>
              <!-- Value prop -->
              <div class="card rv" id="f3p2">
                <div class="card-title">AI-Generated Value Prop <span class="card-tag tag-blue">Context-matched</span></div>
                <div class="kg-proof" style="margin:0;border-radius:5px;">
                  For <strong>HDFC Bank's digital banking mandate</strong>, our platform delivers: <em>40% reduction in ops cost</em> through AI-driven STP, <em>RBI MRM-compliant</em> model governance out of the box, and <em>Finacle-native integration</em> — no rip-and-replace. Proven across 3 Tier-1 Indian banks. Typical POC to production: <strong>12 weeks.</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scene: AI Coach -->
      <div class="sc" id="sc3">
        <div class="sc-pill">Module 04</div>
        <div class="sc-title">AI Account Coach</div>
        <div class="sc-line"></div>
        <div class="sc-sub">Hyper-personalised outreach · next-best-action<br/>Unified comms · deal coaching</div>
      </div>

      <!-- FRAME 4: AI Account Coach -->
      <div class="fr" id="fr4" style="display:flex;flex-direction:column;">
        <div class="topbar">
          <div class="tb-left"><div class="tb-title">AI Account Coach — HDFC Bank</div><div class="tb-sub">Priya Krishnan · Head of Digital Banking · Champion</div></div>
          <div class="tb-right"><div class="tb-pill">● 3 pending actions</div><button class="tb-btn tb-btn-p">Launch Campaign</button></div>
        </div>
        <div class="co" style="overflow:hidden;">
          <div class="two">
            <div>
              <!-- Coach chat -->
              <div class="coach-panel rv" id="f4c1">
                <div class="coach-header">
                  <div class="coach-title">✦ AI Account Coach</div>
                  <div class="coach-status">Active</div>
                </div>
                <div class="coach-messages">
                  <div class="msg rv" id="f4m1">
                    <div class="msg-av usr">RK</div>
                    <div class="msg-bubble">Draft a first outreach email to Priya Krishnan. Use the fraud detection proof points.</div>
                  </div>
                  <div class="msg rv" id="f4m2">
                    <div class="msg-av ai">✦</div>
                    <div class="msg-bubble ai-bubble">Drafting a hyper-personalised email for <em>Priya Krishnan</em> using the Axis Bank fraud case study, RBI MRM compliance angle, and her KPI context (STP rate, ops cost). Generating now...</div>
                  </div>
                </div>
              </div>
              <!-- Draft email -->
              <div class="draft-panel rv" id="f4d1">
                <div class="draft-header">
                  <div class="draft-title">✦ AI-Generated Outreach</div>
                  <div class="draft-channel">
                    <button class="channel-btn ch-active">Email</button>
                    <button class="channel-btn ch-inactive">LinkedIn</button>
                    <button class="channel-btn ch-inactive">WhatsApp</button>
                  </div>
                </div>
                <div class="draft-to">To: <span class="draft-to-name">Priya Krishnan</span> · Head of Digital Banking · HDFC Bank · priya.krishnan@hdfcbank.com</div>
                <div class="draft-body" id="draftBody" style="min-height:80px;"></div>
                <div class="draft-actions">
                  <button class="draft-btn draft-send">Send Now</button>
                  <button class="draft-btn draft-edit">Edit</button>
                  <button class="draft-btn draft-edit">Regenerate</button>
                </div>
              </div>
            </div>
            <div>
              <!-- Next best actions -->
              <div class="card rv" id="f4n1" style="margin-bottom:8px;">
                <div class="card-title">Next Best Actions <span class="card-tag tag-blue">AI Recommended</span></div>
                <div class="nba-row">
                  <span class="nba-priority p-high">HIGH</span>
                  <div class="nba-text"><strong>Send intro email</strong> to Priya Krishnan — fraud detection angle · RBI compliance hook</div>
                  <span class="nba-due">Today</span>
                </div>
                <div class="nba-row">
                  <span class="nba-priority p-high">HIGH</span>
                  <div class="nba-text"><strong>Connect on LinkedIn</strong> with Ramesh Venkatesan (CTO) — reference ICICI case study</div>
                  <span class="nba-due">+2d</span>
                </div>
                <div class="nba-row">
                  <span class="nba-priority p-med">MED</span>
                  <div class="nba-text"><strong>Share RBI MRM whitepaper</strong> with Sunita Rao (Risk & Compliance)</div>
                  <span class="nba-due">+3d</span>
                </div>
                <div class="nba-row">
                  <span class="nba-priority p-low">LOW</span>
                  <div class="nba-text"><strong>Propose POC</strong> on claims fraud detection — 4-week timeline, no commitment</div>
                  <span class="nba-due">+7d</span>
                </div>
              </div>
              <!-- Comms log -->
              <div class="card rv" id="f4n2">
                <div class="card-title">Unified Comms Log <span class="card-tag tag-purple">All channels</span></div>
                <div class="comms-row">
                  <div class="comms-ch" style="background:rgba(59,130,246,0.12);color:#60a5fb;">✉</div>
                  <div class="comms-body"><div class="comms-sender">Priya Krishnan → R. Kumar</div><div class="comms-preview">Thanks for sharing the Axis Bank case study. Could we schedule a 30-min call this...</div></div>
                  <span class="comms-time">2h ago</span>
                </div>
                <div class="comms-row">
                  <div class="comms-ch" style="background:rgba(16,185,129,0.12);color:#34d399;">in</div>
                  <div class="comms-body"><div class="comms-sender">R. Kumar → Ramesh Venkatesan</div><div class="comms-preview">Connection accepted · Shared ICICI Digital Banking ROI study</div></div>
                  <span class="comms-time">1d ago</span>
                </div>
                <div class="comms-row">
                  <div class="comms-ch" style="background:rgba(37,211,102,0.12);color:#25d366;">W</div>
                  <div class="comms-body"><div class="comms-sender">Amit Mehta → R. Kumar</div><div class="comms-preview">Does your platform support Finacle APIs? We're standardised on Infosys stack</div></div>
                  <span class="comms-time">2d ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="pb" id="dpb"></div>
    </div>
  </div>

  <!-- Caption -->
  <div class="cap">
    <div class="cm v" id="dcap">60–70% of sales rep time. <em>Not selling.</em> RevIntel changes that.</div>
    <div class="sds">
      <div class="sdt a" id="ds0"></div><div class="sdt" id="ds1"></div><div class="sdt" id="ds2"></div><div class="sdt" id="ds3"></div>
    </div>
  </div>
</div>`;
  (function(){
  // ── Animation Engine ──
(function(){
  const pbar  = document.getElementById('dpb');
  const capEl = document.getElementById('dcap');
  if(!pbar||!capEl) return;

  const TOTAL = 40000;
  let timers = [];
  const t   = (ms,fn) => { const id=setTimeout(fn,ms); timers.push(id); };
  const show = id => { const el=document.getElementById(id); if(el) el.classList.add('show'); };
  const setProgress = (pct,dur) => { pbar.style.transition=`width ${dur}ms linear`; pbar.style.width=pct+'%'; };
  const setCaption  = txt => { capEl.classList.remove('v'); setTimeout(()=>{ capEl.innerHTML=txt; capEl.classList.add('v'); },350); };
  const setUrl      = u => { const el=document.getElementById('durl'); if(el) el.textContent=u; };
  const setDots     = i => { document.querySelectorAll('.sdt').forEach((d,j)=>d.classList.toggle('a',j===i)); };
  const setSB       = i => { document.querySelectorAll('.sb-item').forEach((s,j)=>s.classList.toggle('act',j===i)); };

  const showScene = (scId,nav,url) => {
    document.querySelectorAll('.sc').forEach(s=>s.classList.remove('act'));
    document.querySelectorAll('.fr').forEach(f=>f.classList.remove('act'));
    const sc=document.getElementById(scId); if(sc) sc.classList.add('act');
    setDots(nav); setSB(nav); setUrl(url);
  };
  const showFrame = (frId,nav,url) => {
    document.querySelectorAll('.sc').forEach(s=>s.classList.remove('act'));
    document.querySelectorAll('.fr').forEach(f=>f.classList.remove('act'));
    const fr=document.getElementById(frId); if(fr) fr.classList.add('act');
    setDots(nav); setSB(nav); setUrl(url);
  };

  // Typewriter for search input
  const typeSearch = (text, delay=0) => {
    const el=document.getElementById('searchInput'); if(!el) return;
    el.value=''; let i=0;
    setTimeout(()=>{
      const iv=setInterval(()=>{ el.value+=text[i]; i++; if(i>=text.length) clearInterval(iv); },40);
    },delay);
  };

  // KG query reveal
  const revealKGAnswer = () => {
    const qt=document.getElementById('kgQueryText');
    if(qt){ qt.style.color='#e2e8f0'; qt.style.fontStyle='normal'; }
    const th=document.getElementById('kgThinking');
    if(th) th.style.display='flex';
    setTimeout(()=>{
      if(th) th.style.display='none';
      const ans=document.getElementById('kgAnswer'); if(ans) ans.style.display='block';
    },2200);
  };

  // Draft email typewriter
  const typeDraft = () => {
    const el=document.getElementById('draftBody'); if(!el) return;
    const text=`Subject: Reducing fraud ops cost at HDFC Bank — 43% improvement at Axis\n\nDear Priya,\n\nI came across HDFC Bank's <strong>AI-first mandate for FY26</strong> and your focus on reducing digital ops cost. Given the <em>RBI Model Risk Management</em> guidelines effective this quarter, I thought you'd find this relevant.\n\nAt <strong>Axis Bank</strong>, we reduced fraud false positives by 43% in 18 weeks — fully RBI MRM compliant, Finacle-integrated, with complete model explainability.\n\nWould a 30-minute call make sense this week to explore if a similar POC fits your timeline?\n\nBest,\nRahul Kumar`;
    el.innerHTML=''; let i=0;
    const iv=setInterval(()=>{
      if(i<text.length){ el.innerHTML=text.substring(0,i+1); i++; }
      else clearInterval(iv);
    },18);
  };

  function runSeq(){
    timers.forEach(clearTimeout); timers=[];

    // Reset
    document.querySelectorAll('.rv,.rvx').forEach(el=>el.classList.remove('show'));
    const kgA=document.getElementById('kgAnswer'); if(kgA) kgA.style.display='none';
    const kgT=document.getElementById('kgThinking'); if(kgT) kgT.style.display='none';
    const qt=document.getElementById('kgQueryText'); if(qt){qt.style.color='#4b5563';qt.style.fontStyle='italic';}
    const db=document.getElementById('draftBody'); if(db) db.innerHTML='';
    const si=document.getElementById('searchInput'); if(si) si.value='';
    ['sig1','sig2','sig3','sig4'].forEach(id=>{ const el=document.getElementById(id); if(el) el.style.width='0%'; });

    // ── SCENE 0: Intro (0–2s) ──
    t(0,()=>{
      showScene('sc0',0,'/accounts');
      setProgress(0,100);
      setCaption('60–70% of sales rep time. <em>Not selling.</em> RevIntel changes that.');
    });

    // ── FRAME 1: Account Discovery (2–12s) ──
    t(2000,()=>{ showFrame('fr1',0,'/accounts'); setProgress(20,38000); });
    t(2400,()=>show('f1s1'));
    t(3000,()=>typeSearch('HDFC Bank'));
    t(4200,()=>show('f1s2'));
    t(5000,()=>setCaption('HDFC Bank. ICP score 87. <em>AI buying signal detected.</em>'));
    t(6000,()=>show('f1s3'));
    t(6400,()=>show('o1'));
    t(6800,()=>show('o2'));
    t(7200,()=>show('o3'));
    t(7600,()=>show('o4'));
    t(8000,()=>show('o5'));
    t(8800,()=>setCaption('Full org mapped. <em>Champion identified.</em> Decision maker, influencers — all tracked.'));

    // ── TRANSITION: Persona Intel (12s) ──
    t(12000,()=>{
      showScene('sc1',1,'/persona-intelligence');
      setCaption('360° intel. <em>Buying motivations.</em> Live signals from LinkedIn and News API.');
    });

    // ── FRAME 2: Persona Intelligence (14–22s) ──
    t(14000,()=>{ showFrame('fr2',1,'/persona-intelligence'); });
    t(14400,()=>show('f2k1'));
    t(14700,()=>show('f2k2'));
    t(15000,()=>show('f2k3'));
    t(15300,()=>show('f2k4'));
    t(15800,()=>show('f2c1'));
    t(16400,()=>show('f2c2'));
    // Animate signal bars
    t(16800,()=>{
      setTimeout(()=>{ const e=document.getElementById('sig1'); if(e) e.style.width='91%'; },0);
      setTimeout(()=>{ const e=document.getElementById('sig2'); if(e) e.style.width='84%'; },200);
      setTimeout(()=>{ const e=document.getElementById('sig3'); if(e) e.style.width='76%'; },400);
      setTimeout(()=>{ const e=document.getElementById('sig4'); if(e) e.style.width='62%'; },600);
    });
    t(17400,()=>show('f2c3'));
    t(18200,()=>setCaption('RBI compliance mandate. AI-first board directive. <em>Urgency is real.</em>'));

    // ── TRANSITION: Knowledge Graph (22s) ──
    t(22000,()=>{
      showScene('sc2',2,'/knowledge-graph');
      setCaption('Query your collaterals. <em>AI surfaces the right proof point.</em> In seconds.');
    });

    // ── FRAME 3: Knowledge Graph (24–31s) ──
    t(24000,()=>{ showFrame('fr2b',2,'/knowledge-graph'); showFrame('fr3',2,'/knowledge-graph'); });
    t(24400,()=>show('f3q1'));
    t(25000,()=>revealKGAnswer());
    t(27400,()=>show('f3q2'));
    t(28200,()=>show('f3p1'));
    t(29000,()=>show('f3p2'));
    t(29600,()=>setCaption('Axis Bank. ICICI. Kotak. <em>Right proof point, right persona.</em> Instantly.'));

    // ── TRANSITION: AI Coach (31s) ──
    t(31000,()=>{
      showScene('sc3',3,'/ai-coach');
      setCaption('AI drafts the email. <em>Context from 847 documents.</em> Personalised to Priya Krishnan.');
    });

    // ── FRAME 4: AI Coach (33–40s) ──
    t(33000,()=>{ showFrame('fr4',3,'/ai-coach'); });
    t(33400,()=>show('f4c1'));
    t(33800,()=>show('f4m1'));
    t(34400,()=>show('f4m2'));
    t(35200,()=>{ show('f4d1'); typeDraft(); });
    t(37000,()=>show('f4n1'));
    t(37800,()=>show('f4n2'));
    t(38600,()=>setCaption('<strong>Research done. Outreach ready. Comms logged.</strong> <em>12–15 hours back per rep per week.</em>'));

    // ── LOOP ──
    t(40200,()=>{ setProgress(0,100); setTimeout(()=>{ setProgress(100,TOTAL); runSeq(); },200); });
  }

  setTimeout(()=>{ setProgress(100,TOTAL); runSeq(); },500);
})();

  })();
}
