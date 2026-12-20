window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>记工本</title>
<meta name="theme-color" content="#1f9d6b">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="记工本">
<style>
  :root{
    --bg:#f4f5f7;
    --card:#ffffff;
    --ink:#1c2330;
    --sub:#6b7280;
    --line:#e8eaee;
    --green:#1f9d6b;
    --green-d:#178057;
    --orange:#e8913a;
    --orange-d:#c97726;
    --gray:#9aa1ad;
    --blue:#4f7cf7;
    --blue-d:#3a63d8;
    --red:#d9534f;
    --radius:16px;
  }
  *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
  html,body{height:100%;overscroll-behavior:none;}
  body{
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Helvetica Neue",sans-serif;
    background:var(--bg);color:var(--ink);
    padding:env(safe-area-inset-top) 16px env(safe-area-inset-bottom);
    max-width:520px;margin:0 auto;
    -webkit-user-select:none;user-select:none;
    -webkit-touch-callout:none;touch-action:manipulation;overflow-x:hidden;
  }
  input,textarea,select{-webkit-user-select:text;user-select:text;}
  /* ===== 顶部 ===== */
  header{padding:18px 0 10px;}
  header h1{font-size:22px;font-weight:700;letter-spacing:.5px;}
  header p{color:var(--sub);font-size:13px;margin-top:4px;}

  /* ===== 统计卡片 ===== */
  .stat{
    background:var(--card);border-radius:var(--radius);padding:18px;
    box-shadow:0 1px 3px rgba(0,0,0,.06);margin-top:12px;
  }
  .stat .total{display:flex;align-items:baseline;gap:6px;}
  .stat .total .label{color:var(--sub);font-size:14px;}
  .stat .total .money{font-size:30px;font-weight:800;color:var(--green-d);}
  .stat .total .unit{color:var(--sub);font-size:14px;}
  .stat .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;}
  .stat .cell{text-align:center;}
  .stat .cell b{display:block;font-size:18px;font-weight:700;}
  .stat .cell span{font-size:12px;color:var(--sub);}

  /* ===== 日薪设置 ===== */
  .wage{
    background:var(--card);border-radius:var(--radius);padding:14px 18px;margin-top:12px;
    display:flex;align-items:center;justify-content:space-between;gap:12px;
    box-shadow:0 1px 3px rgba(0,0,0,.06);
  }
  .wage .t{font-size:15px;font-weight:600;}
  .wage .t small{display:block;color:var(--sub);font-weight:400;font-size:12px;margin-top:2px;}
  .wage .input-wrap{display:flex;align-items:center;gap:4px;}
  .wage input{
    width:96px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;
    font-size:16px;text-align:right;color:var(--ink);background:#fafbfc;
  }
  .wage .yuan{color:var(--sub);font-size:14px;}

  /* ===== 月份切换 ===== */
  .month-nav{display:flex;align-items:center;justify-content:space-between;margin:18px 2px 10px;}
  .month-nav .arrow{
    width:36px;height:36px;border-radius:10px;background:var(--card);border:1px solid var(--line);
    display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--ink);cursor:pointer;
  }
  .month-nav .cur{font-size:16px;font-weight:700;}
  .month-nav .today-btn{font-size:13px;color:var(--green-d);background:none;border:none;cursor:pointer;}

  /* ===== 月历 ===== */
  .cal{background:var(--card);border-radius:var(--radius);padding:12px;box-shadow:0 1px 3px rgba(0,0,0,.06);}
  .cal .wk{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;color:var(--sub);font-size:12px;margin-bottom:6px;}
  .cal .days{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;}
  .cal .d{
    aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
    border-radius:12px;font-size:14px;position:relative;cursor:pointer;color:var(--ink);
  }
  .cal .d.out{color:#c4c9d2;}
  .cal .d.sel{outline:2px solid var(--green);outline-offset:-2px;}
  .cal .d .tag{font-size:10px;margin-top:1px;}
  .cal .d.full{background:#e7f5ee;}
  .cal .d.half{background:#fdf1e3;}
  .cal .d.rest{background:#f0f1f3;}
  .cal .d.part{background:#e8eefc;}
  .cal .d.today::after{content:"";position:absolute;top:5px;right:5px;width:6px;height:6px;border-radius:50%;background:var(--green);}

  /* ===== 三个记工按钮 ===== */
  .actions{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;}
  .actions button{
    border:none;border-radius:var(--radius);padding:16px 6px;color:#fff;font-size:16px;font-weight:700;
    display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;
  }
  .actions button small{font-size:11px;font-weight:400;opacity:.9;}
  .actions .b-full{background:var(--green);}
  .actions .b-half{background:var(--orange);}
  .actions .b-rest{background:var(--gray);}
  .actions .b-part{background:var(--blue);}
  .actions button:active{filter:brightness(.92);}

  /* ===== 拍照 ===== */
  .thumb{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;}
  .thumb img{width:56px;height:56px;border-radius:10px;object-fit:cover;cursor:pointer;border:1px solid var(--line);}
  .photo-count{font-size:12px;color:var(--blue-d);cursor:pointer;margin-left:6px;}
  .photo-modal-img{width:100%;border-radius:12px;max-height:55vh;object-fit:contain;background:#000;transform-origin:center center;will-change:transform;touch-action:none;}
  .photo-meta{font-size:12px;color:var(--sub);margin:10px 0;line-height:1.7;white-space:pre-line;}
  .photo-nav{display:flex;gap:10px;margin-top:12px;}
  .photo-nav button{flex:1;padding:11px;border-radius:12px;border:1px solid var(--line);background:#f0f1f3;font-size:14px;cursor:pointer;}
  .photo-nav .p-del{background:#fbecec;color:var(--red);border-color:#f3c9c8;}

  /* ===== 明细列表 ===== */
  .list-head{display:flex;align-items:center;justify-content:space-between;margin:18px 2px 10px;}
  .list-head h2{font-size:16px;font-weight:700;}
  .list-head button{background:none;border:none;color:var(--green-d);font-size:13px;cursor:pointer;}
  .list{background:var(--card);border-radius:var(--radius);overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.06);}
  .row{display:flex;align-items:center;padding:14px 16px;border-bottom:1px solid var(--line);}
  .row:last-child{border-bottom:none;}
  .row .info{flex:1;min-width:0;}
  .row .info .date{font-size:15px;font-weight:600;}
  .row .info .sub{font-size:12px;color:var(--sub);margin-top:2px;}
  .row .money{font-size:16px;font-weight:700;margin-right:12px;}
  .row .del{background:none;border:none;color:var(--red);font-size:13px;cursor:pointer;padding:6px;}
  .badge{display:inline-block;font-size:11px;padding:2px 8px;border-radius:8px;margin-left:6px;}
  .badge.full{background:#e7f5ee;color:var(--green-d);}
  .badge.half{background:#fdf1e3;color:var(--orange-d);}
  .badge.rest{background:#f0f1f3;color:var(--sub);}
  .badge.part{background:#e8eefc;color:var(--blue-d);}
  .badge.photo{background:#eef3ee;color:#3a6b4f;}
  .empty{padding:30px 16px;text-align:center;color:var(--sub);font-size:14px;}

  /* ===== 兼职金额弹窗 ===== */
  .modal-mask{position:fixed;inset:0;background:rgba(0,0,0,.42);display:none;align-items:center;justify-content:center;padding:24px;z-index:50;}
  .modal-mask.show{display:flex;}
  .loc-loading{position:fixed;inset:0;background:rgba(0,0,0,.42);display:none;align-items:center;justify-content:center;z-index:60;padding:24px;}
  .loc-loading.show{display:flex;}
  .loc-loading-box{background:#fff;border-radius:16px;padding:24px 28px;display:flex;flex-direction:column;align-items:center;gap:14px;font-size:15px;color:var(--ink);}
  .loc-spinner{width:28px;height:28px;border:3px solid #e6ebf5;border-top-color:var(--blue);border-radius:50%;animation:loc-spin .8s linear infinite;}
  @keyframes loc-spin{to{transform:rotate(360deg);}}
  .modal{background:#fff;border-radius:16px;padding:20px;width:100%;max-width:320px;}
  .modal h3{font-size:17px;font-weight:700;margin-bottom:4px;}
  .modal .m-sub{font-size:12px;color:var(--sub);margin-bottom:14px;}
  .modal .m-input{display:flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;}
  .modal .m-input .yuan{color:var(--sub);font-size:16px;}
  .modal .m-input input{flex:1;border:none;outline:none;font-size:18px;color:var(--ink);background:transparent;}
  .modal .m-btns{display:flex;gap:10px;margin-top:16px;}
  .modal .m-btns button{flex:1;padding:12px;border-radius:12px;border:none;font-size:15px;font-weight:600;cursor:pointer;}
  .modal .m-cancel{background:#f0f1f3;color:var(--ink);}
  .modal .m-ok{background:var(--blue);color:#fff;}
  .modal .m-danger{background:var(--red);color:#fff;}

  .foot{margin:18px 0 30px;display:flex;gap:10px;}
  .foot button{flex:1;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-size:14px;cursor:pointer;color:var(--ink);}
  .tip{margin:10px 2px 0;color:var(--sub);font-size:12px;line-height:1.7;}

  /* ===== 年度汇总 ===== */
  .year{background:var(--card);border-radius:var(--radius);padding:18px;margin-top:12px;box-shadow:0 1px 3px rgba(0,0,0,.06);}
  .year .y-head{display:flex;align-items:baseline;justify-content:space-between;}
  .year .y-head .label{color:var(--sub);font-size:14px;}
  .year .y-head .money{font-size:26px;font-weight:800;color:var(--ink);}
  .year .y-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px;}
  .year .y-grid .cell{text-align:center;background:#fafbfc;border-radius:12px;padding:10px;}
  .year .y-grid .cell b{display:block;font-size:17px;font-weight:700;}
  .year .y-grid .cell span{font-size:12px;color:var(--sub);}
  .year .months{margin-top:14px;}
  .year .m-row{display:flex;align-items:center;padding:11px 4px;border-bottom:1px solid var(--line);cursor:pointer;}
  .year .m-row:last-child{border-bottom:none;}
  .year .m-row .m-name{width:74px;font-size:14px;font-weight:600;}
  .year .m-row .m-bar{flex:1;height:8px;border-radius:6px;background:#f0f1f3;margin:0 12px;overflow:hidden;}
  .year .m-row .m-bar i{display:block;height:100%;border-radius:6px;background:var(--green);}
  .year .m-row .m-money{width:96px;text-align:right;font-size:14px;font-weight:700;}
  .year .m-row .m-money small{display:block;font-size:11px;color:var(--sub);font-weight:400;}
  .year .m-row.zero .m-money{color:var(--sub);font-weight:400;}

  /* ===== 年度预支 ===== */
  .adv{margin-top:14px;border-top:1px solid var(--line);padding-top:14px;}
  .adv .adv-line{display:flex;align-items:baseline;justify-content:space-between;padding:6px 2px;}
  .adv .adv-line .adv-label{font-size:13px;color:var(--sub);}
  .adv .adv-line .adv-num{font-size:16px;font-weight:700;color:var(--orange-d);}
  .adv .adv-line.net .adv-num{font-size:18px;font-weight:800;color:var(--green-d);}
  .adv .adv-btn{
    width:100%;margin-top:10px;padding:11px;border-radius:12px;border:1px dashed var(--orange);
    background:#fffaf3;color:var(--orange-d);font-size:14px;font-weight:600;cursor:pointer;
  }
  .adv .adv-list{margin-top:10px;}
  .adv .adv-row{display:flex;align-items:center;padding:9px 2px;border-bottom:1px solid var(--line);font-size:13px;}
  .adv .adv-row:last-child{border-bottom:none;}
  .adv .adv-row .d{width:82px;color:var(--sub);}
  .adv .adv-row .a{flex:1;text-align:right;font-weight:700;color:var(--orange-d);}
  .adv .adv-row .x{background:none;border:none;color:var(--red);font-size:12px;padding:4px 8px;cursor:pointer;}
  .adv .adv-thumbs{display:flex;gap:6px;align-items:center;margin:0 4px;}
  .adv .adv-thumbs img{width:36px;height:36px;border-radius:8px;object-fit:cover;cursor:pointer;border:1px solid var(--line);}
  .adv .adv-empty{color:var(--sub);font-size:12px;text-align:center;padding:8px 0;}
  .loc-btn{background:none;border:none;color:var(--blue-d);font-size:12px;padding:4px 0;cursor:pointer;}
  .loc-btn.loc-retry{color:#c0392b;}
  .loc-link{color:var(--blue-d)!important;}
  .loc-coord{font-size:13px;color:var(--sub);margin:10px 0;line-height:1.7;white-space:pre-line;}
  .loc-map{display:block;width:100%;text-align:center;padding:12px;border-radius:12px;background:var(--blue);color:#fff;font-size:15px;font-weight:600;text-decoration:none;}
  .map-list{display:flex;flex-direction:column;gap:9px;margin:12px 0 4px;}
  .map-item{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:13px 14px;border-radius:12px;border:1px solid var(--line);background:#fafbfc;color:var(--ink);font-size:15px;font-weight:600;text-decoration:none;}
  .map-item small{display:block;color:var(--sub);font-size:11px;font-weight:400;margin-top:2px;}
  .map-item .arrow{color:var(--blue-d);font-size:18px;font-weight:700;}
  .map-item.apple{background:#f2f7ff;border-color:#d8e5ff;}
  .map-item.amap{background:#f0fbf4;border-color:#cdeed9;}
  .map-item.baidu{background:#f3f6ff;border-color:#dce5ff;}
  .map-item.qq{background:#fff8ed;border-color:#f5dfbd;}
  .map-note{font-size:11px;color:var(--sub);line-height:1.6;margin:8px 0 0;}

  /* ===== 补充材料 / 工作内容 ===== */
  .note-line{font-size:12px;color:#3f5a50;margin-top:5px;line-height:1.6;white-space:pre-line;word-break:break-word;}
  .note-line .note-label{color:var(--sub);margin-right:4px;}
  .supp-btn{background:none;border:none;color:var(--green-d);font-size:12px;padding:4px 0;cursor:pointer;}
  .btn-row{display:flex;align-items:center;gap:14px;margin-top:2px;}
  .supp-textarea{width:100%;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:15px;background:#fafbfc;resize:vertical;min-height:84px;color:var(--ink);}
  .supp-label{font-size:13px;color:var(--sub);display:block;margin:10px 0 6px;}
  .supp-thumbs{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;}
  .supp-thumbs img{width:56px;height:56px;border-radius:10px;object-fit:cover;cursor:pointer;border:1px solid var(--line);}

  /* ===== 双视图切换 ===== */
  .tabs{display:flex;gap:6px;background:#eceef1;border-radius:12px;padding:4px;margin:12px 0;}
  .tabs button{
    flex:1;border:none;background:none;padding:9px 0;border-radius:9px;font-size:14px;
    font-weight:600;color:var(--sub);cursor:pointer;
  }
  .tabs button.on{background:var(--card);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.1);}
  .viewport{overflow:hidden;width:100%;}
  .track{display:flex;width:200%;transition:transform .28s ease;}
  .panel{width:50%;flex:none;min-width:0;}
  .panel-inner{padding-right:12px;}
  .panel:last-child .panel-inner{padding-right:0;padding-left:12px;}
</style>
</head>
<body>

<header>
  <h1>记工本</h1>
  <p>按天记工，自动算工资，数据保存在本机</p>
</header>

<div class="tabs">
  <button id="tabMonth" class="on">记工</button>
  <button id="tabYear">年度</button>
</div>

<div class="viewport" id="viewport">
  <div class="track" id="track">

    <!-- ===== 面板一：记工 ===== -->
    <div class="panel">
      <div class="panel-inner">

<!-- 统计 -->
<section class="stat">
  <div class="total">
    <span class="label">本月工资</span>
    <span class="money" id="totalMoney">0.00</span>
    <span class="unit">元</span>
  </div>
  <div class="grid">
    <div class="cell"><b id="totalDays">0</b><span>总工天</span></div>
    <div class="cell"><b id="workDays">0</b><span>出勤天数</span></div>
    <div class="cell"><b id="restDays">0</b><span>兼职笔数</span></div>
  </div>
</section>

<!-- 日薪 -->
<section class="wage">
  <div class="t">日薪（全天）<small>修改后自动按新日薪计算</small></div>
  <div class="input-wrap">
    <span class="yuan">¥</span>
    <input type="number" id="dailyWage" min="0" step="10" inputmode="decimal">
  </div>
</section>

<!-- 月份 -->
<div class="month-nav">
  <button class="arrow" id="prevMonth">‹</button>
  <span class="cur" id="curMonth"></span>
  <button class="today-btn" id="goToday">回到今天</button>
  <button class="arrow" id="nextMonth">›</button>
</div>

<!-- 月历 -->
<section class="cal">
  <div class="wk">
    <span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span>
  </div>
  <div class="days" id="calDays"></div>
</section>

<!-- 记工按钮 -->
<section class="actions">
  <button class="b-full" id="btnFull">全天工<small>记 1 个工</small></button>
  <button class="b-half" id="btnHalf">半天工<small>记 0.5 个工</small></button>
  <button class="b-part" id="btnPart">兼职<small>记一笔收入</small></button>
</section>

<input type="file" id="photoInput" accept="image/*" capture="environment" hidden>
<input type="file" id="suppPhotoInput" accept="image/*" multiple hidden>
<input type="file" id="advVoucherInput" accept="image/*" multiple hidden>
<input type="file" id="restoreInput" accept="application/json,.json" hidden>

<!-- 明细 -->
<div class="list-head">
  <h2>本月明细</h2>
  <button id="exportCsv">导出表格</button>
</div>
<section class="list" id="list"></section>

<div class="foot">
  <button id="backupAll">备份全部数据</button>
  <button id="restoreAll">导入备份</button>
</div>
<div class="foot">
  <button id="reloadPage">刷新页面（重新加载数据）</button>
  <button id="clearMonth">清空本月记录</button>
</div>

      </div>
    </div>

    <!-- ===== 面板二：年度 ===== -->
    <div class="panel">
      <div class="panel-inner">
<!-- 年度汇总 -->
<section class="year">
  <div class="y-head">
    <span class="label" id="yearLabel">全年收入</span>
    <span class="money" id="yearMoney">0.00 元</span>
  </div>
  <div class="y-grid">
    <div class="cell"><b id="yearDays">0</b><span>全年总工天</span></div>
    <div class="cell"><b id="yearWork">0</b><span>全年出勤天数</span></div>
  </div>

  <!-- 预支工资 -->
  <div class="adv">
    <div class="adv-line">
      <span class="adv-label">已预支合计</span>
      <span class="adv-num" id="yearAdvance">0.00 元</span>
    </div>
    <div class="adv-line net">
      <span class="adv-label">扣除预支后实收</span>
      <span class="adv-num" id="yearNet">0.00 元</span>
    </div>
    <button class="adv-btn" id="btnAdvance">+ 记一笔预支工资</button>
    <div class="adv-list" id="advList"></div>
  </div>

  <div class="months" id="yearMonths"></div>
</section>
      </div>
    </div>

  </div>
</div>
<p class="tip">
  用法：点日历选日期（默认今天），再点全天 / 半天记工，会先问是否拍照：不拍就直接记工并记录位置和打卡时间；拍则调起相机，照片连同日期、时间、位置一起保存，明细里点缩略图可看大图。记工后可在明细里点「补充材料」，事后补记工作内容（文字）和更多照片；这些材料会随备份一起导出和导入。滑到「年度」页可以记预支工资，预支金额会从全年收入里扣除，显示实收金额。左右滑动页面，或点顶部标签，在「记工」和「年度」之间切换。<br>
  添加到主屏幕：Safari 打开后点底部分享按钮 →「添加到主屏幕」，之后像 App 一样全屏使用。记工文本和照片都保存在本机；换手机或清理浏览器前，请用「备份全部数据」导出 JSON 文件（含照片），到新手机上「导入备份」即可恢复。<br>
  定位 / 拍照权限：第一次打卡、拍照时弹出的请求请选「允许」；若之前拒过，去 iPhone「设置」→「隐私与安全性」→「定位服务」或「相机」，找到 Safari（或主屏幕上本网页的图标）打开即可。权限由手机系统控制，网页内无法直接设成「始终允许」。
</p>

<!-- 兼职金额弹窗 -->
<div class="modal-mask" id="partModal">
  <div class="modal">
    <h3>记兼职收入</h3>
    <div class="m-sub" id="partDate">今天</div>
    <div class="m-input">
      <span class="yuan">¥</span>
      <input type="number" id="partAmount" min="0" step="10" inputmode="decimal" placeholder="输入这笔兼职收入">
    </div>
    <div class="m-btns">
      <button class="m-cancel" id="partCancel">取消</button>
      <button class="m-ok" id="partOk">保存</button>
    </div>
  </div>
</div>

<!-- 预支工资弹窗 -->
<div class="modal-mask" id="advModal">
  <div class="modal">
    <h3>记预支工资</h3>
    <div class="m-sub">预支金额会在年度收入里扣除</div>
    <div class="m-input">
      <span class="yuan">¥</span>
      <input type="number" id="advAmount" min="0" step="100" inputmode="decimal" placeholder="输入预支金额">
    </div>
    <label class="supp-label">付款凭证（截图 / 发票，可多张，二维码会保留清晰）</label>
    <div class="supp-thumbs" id="advThumbs"></div>
    <div class="photo-nav">
      <button id="advVoucherBtn" style="flex:1;">上传凭证照片</button>
    </div>
    <div class="m-btns">
      <button class="m-cancel" id="advCancel">取消</button>
      <button class="m-ok" id="advOk">保存</button>
    </div>
  </div>
</div>

<!-- 位置查看弹窗 -->
<div class="modal-mask" id="locModal">
  <div class="modal">
    <h3>打卡位置</h3>
    <div class="loc-coord" id="locCoord">—</div>
    <div class="map-list" id="mapList"></div>
    <p class="map-note">网页保存的是手机 GPS 原始坐标（WGS84）。高德、百度、腾讯链接已声明坐标类型，由地图端转换显示；若所有地图都落在同一区块，说明定位精度本身较差，不是地图软件问题。</p>
    <div class="m-btns">
      <button class="m-cancel" id="locClose" style="flex:1;">关闭</button>
    </div>
  </div>
</div>

<!-- 照片查看弹窗 -->
<div class="modal-mask" id="photoModal">
  <div class="modal">
    <img class="photo-modal-img" id="photoImg" alt="打卡照片">
    <div class="photo-meta" id="photoMeta">—</div>
    <div class="photo-nav">
      <button id="photoPrev">上一张</button>
      <button class="p-del" id="photoDel">删除</button>
      <button id="photoNext">下一张</button>
    </div>
    <div class="m-btns">
      <button class="m-cancel" id="photoClose" style="flex:1;">关闭</button>
    </div>
  </div>
</div>

<!-- 是否拍照询问弹窗 -->
<div class="modal-mask" id="askModal">
  <div class="modal">
    <h3 id="askTitle">记全天工</h3>
    <div class="m-sub">是否现场拍一张上班照片？照片会和当天日期、时间、位置一起保存。</div>
    <div class="m-btns">
      <button class="m-cancel" id="askNo">不拍照</button>
      <button class="m-ok" id="askYes">现场拍照</button>
    </div>
    <div class="m-btns" style="margin-top:10px;">
      <button class="m-ok" id="askSupp" style="background:var(--green);width:100%;">保存并补充材料（照片 / 工作内容）</button>
    </div>
  </div>
</div>

<!-- 补充材料弹窗 -->
<div class="modal-mask" id="suppModal">
  <div class="modal" style="max-width:360px;">
    <h3>补充材料</h3>
    <div class="m-sub" id="suppDate">今天</div>
    <label class="supp-label" for="suppNote">工作内容（文字记录，可事后补充）</label>
    <textarea class="supp-textarea" id="suppNote" rows="4" placeholder="今天干了什么、工种、部位、用料、人数等…"></textarea>
    <label class="supp-label">照片（可多张，点缩略图查看 / 删除）</label>
    <div class="supp-thumbs" id="suppThumbs"></div>
    <div class="photo-nav">
      <button id="suppAddPhoto" style="flex:1;">添加补充照片</button>
    </div>
    <div class="m-btns">
      <button class="m-cancel" id="suppCancel">关闭</button>
      <button class="m-ok" id="suppSave">保存材料</button>
    </div>
  </div>
</div>

<!-- 通用确认弹窗（替代系统 confirm，避免主屏幕 App 拦截） -->
<div class="modal-mask" id="confirmModal">
  <div class="modal">
    <h3 id="confirmTitle">确认删除</h3>
    <div class="m-sub" id="confirmMsg"></div>
    <div class="m-btns">
      <button class="m-cancel" id="confirmCancel">取消</button>
      <button class="m-danger" id="confirmOk">确认删除</button>
    </div>
  </div>
</div>

<!-- 定位加载遮罩 -->
<div class="loc-loading" id="locLoading">
  <div class="loc-loading-box">
    <div class="loc-spinner"></div>
    <div>正在精确定位，请稍等…</div>
  </div>
</div>

<script>
(function(){
  var LS_KEY = "worklog_v1";
  var IDB_NAME = "worklog_photos", IDB_STORE = "photos";
  // records: {"YYYY-MM-DD": 1 | 0.5 | 0}
  var state = load();
  // 视图月份
  var view = new Date(); view.setDate(1);
  var selected = todayStr();
  // 当前面板：0 记工，1 年度
  var tab = 0;

  // ===== 照片走 IndexedDB（大容量），localStorage 只存记工文本 =====
  var idbOk = false;
  var idb = { db:null };
  var idbCache = {};   // id -> dataURL

  function openIDB(){
    return new Promise(function(resolve){
      if(!window.indexedDB){ resolve(false); return; }
      try{
        var req=window.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded=function(e){
          var db=e.target.result;
          if(!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE,{keyPath:"id"});
        };
        req.onsuccess=function(e){ idb.db=e.target.result; idbOk=true; resolve(true); };
        req.onerror=function(){ resolve(false); };
        req.onblocked=function(){ resolve(false); };
      }catch(err){ resolve(false); }
    });
  }
  function idbTx(mode, fn){
    return new Promise(function(resolve, reject){
      if(!idb.db){ resolve(); return; }
      var tx=idb.db.transaction(IDB_STORE, mode);
      var store=tx.objectStore(IDB_STORE);
      var r=fn(store);
      tx.oncomplete=function(){ resolve(r&&r.result!==undefined?r.result:undefined); };
      tx.onerror=function(){ reject(tx.error); };
      tx.onabort=function(){ reject(tx.error); };
    });
  }
  function idbPut(rec){ return idbTx("readwrite", function(s){ return s.put(rec); }); }
  function idbGet(id){
    return new Promise(function(res){
      if(idbCache[id]){ res(idbCache[id]); return; }
      if(!idb.db){ res(null); return; }
      var r=idb.db.transaction(IDB_STORE).objectStore(IDB_STORE).get(id);
      r.onsuccess=function(){ var v=r.result; if(v){ idbCache[id]=v.data; res(v.data); } else res(null); };
      r.onerror=function(){ res(null); };
    });
  }
  function idbDel(id){
    return idbTx("readwrite", function(s){ return s.delete(id); }).then(function(){ delete idbCache[id]; });
  }
  function idbDelByRec(recKey){
    return new Promise(function(res){
      if(!idb.db){ res(); return; }
      var all=idb.db.transaction(IDB_STORE).objectStore(IDB_STORE).getAll();
      all.onsuccess=function(){
        var dels=(all.result||[]).filter(function(x){return x.rec===recKey;}).map(function(x){return x.id;});
        if(!dels.length){ res(); return; }
        var tx=idb.db.transaction(IDB_STORE,"readwrite");
        dels.forEach(function(d){ tx.objectStore(IDB_STORE).delete(d); delete idbCache[d]; });
        tx.oncomplete=res; tx.onerror=res;
      };
      all.onerror=res;
    });
  }
  function idbClear(){
    return idbTx("readwrite", function(s){ return s.clear(); }).then(function(){ idbCache={}; });
  }
  function newPhotoId(){ return "p"+Date.now()+"_"+Math.floor(Math.random()*1e6); }

  // 把旧版本塞在 localStorage 里的照片迁移到 IndexedDB；IDB 不可用时保留原样降级
  function migrateOldPhotos(){
    var jobs=[];
    Object.keys(state.records).forEach(function(k){
      var n=state.records[k]; if(!n||!Array.isArray(n.photos)) return;
      n.photos=n.photos.map(function(p){
        if(p.data){
          if(idbOk){
            var id=newPhotoId();
            jobs.push(idbPut({id:id, rec:k, t:p.t||Date.now(), data:p.data}).then(function(){ idbCache[id]=p.data; }));
            return {id:id, t:p.t||Date.now()};
          }
          return p;
        }
        return p;
      });
      state.records[k]=n;
    });
    return Promise.all(jobs);
  }

  function load(){
    try{
      var raw = JSON.parse(localStorage.getItem(LS_KEY));
      if(raw && raw.records){
        if(!Array.isArray(raw.advances)) raw.advances=[];
        return raw;
      }
    }catch(e){}
    return { dailyWage: 260, records: {}, advances: [] };
  }
  function save(){
    try{ localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    catch(e){ alert("本机存储空间不足，记工文本已存不下，请先导出备份并删除部分记录。"); }
  }
  function todayStr(){
    var d = new Date(); return fmt(d);
  }
  function fmt(d){
    var y=d.getFullYear(), m=String(d.getMonth()+1).padStart(2,"0"), day=String(d.getDate()).padStart(2,"0");
    return y+"-"+m+"-"+day;
  }
  function parse(str){ var p=str.split("-"); return new Date(+p[0],+p[1]-1,+p[2]); }
  function money(n){ return (Math.round(n*100)/100).toFixed(2); }
  function fmtTime(ts){
    var d=new Date(ts); var pad=function(x){return String(x).padStart(2,"0");};
    return pad(d.getHours())+":"+pad(d.getMinutes());
  }
  function fmtDateTime(ts){
    if(!ts) return "";
    var d=new Date(ts); var p=function(x){return String(x).padStart(2,"0");};
    return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+" "+p(d.getHours())+":"+p(d.getMinutes());
  }
  // 统一归一化为 {days, part, loc, photos, checkIn, locErr}；兼容旧数据
  function norm(v){
    if(v==null) return {days:0, part:0, loc:null, photos:[], checkIn:null, locErr:null, note:""};
    if(typeof v==="object") return {days:v.days||0, part:v.part||0, loc:v.loc||null, photos:Array.isArray(v.photos)?v.photos:[], checkIn:v.checkIn||null, locErr:v.locErr||null, note:v.note||""};
    return {days:v, part:0, loc:null, photos:[], checkIn:null, locErr:null, note:""};
  }
  function recDays(v){ return norm(v).days; }
  function recPart(v){ return norm(v).part; }
  function recLoc(v){ return norm(v).loc; }
  function recPhotos(v){ return norm(v).photos; }
  function hasPart(v){ return norm(v).part>0; }
  function recMoney(v,wage){ var n=norm(v); return n.days*wage + n.part; }
  function escapeHtml(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

  // 通用确认弹窗：替代系统 confirm，兼容主屏幕 App（系统弹窗可能被拦截）
  var confirmModal=document.getElementById("confirmModal");
  var confirmAction=null;
  function askConfirm(msg, onOk, title, okText){
    document.getElementById("confirmTitle").textContent=title||"确认删除";
    document.getElementById("confirmMsg").textContent=msg;
    document.getElementById("confirmOk").textContent=okText||"确认删除";
    confirmAction=onOk;
    confirmModal.classList.add("show");
  }
  function closeConfirm(){ confirmModal.classList.remove("show"); confirmAction=null; }
  document.getElementById("confirmCancel").addEventListener("click",closeConfirm);
  document.getElementById("confirmOk").addEventListener("click",function(){
    var fn=confirmAction; closeConfirm(); if(fn) fn();
  });
  confirmModal.addEventListener("click",function(e){ if(e.target===confirmModal) closeConfirm(); });

  var locLoading=document.getElementById("locLoading");

  // 单次定位 Promise
  function getPos(){
    return new Promise(function(res){
      navigator.geolocation.getCurrentPosition(
        function(pos){ res({ok:true, coords:pos.coords}); },
        function(err){ res({ok:false, err:err}); },
        {enableHighAccuracy:true, timeout:8000, maximumAge:0}
      );
    });
  }
  function median(arr){
    var a=arr.slice().sort(function(x,y){return x-y;});
    var m=Math.floor(a.length/2);
    return a.length%2?a[m]:(a[m-1]+a[m])/2;
  }
  // 请求定位：3 次采样，坐标取中位数平滑，精度取最优样本
  function requestLoc(){
    return new Promise(function(resolve){
      if(!navigator.geolocation){
        resolve({loc:null, locErr:"设备不支持定位"});
        return;
      }
      locLoading.classList.add("show");
      (async function(){
        var samples=[], firstErr=null;
        for(var i=0;i<3;i++){
          var r=await getPos();
          if(r.ok){
            var c=r.coords;
            samples.push({lat:c.latitude, lng:c.longitude, acc:(typeof c.accuracy==="number")?c.accuracy:null});
          }else{
            firstErr=r.err;
          }
          if(i<2) await new Promise(function(s){setTimeout(s,700);});
        }
        locLoading.classList.remove("show");
        if(samples.length===0){
          var err=firstErr;
          var reason=(err&&err.code===1)?"未授权定位":(err&&err.code===3)?"定位超时":"定位不可用";
          resolve({loc:null, locErr:reason});
          if(err&&err.code===1){
            alert("定位权限被关闭了。\n\n请去 iPhone「设置」→「隐私与安全性」→「定位服务」，找到 Safari（或本网页加到主屏幕后的图标）并允许定位；回到记工本后，点明细里的「点此重试」即可补上位置。");
          }
          return;
        }
        var lat=median(samples.map(function(s){return s.lat;}));
        var lng=median(samples.map(function(s){return s.lng;}));
        var best=samples.slice().sort(function(a,b){return (a.acc==null?1e9:a.acc)-(b.acc==null?1e9:b.acc);})[0];
        resolve({loc:{
          lat:Math.round(lat*1e6)/1e6,
          lng:Math.round(lng*1e6)/1e6,
          acc:best.acc,
          t:Date.now()
        }, locErr:null});
      })();
    });
  }
  // 明细里手动重试定位：请求后写回该日期记录
  function attachLoc(dateKey){
    requestLoc().then(function(res){
      var rec=state.records[dateKey];
      if(rec==null) return;
      var n=norm(rec);
      if(res.loc){ n.loc=res.loc; n.locErr=null; }
      else{ n.locErr=res.locErr; }
      state.records[dateKey]=n;
      save(); render();
    });
  }
  function markLocErr(dateKey, reason){
    var rec=state.records[dateKey];
    if(rec==null) return;
    var n=norm(rec); n.locErr=reason;
    state.records[dateKey]=n; save(); render();
  }

  // 拍照压缩：等比缩放到宽 960 内，转 JPEG dataURL（降低体积，避免撑爆手机存储）
  function compressImage(file, cb){
    var reader=new FileReader();
    reader.onload=function(e){
      var img=new Image();
      img.onload=function(){
        var maxW=960, w=img.width, h=img.height;
        if(w>maxW){ h=Math.round(h*maxW/w); w=maxW; }
        var c=document.createElement("canvas"); c.width=w; c.height=h;
        c.getContext("2d").drawImage(img,0,0,w,h);
        cb(c.toDataURL("image/jpeg",0.6));
      };
      img.src=e.target.result;
    };
    reader.readAsDataURL(file);
  }

  document.getElementById("dailyWage").value = state.dailyWage;
  document.getElementById("dailyWage").addEventListener("input", function(){
    var v = parseFloat(this.value);
    state.dailyWage = isNaN(v)?0:v;
    save(); render();
  });

  function monthKey(){ return view.getFullYear()+"-"+String(view.getMonth()+1).padStart(2,"0"); }

  function monthRecords(){
    var out = {};
    Object.keys(state.records).forEach(function(k){
      if(k.indexOf(monthKey())===0) out[k]=state.records[k];
    });
    return out;
  }

  function render(){
    renderMonthLabel();
    renderCal();
    renderStat();
    renderYear();
    renderList();
  }

  // ===== 面板切换（点击 + 左右滑动） =====
  var track=document.getElementById("track");
  var tabMonth=document.getElementById("tabMonth");
  var tabYear=document.getElementById("tabYear");
  function switchTab(n){
    tab=n;
    track.style.transform="translateX(-"+(n*50)+"%)";
    tabMonth.classList.toggle("on", n===0);
    tabYear.classList.toggle("on", n===1);
  }
  tabMonth.addEventListener("click",function(){switchTab(0);});
  tabYear.addEventListener("click",function(){switchTab(1);});

  var vp=document.getElementById("viewport");
  var sx=0, sy=0;
  vp.addEventListener("touchstart",function(e){
    sx=e.touches[0].clientX; sy=e.touches[0].clientY;
  },{passive:true});
  vp.addEventListener("touchend",function(e){
    var dx=e.changedTouches[0].clientX-sx;
    var dy=e.changedTouches[0].clientY-sy;
    if(Math.abs(dx)<50 || Math.abs(dy)>Math.abs(dx)) return;
    if(dx<0) switchTab(1); else switchTab(0);
  },{passive:true});

  function renderMonthLabel(){
    document.getElementById("curMonth").textContent =
      view.getFullYear()+"年"+(view.getMonth()+1)+"月";
  }

  function renderCal(){
    var box = document.getElementById("calDays");
    box.innerHTML = "";
    var y=view.getFullYear(), m=view.getMonth();
    var first = new Date(y,m,1).getDay();
    var daysIn = new Date(y,m+1,0).getDate();
    var prevDays = new Date(y,m,0).getDate();
    var rec = state.records;
    var t = todayStr();

    for(var i=0;i<42;i++){
      var cell=document.createElement("div");
      var dayNum, out=false;
      if(i<first){ dayNum=prevDays-first+1+i; out=true; }
      else if(i<first+daysIn){ dayNum=i-first+1; }
      else{ dayNum=i-first-daysIn+1; out=true; }
      var ds = new Date(y,m,out?dayNum:dayNum);
      // 上/下月日期字符串
      var key;
      if(out && i<first){ var pd=new Date(y,m-1,dayNum); key=fmt(pd); }
      else if(out){ var nd=new Date(y,m+1,dayNum); key=fmt(nd); }
      else { key=fmt(ds); }

      cell.className="d";
      if(out) cell.classList.add("out");
      if(key===selected) cell.classList.add("sel");
      if(key===t) cell.classList.add("today");

      var val = rec[key];
      var tag="";
      if(val!==undefined){
        var n=norm(val);
        if(n.days===1){ cell.classList.add("full"); tag="全天"; }
        else if(n.days===0.5){ cell.classList.add("half"); tag="半天"; }
        else if(n.part>0){ cell.classList.add("part"); tag="兼职"; }
        else { cell.classList.add("rest"); tag="休息"; }
        if(n.days>0 && n.part>0) tag+="+兼";
      }
      cell.innerHTML = "<span>"+dayNum+"</span><span class='tag'>"+tag+"</span>";
      (function(k){
        cell.addEventListener("click",function(){ selected=k; render(); });
      })(key);
      box.appendChild(cell);
    }
  }

  function renderStat(){
    var rec=monthRecords();
    var wage=state.dailyWage||0;
    var totalDays=0, work=0, part=0, totalMoney=0;
    Object.keys(rec).forEach(function(k){
      var v=rec[k];
      totalDays+=recDays(v);
      totalMoney+=recMoney(v,wage);
      if(hasPart(v)) part++;
      if(recDays(v)>0 || hasPart(v)) work++;
    });
    document.getElementById("totalMoney").textContent=money(totalMoney);
    document.getElementById("totalDays").textContent=Math.round(totalDays*100)/100;
    document.getElementById("workDays").textContent=work;
    document.getElementById("restDays").textContent=part;
  }

  function yearAgg(){
    var wage=state.dailyWage||0;
    var year=view.getFullYear();
    var months=[];
    for(var i=0;i<12;i++) months.push({days:0, work:0, money:0});
    var yearDays=0, yearWork=0, yearMoney=0;
    Object.keys(state.records).forEach(function(k){
      if(k.indexOf(year+"-")!==0) return;
      var v=state.records[k];
      var m=parseInt(k.split("-")[1],10)-1;
      months[m].days+=recDays(v);
      months[m].money+=recMoney(v,wage);
      if(recDays(v)>0 || hasPart(v)) months[m].work++;
      yearDays+=recDays(v); yearMoney+=recMoney(v,wage);
      if(recDays(v)>0 || hasPart(v)) yearWork++;
    });
    return {months:months, yearDays:yearDays, yearWork:yearWork, yearMoney:yearMoney};
  }

  function renderYear(){
    var agg=yearAgg();
    var year=view.getFullYear();
    document.getElementById("yearLabel").textContent=year+"年全年收入";
    document.getElementById("yearMoney").textContent=money(agg.yearMoney)+" 元";
    document.getElementById("yearDays").textContent=Math.round(agg.yearDays*100)/100;
    document.getElementById("yearWork").textContent=agg.yearWork;

    // 预支汇总
    var advYear=(state.advances||[]).filter(function(a){
      return (a.date||"").indexOf(year+"-")===0;
    }).sort(function(a,b){ return (a.date||"").localeCompare(b.date||""); });
    var advTotal=0;
    advYear.forEach(function(a){ advTotal+=a.amount||0; });
    document.getElementById("yearAdvance").textContent=money(advTotal)+" 元";
    document.getElementById("yearNet").textContent=money(agg.yearMoney-advTotal)+" 元";

    var advBox=document.getElementById("advList");
    advBox.innerHTML="";
    if(advYear.length===0){
      advBox.innerHTML='<div class="adv-empty">本年度还没有预支记录</div>';
    }else{
      advYear.forEach(function(a){
        var d=parse(a.date);
        var row=document.createElement("div"); row.className="adv-row";
        var locBtn=a.loc?'<button class="x loc-link" data-id="'+a.id+'">位置</button>':'';
        var vthumbs='';
        if(Array.isArray(a.vouchers)&&a.vouchers.length>0){
          vthumbs='<span class="adv-thumbs">'+a.vouchers.map(function(v,i){
            return '<img class="adv-ph" data-id="'+a.id+'" data-i="'+i+'" alt="付款凭证">';
          }).join("")+'</span>';
        }
        row.innerHTML='<span class="d">'+(d.getMonth()+1)+"月"+d.getDate()+'日</span>'+
                     '<span class="a">'+money(a.amount||0)+' 元</span>'+
                     vthumbs+
                     locBtn+
                     '<button class="x" data-id="'+a.id+'">删除</button>';
        advBox.appendChild(row);
      });
      advBox.querySelectorAll(".adv-ph").forEach(function(img){
        var id=img.getAttribute("data-id");
        var ii=parseInt(img.getAttribute("data-i"),10);
        var adv=state.advances.find(function(a){return a.id===id;});
        var v=adv&&adv.vouchers?adv.vouchers[ii]:null;
        if(v&&v.data){ img.src=v.data; }
        else if(v&&v.id){ idbGet(v.id).then(function(data){ if(data) img.src=data; }); }
        img.addEventListener("click",function(){ openAdvPhoto(id, ii); });
      });
      advBox.querySelectorAll(".loc-link").forEach(function(btn){
        btn.addEventListener("click",function(){
          var id=btn.getAttribute("data-id");
          var adv=state.advances.find(function(a){return a.id===id;});
          if(adv&&adv.loc) openLoc(adv.loc);
        });
      });
      advBox.querySelectorAll(".x:not(.loc-link)").forEach(function(btn){
        btn.addEventListener("click",function(){
          var id=btn.getAttribute("data-id");
          askConfirm("删除这笔预支记录？", function(){
            var adv=state.advances.find(function(a){return a.id===id;});
            if(adv&&Array.isArray(adv.vouchers)) adv.vouchers.forEach(function(v){ if(v&&v.id) idbDel(v.id); });
            state.advances=state.advances.filter(function(a){return a.id!==id;});
            save(); render();
          });
        });
      });
    }

    var max=0;
    agg.months.forEach(function(m){ if(m.money>max) max=m.money; });
    var box=document.getElementById("yearMonths");
    box.innerHTML="";
    agg.months.forEach(function(m, idx){
      var row=document.createElement("div");
      var isZero = m.money<=0;
      row.className="m-row"+(isZero?" zero":"");
      var pct = max>0 ? Math.round(m.money/max*100) : 0;
      row.innerHTML=
        '<span class="m-name">'+(idx+1)+'月</span>'+
        '<span class="m-bar"><i style="width:'+pct+'%"></i></span>'+
        '<span class="m-money">'+money(m.money)+' 元<small>'+Math.round(m.days*100)/100+' 工天 · '+m.work+' 天</small></span>';
      (function(mi){
        row.addEventListener("click",function(){
          view.setMonth(mi); switchTab(0); render();
        });
      })(idx);
      box.appendChild(row);
    });
  }

  function renderList(){
    var box=document.getElementById("list");
    var rec=monthRecords();
    var keys=Object.keys(rec).sort().reverse();
    var wage=state.dailyWage||0;
    box.innerHTML="";
    if(keys.length===0){
      box.innerHTML='<div class="empty">本月还没有记录，点上方按钮记工</div>';
      return;
    }
    keys.forEach(function(k){
      var v=rec[k];
      var n=norm(v);
      var row=document.createElement("div"); row.className="row";
      var photos=n.photos||[];
      var badge, label;
      if(n.days===1){badge="full";label="全天";}
      else if(n.days===0.5){badge="half";label="半天";}
      else if(n.part>0){badge="part";label="兼职";}
      else if(photos.length>0){badge="photo";label="拍照";}
      else{badge="rest";label="休息";}
      var parts=[];
      if(n.days>0) parts.push("工天 "+n.days+" × 日薪 "+wage+" 元");
      if(n.part>0) parts.push("兼职 "+money(n.part)+" 元");
      if(n.checkIn) parts.push("打卡 "+fmtTime(n.checkIn));
      var subText=parts.length?parts.join(" + "):"无收入";
      var amount=n.days*wage+n.part;
      var partBadge = (n.days>0 && n.part>0) ? '<span class="badge part">兼</span>' : '';
      var locBtn="";
      if(n.loc){ locBtn='<button class="loc-btn" data-k="'+k+'">查看位置</button>'; }
      else if(n.locErr){ locBtn='<button class="loc-btn loc-retry" data-k="'+k+'">'+escapeHtml(n.locErr)+' · 点此重试</button>'; }
      var suppBtn='<button class="supp-btn" data-k="'+k+'">补充材料</button>';
      var thumbHtml="";
      if(photos.length>0){
        thumbHtml='<div class="thumb">'+photos.map(function(p,i){
          var pid=p.id||("old_"+k+"_"+i);
          return '<img class="ph" data-k="'+k+'" data-i="'+i+'" data-pid="'+pid+'" alt="打卡照片">';
        }).join("")+'</div>';
      }
      var noteHtml="";
      if(n.note){
        var noteShort=n.note.length>60?n.note.slice(0,60)+"…":n.note;
        noteHtml='<div class="note-line"><span class="note-label">工作内容</span>'+escapeHtml(noteShort)+'</div>';
      }
      var d=parse(k);
      var dateText=(d.getMonth()+1)+"月"+d.getDate()+"日";
      row.innerHTML=
        '<div class="info">'+
          '<div class="date">'+dateText+'<span class="badge '+badge+'">'+label+'</span>'+partBadge+'</div>'+
          '<div class="sub">'+subText+'</div>'+
          '<div class="btn-row">'+locBtn+suppBtn+'</div>'+
          thumbHtml+
          noteHtml+
        '</div>'+
        '<div class="money">'+money(amount)+' 元</div>'+
        '<button class="del" data-k="'+k+'">删除</button>';
      box.appendChild(row);
    });
    box.querySelectorAll(".thumb img").forEach(function(img){
      var kk=img.getAttribute("data-k");
      var ii=parseInt(img.getAttribute("data-i"),10);
      var rec=state.records[kk];
      var ph=rec?norm(rec).photos||[]:[];
      var item=ph[ii];
      if(item && item.data){ img.src=item.data; }
      else if(item && item.id){ idbGet(item.id).then(function(data){ if(data) img.src=data; }); }
      img.addEventListener("click",function(){
        openPhoto(kk, ii);
      });
    });
    box.querySelectorAll(".loc-btn").forEach(function(btn){
      btn.addEventListener("click",function(){
        var k=btn.getAttribute("data-k");
        if(btn.classList.contains("loc-retry")){ attachLoc(k); return; }
        openLoc(recLoc(state.records[k]));
      });
    });
    box.querySelectorAll(".supp-btn").forEach(function(btn){
      btn.addEventListener("click",function(){
        openSupp(btn.getAttribute("data-k"));
      });
    });
    box.querySelectorAll(".del").forEach(function(btn){
      btn.addEventListener("click",function(){
        var k=btn.getAttribute("data-k");
        askConfirm("删除 "+k+" 的记录？", function(){
          var n=state.records[k];
          if(n&&n.photos) n.photos.forEach(function(p){ if(p.id) idbDel(p.id); });
          delete state.records[k]; save(); render();
        });
      });
    });
  }

  var photoInput=document.getElementById("photoInput");
  var askModal=document.getElementById("askModal");
  var pendingDays=null;
  var pendingLoc=null;      // 本次打卡已拿到的定位
  var pendingLocErr=null;
  var locating=false;

  function saveMark(days){
    var n=norm(state.records[selected]);
    state.records[selected]={
      days:days, part:n.part,
      loc:pendingLoc||n.loc,
      photos:n.photos,
      checkIn:n.checkIn||Date.now(),
      locErr:pendingLocErr!=null?pendingLocErr:n.locErr,
      note:n.note||""
    };
    save(); render();
  }

  async function checkIn(days){
    if(locating) return; locating=true;
    var res=await requestLoc();
    locating=false;
    pendingLoc=res.loc; pendingLocErr=res.locErr;
    pendingDays=days;
    document.getElementById("askTitle").textContent = days===1?"记全天工":"记半天工";
    askModal.classList.add("show");
  }
  function closeAsk(){ askModal.classList.remove("show"); pendingDays=null; pendingLoc=null; pendingLocErr=null; }

  document.getElementById("btnFull").addEventListener("click",function(){checkIn(1);});
  document.getElementById("btnHalf").addEventListener("click",function(){checkIn(0.5);});
  document.getElementById("askNo").addEventListener("click",function(){
    if(pendingDays!=null) saveMark(pendingDays);
    closeAsk();
  });
  document.getElementById("askYes").addEventListener("click",function(){
    if(pendingDays!=null) saveMark(pendingDays);
    closeAsk();
    photoInput.click();
  });
  document.getElementById("askSupp").addEventListener("click",function(){
    if(pendingDays!=null) saveMark(pendingDays);
    closeAsk();
    openSupp(selected);
  });
  askModal.addEventListener("click",function(e){ if(e.target===askModal) closeAsk(); });

  // ===== 兼职弹窗 =====
  var partModal=document.getElementById("partModal");
  var partAmount=document.getElementById("partAmount");
  var partDate=document.getElementById("partDate");
  var partLoc=null, partLocErr=null;
  async function openPart(){
    if(locating) return; locating=true;
    var res=await requestLoc();
    locating=false;
    partLoc=res.loc; partLocErr=res.locErr;
    var existing=state.records[selected];
    var n=norm(existing);
    var d=parse(selected);
    var base=(n.days===1?"全天工":n.days===0.5?"半天工":"");
    partDate.textContent=(d.getMonth()+1)+"月"+d.getDate()+"日"+(base?"，当天已有"+base+"，兼职收入叠加计算":"的兼职");
    partAmount.value=n.part||"";
    partModal.classList.add("show");
    setTimeout(function(){partAmount.focus();},100);
  }
  function closePart(){ partModal.classList.remove("show"); }
  document.getElementById("btnPart").addEventListener("click",openPart);
  document.getElementById("partCancel").addEventListener("click",closePart);
  partModal.addEventListener("click",function(e){ if(e.target===partModal) closePart(); });
  document.getElementById("partOk").addEventListener("click",function(){
    var n=norm(state.records[selected]);
    var amt=parseFloat(partAmount.value);
    if(isNaN(amt)||amt<0) amt=0;
    amt=Math.round(amt*100)/100;
    if(n.days<=0 && amt<=0){ delete state.records[selected]; }
    else{ state.records[selected]={
      days:n.days, part:amt,
      loc:partLoc||n.loc,
      photos:n.photos,
      checkIn:n.checkIn||Date.now(),
      locErr:partLocErr!=null?partLocErr:n.locErr,
      note:n.note||""
    }; }
    save(); closePart(); render();
  });

  // ===== 预支工资 =====
  var advModal=document.getElementById("advModal");
  var advAmount=document.getElementById("advAmount");
  var pendingAdvVouchers=[]; // 弹窗内待保存的凭证 {data,t}
  var advVoucherInput=document.getElementById("advVoucherInput");
  // 凭证用高清压缩（宽 1600、高画质），保证截图里的二维码和文字放大后仍清晰
  function compressHQ(file, cb){
    var reader=new FileReader();
    reader.onload=function(e){
      var img=new Image();
      img.onload=function(){
        var maxW=1600, w=img.width, h=img.height;
        if(w>maxW){ h=Math.round(h*maxW/w); w=maxW; }
        var c=document.createElement("canvas"); c.width=w; c.height=h;
        c.getContext("2d").drawImage(img,0,0,w,h);
        cb(c.toDataURL("image/jpeg",0.85));
      };
      img.src=e.target.result;
    };
    reader.readAsDataURL(file);
  }
  function renderAdvThumbs(){
    var box=document.getElementById("advThumbs");
    box.innerHTML="";
    pendingAdvVouchers.forEach(function(v){
      var img=document.createElement("img");
      img.src=v.data; img.alt="付款凭证";
      box.appendChild(img);
    });
  }
  function openAdv(){
    advAmount.value="";
    pendingAdvVouchers=[];
    renderAdvThumbs();
    advModal.classList.add("show");
    setTimeout(function(){advAmount.focus();},100);
  }
  function closeAdv(){ advModal.classList.remove("show"); }
  document.getElementById("advVoucherBtn").addEventListener("click",function(){ advVoucherInput.click(); });
  advVoucherInput.addEventListener("change",function(){
    var files=Array.prototype.slice.call(advVoucherInput.files||[]); advVoucherInput.value="";
    files.forEach(function(file){
      compressHQ(file, function(dataURL){
        pendingAdvVouchers.push({data:dataURL, t:Date.now()});
        renderAdvThumbs();
      });
    });
  });

  // ===== 位置查看 =====
  var locModal=document.getElementById("locModal");
  function mapLinks(loc){
    var lat=loc.lat, lng=loc.lng, name=encodeURIComponent("打卡位置");
    return [
      {
        cls:"apple", name:"苹果地图", sub:"手机系统地图",
        url:"https://maps.apple.com/?ll="+lat+","+lng+"&q="+name+"&z=17"
      },
      {
        cls:"amap", name:"高德地图", sub:"有 App 会尝试唤起",
        url:"https://uri.amap.com/marker?position="+lng+","+lat+"&name="+name+"&src=jigongben&coordinate=wgs84&callnative=1"
      },
      {
        cls:"baidu", name:"百度地图", sub:"按 WGS84 坐标打开",
        url:"https://api.map.baidu.com/marker?location="+lat+","+lng+"&title="+name+"&content="+encodeURIComponent("记工本打卡位置")+"&output=html&coord_type=wgs84&src=jigongben.webapp"
      },
      {
        cls:"qq", name:"腾讯地图", sub:"按 GPS 坐标类型打开",
        url:"https://apis.map.qq.com/uri/v1/marker?marker="+encodeURIComponent("coord:"+lat+","+lng+";title:打卡位置;addr:记工本打卡位置")+"&coord_type=1&referer=jigongben"
      }
    ];
  }
  function openLoc(loc){
    if(!loc) return;
    var accTxt=(loc.acc!=null)?("精度约 ±"+Math.round(loc.acc)+" 米"):"精度未知";
    document.getElementById("locCoord").textContent="纬度 "+loc.lat+"，经度 "+loc.lng+"\n"+accTxt;
    var box=document.getElementById("mapList");
    box.innerHTML="";
    mapLinks(loc).forEach(function(item){
      var a=document.createElement("a");
      a.className="map-item "+item.cls;
      a.href=item.url;
      a.target="_blank";
      a.rel="noopener";
      a.innerHTML="<span>"+item.name+"<small>"+item.sub+"</small></span><span class='arrow'>›</span>";
      box.appendChild(a);
    });
    locModal.classList.add("show");
  }
  function closeLoc(){ locModal.classList.remove("show"); }
  document.getElementById("locClose").addEventListener("click",closeLoc);
  locModal.addEventListener("click",function(e){ if(e.target===locModal) closeLoc(); });

  // ===== 照片追加到指定记录（打卡照片 / 补充材料照片共用同一套 IndexedDB 存储） =====
  function compressImagePromise(file){
    return new Promise(function(res){ compressImage(file, res); });
  }
  async function addPhotoFiles(recKey, fileList){
    var files=Array.prototype.slice.call(fileList||[]);
    if(!files.length) return;
    for(var i=0;i<files.length;i++){
      var dataURL=await compressImagePromise(files[i]);
      var n=norm(state.records[recKey]);
      var t=Date.now();
      if(idbOk){
        var id=newPhotoId();
        await idbPut({id:id, rec:recKey, t:t, data:dataURL});
        idbCache[id]=dataURL;
        n.photos.push({id:id, t:t});
      }else{
        n.photos.push({data:dataURL, t:t});
      }
      state.records[recKey]=n;
      save();
    }
    render();
    if(typeof suppModal!=="undefined" && suppModal.classList.contains("show")) renderSuppThumbs();
  }
  photoInput.addEventListener("change",function(){
    var files=Array.prototype.slice.call(photoInput.files||[]); photoInput.value="";
    addPhotoFiles(selected, files);
  });
  var suppPhotoInput=document.getElementById("suppPhotoInput");
  suppPhotoInput.addEventListener("change",function(){
    var files=Array.prototype.slice.call(suppPhotoInput.files||[]); suppPhotoInput.value="";
    addPhotoFiles(suppKey!=null?suppKey:selected, files);
  });

  // ===== 补充材料弹窗：工作内容文字 + 补充照片 =====
  var suppModal=document.getElementById("suppModal");
  var suppKey=null;
  var suppNote=document.getElementById("suppNote");
  function openSupp(k){
    suppKey=k; selected=k;
    var n=norm(state.records[k]);
    var d=parse(k);
    document.getElementById("suppDate").textContent=(d.getMonth()+1)+"月"+d.getDate()+"日 的补充材料";
    suppNote.value=n.note||"";
    renderSuppThumbs();
    suppModal.classList.add("show");
  }
  function closeSupp(){
    if(suppKey!=null){
      var n=norm(state.records[suppKey]);
      n.note=suppNote.value.trim();
      state.records[suppKey]=n;
      save(); render();
    }
    suppModal.classList.remove("show");
    suppKey=null;
  }
  function renderSuppThumbs(){
    var box=document.getElementById("suppThumbs");
    box.innerHTML="";
    if(suppKey==null) return;
    var n=norm(state.records[suppKey]);
    var ph=n.photos||[];
    ph.forEach(function(p,i){
      var img=document.createElement("img");
      img.alt="材料照片";
      if(p.data){ img.src=p.data; }
      else if(p.id){ idbGet(p.id).then(function(data){ if(data) img.src=data; }); }
      img.addEventListener("click",function(){ openPhoto(suppKey, i); });
      box.appendChild(img);
    });
  }
  document.getElementById("suppAddPhoto").addEventListener("click",function(){ suppPhotoInput.click(); });
  document.getElementById("suppSave").addEventListener("click",closeSupp);
  document.getElementById("suppCancel").addEventListener("click",closeSupp);
  suppModal.addEventListener("click",function(e){ if(e.target===suppModal) closeSupp(); });

  // ===== 照片查看弹窗 =====
  var photoModal=document.getElementById("photoModal");
  var photoKey=null, photoAdvId=null, photoIdx=0;
  var zoomEl=document.getElementById("photoImg");
  var zoom={scale:1, tx:0, ty:0};
  function applyZoom(){ zoomEl.style.transform="translate("+zoom.tx+"px,"+zoom.ty+"px) scale("+zoom.scale+")"; }
  function resetZoom(){ zoom.scale=1; zoom.tx=0; zoom.ty=0; applyZoom(); }
  function boundZoom(){ zoom.scale=Math.max(1, Math.min(5, zoom.scale)); }
  function openPhoto(k,i){
    photoKey=k; photoAdvId=null; photoIdx=i||0;
    renderPhoto();
    photoModal.classList.add("show");
  }
  function openAdvPhoto(advId,i){
    photoAdvId=advId; photoKey=null; photoIdx=i||0;
    renderPhoto();
    photoModal.classList.add("show");
  }
  function closePhoto(){ photoModal.classList.remove("show"); resetZoom(); }
  function renderPhoto(){
    var adv = photoAdvId? state.advances.find(function(a){return a.id===photoAdvId;}) : null;
    var ph = adv? (adv.vouchers||[]) : (norm(state.records[photoKey]).photos||[]);
    if(ph.length===0){ closePhoto(); return; }
    if(photoIdx<0) photoIdx=ph.length-1;
    if(photoIdx>=ph.length) photoIdx=0;
    var p=ph[photoIdx];
    var img=zoomEl;
    if(p.data){ img.src=p.data; }
    else if(p.id){ idbGet(p.id).then(function(data){ if(data) img.src=data; }); }
    var meta;
    if(adv){
      meta="预支付款凭证\n金额："+money(adv.amount||0)+" 元\n日期："+(adv.date||"")+"\n第 "+(photoIdx+1)+" / "+ph.length+" 张";
    }else{
      var n=norm(state.records[photoKey]);
      var d=new Date(p.t||Date.now());
      var pad=function(x){return String(x).padStart(2,"0");};
      var dateStr=d.getFullYear()+"年"+(d.getMonth()+1)+"月"+d.getDate()+"日 "+pad(d.getHours())+":"+pad(d.getMinutes());
      var locTxt=n.loc?("纬度 "+n.loc.lat+"，经度 "+n.loc.lng):"未记录位置";
      var checkTxt=n.checkIn?("打卡时间："+fmtTime(n.checkIn)+"\n"):"";
      meta="拍摄时间："+dateStr+"\n"+checkTxt+"位置："+locTxt+"\n第 "+(photoIdx+1)+" / "+ph.length+" 张";
    }
    document.getElementById("photoMeta").textContent=meta;
    document.getElementById("photoDel").style.display = adv? "none":"";
    resetZoom();
  }
  // ===== 照片缩放：双指捏合 / 双击放大 / 拖动平移 / 滚轮 =====
  var zTouch={mode:null, startDist:0, startScale:1, startX:0, startY:0, lastTap:0};
  zoomEl.addEventListener("touchstart",function(e){
    if(e.touches.length===2){
      zTouch.mode="pinch";
      zTouch.startDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
      zTouch.startScale=zoom.scale;
    }else{
      zTouch.mode="pan";
      zTouch.startX=e.touches[0].clientX-zoom.tx;
      zTouch.startY=e.touches[0].clientY-zoom.ty;
    }
  },{passive:true});
  zoomEl.addEventListener("touchmove",function(e){
    e.preventDefault();
    if(zTouch.mode==="pinch" && e.touches.length===2){
      var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
      zoom.scale=zTouch.startScale*(d/zTouch.startDist); boundZoom();
    }else if(zTouch.mode==="pan"){
      zoom.tx=e.touches[0].clientX-zTouch.startX;
      zoom.ty=e.touches[0].clientY-zTouch.startY;
    }
    applyZoom();
  },{passive:false});
  zoomEl.addEventListener("touchend",function(){
    if(zTouch.mode==="pan"){
      var now=Date.now();
      if(now-zTouch.lastTap<300){ zoom.scale=zoom.scale===1?2.5:1; zoom.tx=0; zoom.ty=0; applyZoom(); }
      zTouch.lastTap=now;
    }
    zTouch.mode=null;
  });
  zoomEl.addEventListener("wheel",function(e){
    e.preventDefault();
    zoom.scale+=e.deltaY<0?0.2:-0.2; boundZoom(); applyZoom();
  },{passive:false});
  zoomEl.addEventListener("dblclick",function(){ zoom.scale=zoom.scale===1?2.5:1; zoom.tx=0; zoom.ty=0; applyZoom(); });
  document.getElementById("photoPrev").addEventListener("click",function(){ photoIdx--; renderPhoto(); });
  document.getElementById("photoNext").addEventListener("click",function(){ photoIdx++; renderPhoto(); });
  document.getElementById("photoDel").addEventListener("click",function(){
    var n=norm(state.records[photoKey]);
    if(!n.photos||n.photos.length===0) return;
    askConfirm("删除这张照片？", function(){
      var n=norm(state.records[photoKey]);
      if(!n.photos||n.photos.length===0) return;
      var p=n.photos[photoIdx];
      n.photos.splice(photoIdx,1);
      if(p&&p.id) idbDel(p.id);
      if(n.days<=0 && n.part<=0 && n.photos.length===0 && !n.note){ delete state.records[photoKey]; }
      else{ state.records[photoKey]=n; }
      save(); closePhoto(); render();
    });
  });
  document.getElementById("photoClose").addEventListener("click",closePhoto);
  photoModal.addEventListener("click",function(e){ if(e.target===photoModal) closePhoto(); });
  document.getElementById("btnAdvance").addEventListener("click",openAdv);
  document.getElementById("advCancel").addEventListener("click",closeAdv);
  advModal.addEventListener("click",function(e){ if(e.target===advModal) closeAdv(); });
  document.getElementById("advOk").addEventListener("click",async function(){
    var amt=parseFloat(advAmount.value);
    if(isNaN(amt)||amt<=0){ closeAdv(); return; }
    amt=Math.round(amt*100)/100;
    if(!Array.isArray(state.advances)) state.advances=[];
    var adv={
      id: "adv"+Date.now()+"_"+Math.floor(Math.random()*1000),
      date: todayStr(),
      amount: amt,
      loc:null,
      vouchers:[]
    };
    for(var vi=0; vi<pendingAdvVouchers.length; vi++){
      var pv=pendingAdvVouchers[vi];
      if(idbOk){
        var vid=newPhotoId();
        await idbPut({id:vid, rec:adv.id, t:pv.t||Date.now(), data:pv.data});
        idbCache[vid]=pv.data;
        adv.vouchers.push({id:vid, t:pv.t||Date.now()});
      }else{
        adv.vouchers.push({data:pv.data, t:pv.t||Date.now()});
      }
    }
    pendingAdvVouchers=[];
    state.advances.push(adv);
    save(); closeAdv(); render();
    if(!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(function(pos){
      var acc=(typeof pos.coords.accuracy==="number")?pos.coords.accuracy:null;
      adv.loc={lat:Math.round(pos.coords.latitude*1e6)/1e6, lng:Math.round(pos.coords.longitude*1e6)/1e6, acc:acc, t:Date.now()};
      save(); render();
    }, function(){}, {enableHighAccuracy:true, timeout:12000, maximumAge:0});
  });

  document.getElementById("prevMonth").addEventListener("click",function(){
    view.setMonth(view.getMonth()-1); render();
  });
  document.getElementById("nextMonth").addEventListener("click",function(){
    view.setMonth(view.getMonth()+1); render();
  });
  document.getElementById("goToday").addEventListener("click",function(){
    view=new Date(); view.setDate(1); selected=todayStr(); render();
  });

  document.getElementById("reloadPage").addEventListener("click",function(){ location.reload(); });

  document.getElementById("clearMonth").addEventListener("click",function(){
    askConfirm("确定清空本月全部记录？此操作不可恢复。", function(){
      var rec=monthRecords();
      Object.keys(rec).forEach(function(k){
        var n=state.records[k];
        if(n&&n.photos) n.photos.forEach(function(p){ if(p.id) idbDel(p.id); });
        delete state.records[k];
      });
      save(); render();
    }, "清空本月", "确认清空");
  });

  document.getElementById("exportCsv").addEventListener("click",function(){
    var rec=monthRecords();
    var keys=Object.keys(rec).sort();
    var wage=state.dailyWage||0;
    var rows=[["日期","工天","日薪(元)","兼职(元)","打卡时间","工作内容","纬度","经度","定位精度(米)","定位时间","当日收入(元)"]];
    var tm=0, td=0;
    keys.forEach(function(k){
      var v=rec[k]; var n=norm(v); var m=recMoney(v,wage); tm+=m; td+=n.days;
      var loc=n.loc;
      rows.push([k, n.days, n.days>0?wage:"", n.part>0?n.part:"", n.checkIn?fmtDateTime(n.checkIn):"", n.note||"", loc?loc.lat:"", loc?loc.lng:"", loc&&loc.acc!=null?Math.round(loc.acc):"", loc?fmtDateTime(loc.t):"", money(m)]);
    });
    rows.push(["合计", Math.round(td*100)/100, "", "", "", "", "", "", "", "", money(tm)]);
    function csvCell(v){ return '"'+String(v==null?"":v).replace(/"/g,'""')+'"'; }
    var csv="\uFEFF"+rows.map(function(r){return r.map(csvCell).join(",");}).join("\n");
    var blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=monthKey()+"记工表.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // ===== 完整备份导出 / 导入（含照片） =====
  document.getElementById("backupAll").addEventListener("click", async function(){
    var outRecords={};
    var keys=Object.keys(state.records);
    for(var ki=0; ki<keys.length; ki++){
      var k=keys[ki];
      var n=norm(state.records[k]);
      var photos=[];
      for(var i=0;i<(n.photos||[]).length;i++){
        var p=n.photos[i];
        if(p.data){ photos.push({data:p.data, t:p.t}); }
        else if(p.id){
          var d=await idbGet(p.id);
          photos.push({data:d||"", t:p.t});
        }
      }
      outRecords[k]={days:n.days, part:n.part, loc:n.loc, photos:photos, checkIn:n.checkIn, locErr:n.locErr, note:n.note||""};
    }
    var outAdv=[];
    var advList=state.advances||[];
    for(var ai=0; ai<advList.length; ai++){
      var adv=advList[ai];
      var vouchers=[];
      for(var vi=0; vi<(adv.vouchers||[]).length; vi++){
        var v=adv.vouchers[vi];
        if(v.data){ vouchers.push({data:v.data, t:v.t}); }
        else if(v.id){ var vd=await idbGet(v.id); vouchers.push({data:vd||"", t:v.t}); }
      }
      outAdv.push({id:adv.id, date:adv.date, amount:adv.amount, loc:adv.loc, vouchers:vouchers});
    }
    var data={ app:"worklog", version:2, exportedAt:Date.now(),
      dailyWage:state.dailyWage, records:outRecords, advances:outAdv };
    var blob=new Blob([JSON.stringify(data)],{type:"application/json;charset=utf-8;"});
    var a=document.createElement("a");
    var d=new Date(); var p=function(x){return String(x).padStart(2,"0");};
    a.href=URL.createObjectURL(blob);
    a.download="记工本备份-"+d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+".json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  var restoreInput=document.getElementById("restoreInput");
  document.getElementById("restoreAll").addEventListener("click",function(){ restoreInput.click(); });
  restoreInput.addEventListener("change",function(){
    var file=restoreInput.files[0];
    if(!file) return;
    var reader=new FileReader();
    reader.onload=function(ev){
      var parsed;
      try{ parsed=JSON.parse(ev.target.result); }catch(e){ alert("备份文件格式不对，无法导入。"); restoreInput.value=""; return; }
      if(!parsed || typeof parsed!=="object" || !parsed.records || typeof parsed.records!=="object"){
        alert("这不是有效的记工本备份文件。"); restoreInput.value=""; return;
      }
      askConfirm("导入备份会覆盖当前手机里的全部记录和照片，确定继续？", async function(){
        await idbClear();
        var newRecords={};
        var rkeys=Object.keys(parsed.records);
        for(var ri=0; ri<rkeys.length; ri++){
          var k=rkeys[ri];
          var n=norm(parsed.records[k]);
          var photos=[];
          for(var i=0;i<(n.photos||[]).length;i++){
            var p=n.photos[i];
            if(p.data){
              if(idbOk){
                var id=newPhotoId();
                await idbPut({id:id, rec:k, t:p.t||Date.now(), data:p.data});
                idbCache[id]=p.data;
                photos.push({id:id, t:p.t||Date.now()});
              }else{
                photos.push({data:p.data, t:p.t});
              }
            }else if(p.id){
              photos.push({id:p.id, t:p.t});
            }
          }
          newRecords[k]={days:n.days, part:n.part, loc:n.loc, photos:photos, checkIn:n.checkIn, locErr:n.locErr, note:n.note||""};
        }
        var newAdv=[];
        var pAdv=Array.isArray(parsed.advances)?parsed.advances:[];
        for(var ai=0; ai<pAdv.length; ai++){
          var adv=pAdv[ai];
          var vouchers=[];
          for(var vi=0; vi<(adv.vouchers||[]).length; vi++){
            var v=adv.vouchers[vi];
            if(v.data){
              if(idbOk){
                var vid=newPhotoId();
                await idbPut({id:vid, rec:adv.id, t:v.t||Date.now(), data:v.data});
                idbCache[vid]=v.data;
                vouchers.push({id:vid, t:v.t||Date.now()});
              }else{
                vouchers.push({data:v.data, t:v.t});
              }
            }else if(v.id){
              vouchers.push({id:v.id, t:v.t});
            }
          }
          newAdv.push({id:adv.id, date:adv.date, amount:adv.amount, loc:adv.loc, vouchers:vouchers});
        }
        state.dailyWage=typeof parsed.dailyWage==="number"?parsed.dailyWage:260;
        state.records=newRecords;
        state.advances=newAdv;
        save(); render();
        alert("备份已导入。");
      }, "导入备份", "确认导入");
      restoreInput.value="";
    };
    reader.readAsText(file);
  });

  // 启动：打开本地数据库，迁移旧照片，再渲染
  openIDB().then(function(){
    return migrateOldPhotos();
  }).then(function(){
    save(); render();
  });
})();
</script>
</body>
</html>
