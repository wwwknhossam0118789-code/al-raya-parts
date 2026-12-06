document.addEventListener("DOMContentLoaded", () => {
  injectSharedLayout();
  initMobileMenu();
  init3DTiltCards();
  initScrollReveal();
  setFavicon("image/logo.png");
  ensureQuoteFloatUI();
  initHomeQuickSearch();
});

function injectSharedLayout() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const navPlaceholder = document.getElementById("navbar-placeholder");
  if (navPlaceholder) {
    navPlaceholder.innerHTML = `
      <header class="navbar">
        <div class="container nav-inner">
          <a href="index.html" class="brand-logo">
            <img src="image/logo.png" alt="شعار شركة الراية" class="nav-logo-img" />
            <div class="brand-text">
              <h1>الراية</h1>
              <span>قطع غيار معدات الحفر | استيراد وتصدير</span>
            </div>
          </a>
          <nav>
            <ul class="nav-links" id="nav-links">
              <li><a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">الرئيسية</a></li>
              <li><a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">من نحن</a></li>
              <li><a href="products.html" class="${currentPage === 'products.html' || currentPage === 'product-details.html' ? 'active' : ''}">المنتجات</a></li>
              <li><a href="brands.html" class="${currentPage === 'brands.html' ? 'active' : ''}">العلامات التجارية</a></li>
              <li><a href="request-part.html" class="${currentPage === 'request-part.html' ? 'active' : ''}">اطلب قطعة</a></li>
              <li><a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}">تواصل معنا</a></li>
            </ul>
          </nav>
          <div class="nav-actions">
            <a href="https://wa.me/201555559740" target="_blank" class="btn btn-secondary">واتساب مباشر</a>
            <a href="request-part.html" class="btn btn-primary">طلب تسعير</a>
            <button class="mobile-toggle" id="mobile-toggle" aria-label="القائمة">☰</button>
          </div>
        </div>
      </header>
    `;
  }

  const footerPlaceholder = document.getElementById("footer-placeholder");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-logo" style="margin-bottom:14px;">
                <div class="logo-icon">R</div>
                <div class="brand-text">
                  <h1>الراية</h1>
                  <span>استيراد وتوريد قطع غيار الحفارات</span>
                </div>
              </div>
              <p style="font-size:0.92rem; color:#A1A1AA; margin-bottom:16px;">
                متخصصون في استيراد وتوريد قطع غيار معدات الحفر واللوادر الكورية والأوروبية (هيدروليك، عفشة، محركات، شواكيش تكسير) بأعلى دقة وأفضل سعر للمقاولين والورش والتجار.
              </p>
              <span class="sku-badge">شحن لجميع محافظات مصر</span>
            </div>
            <div>
              <h3>روابط سريعة</h3>
              <ul class="footer-links">
                <li><a href="index.html">الصفحة الرئيسية</a></li>
                <li><a href="about.html">من نحن</a></li>
                <li><a href="products.html">كتالوج المنتجات</a></li>
                <li><a href="brands.html">العلامات التجارية</a></li>
              </ul>
            </div>
            <div>
              <h3>خدمات العملاء</h3>
              <ul class="footer-links">
                <li><a href="request-part.html">نموذج طلب قطعة غيار</a></li>
                <li><a href="products.html?cat=hydraulic">قطع غيار الهيدروليك</a></li>
                <li><a href="products.html?cat=undercarriage">أجزاء العفشة والجنزير</a></li>
                <li><a href="contact.html">بيانات التواصل والمقر</a></li>
              </ul>
            </div>
            <div>
              <h3>تواصل معنا</h3>
              <ul class="footer-links" style="font-size:0.92rem;">
                <li>📍 القاهرة - مدينة السلام</li>
                <li>📞 <a href="tel:01555559740" style="font-family:var(--font-mono); direction:ltr; display:inline-block;">01555559740</a></li>
                <li>💬 <a href="https://wa.me/201555559740" target="_blank" style="color:var(--whatsapp-green); font-weight:700;">مراسلة واتساب فورية</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 شركة الراية للاستيراد والتصدير — جميع الحقوق محفوظة | Developed by Hossam Mohamed</span>
            <span>AL RAYA Heavy Equipment Spare Parts</span>
          </div>
        </div>
      </footer>
      <a href="https://wa.me/201555559740" target="_blank" class="floating-wa">
        <span>💬</span>
        <span style="font-family:var(--font-mono); direction:ltr;">01555559740</span>
      </a>
      <div id="global-toast" class="toast"></div>
    `;
  }
}

function initMobileMenu() {
  const toggle = document.getElementById("mobile-toggle");
  const links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
    });
  }
}

// 3D Perspective Tilt Effect on Cards & HUD
function init3DTiltCards() {
  const cards = document.querySelectorAll(".tilt-3d");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach((el) => observer.observe(el));
}

function showToast(message) {
  const toast = document.getElementById("global-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

function setFavicon(iconPath) {
  if (!iconPath) return;
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = iconPath;
}

const RAYA_QUOTE_KEY = "raya_quote_list_v1";

function getQuoteList() {
  try {
    return JSON.parse(localStorage.getItem(RAYA_QUOTE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveQuoteList(list) {
  localStorage.setItem(RAYA_QUOTE_KEY, JSON.stringify(list));
  updateQuoteFloatUI();
}

function addToQuoteList(item) {
  if (!item || !item.sku) return;
  const list = getQuoteList();
  const idx = list.findIndex((x) => x.sku === item.sku);

  if (idx > -1) {
    list[idx].qty = (Number(list[idx].qty) || 1) + 1;
  } else {
    list.push({
      id: item.id || "",
      sku: item.sku,
      name: item.name || "",
      brand: item.brand || "",
      qty: 1
    });
  }

  saveQuoteList(list);
  if (typeof showCopyToast === "function") {
    showCopyToast(`تم تحديث الكمية للمقايسة: ${item.sku}`);
  }
}

function changeQuoteQty(sku, delta) {
  const list = getQuoteList();
  const target = list.find((x) => x.sku === sku);
  if (!target) return;

  const nextQty = (Number(target.qty) || 1) + delta;
  if (nextQty <= 0) {
    removeFromQuoteList(sku);
    return;
  }

  target.qty = nextQty;
  saveQuoteList(list);
  renderQuoteDrawerItems();
}

function removeFromQuoteList(sku) {
  const updated = getQuoteList().filter((x) => x.sku !== sku);
  saveQuoteList(updated);
  renderQuoteDrawerItems();
}

function ensureQuoteFloatUI() {
  if (!document.getElementById("quote-float-btn")) {
    const floatBtn = document.createElement("button");
    floatBtn.type = "button";
    floatBtn.id = "quote-float-btn";
    floatBtn.className = "quote-float-btn";
    floatBtn.addEventListener("click", openQuoteDrawer);
    document.body.appendChild(floatBtn);
  }

  if (!document.getElementById("quote-drawer-backdrop")) {
    const backdrop = document.createElement("div");
    backdrop.id = "quote-drawer-backdrop";
    backdrop.className = "quote-drawer-backdrop";
    backdrop.innerHTML = `
      <div class="quote-drawer-box">
        <div class="quote-drawer-head">
          <h3 style="margin:0; font-size:1.1rem;">قائمة طلب التسعير (المقايسة)</h3>
          <button type="button" id="quote-drawer-close" style="border:1px solid #cbd5e1; background:#f8fafc; border-radius:6px; padding:4px 10px; cursor:pointer;">✕</button>
        </div>
        <div id="quote-items-list"></div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <a id="quote-whatsapp-link" href="#" target="_blank" class="btn btn-whatsapp" style="flex:1; text-align:center;">إرسال القائمة واتساب</a>
          <a href="request-part.html?fromQuote=1" class="btn btn-primary">إرسال عبر نموذج الموقع</a>
          <button type="button" id="quote-print-btn" class="btn btn-outline">طباعة / PDF</button>
          <button type="button" id="quote-clear-btn" class="btn btn-outline">تفريغ القائمة</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeQuoteDrawer();
    });
    document.getElementById("quote-drawer-close").addEventListener("click", closeQuoteDrawer);
    document.getElementById("quote-print-btn").addEventListener("click", printQuoteList);
    document.getElementById("quote-clear-btn").addEventListener("click", () => {
      saveQuoteList([]);
      renderQuoteDrawerItems();
    });
  }

  updateQuoteFloatUI();
}

function updateQuoteFloatUI() {
  const floatBtn = document.getElementById("quote-float-btn");
  if (!floatBtn) return;
  const list = getQuoteList();
  const totalPieces = list.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);

  if (list.length > 0) {
    floatBtn.textContent = `قائمة المقايسة (${list.length} أصناف / ${totalPieces} قطعة)`;
    floatBtn.classList.add("has-items");
  } else {
    floatBtn.classList.remove("has-items");
  }
}

function renderQuoteDrawerItems() {
  const container = document.getElementById("quote-items-list");
  const waLink = document.getElementById("quote-whatsapp-link");
  if (!container || !waLink) return;

  const list = getQuoteList();
  if (list.length === 0) {
    container.innerHTML = `<p style="color:#64748b; text-align:center; padding:16px 0;">القائمة فارغة حالياً.</p>`;
    waLink.href = "https://wa.me/201555559740";
    return;
  }

  container.innerHTML = list
    .map((item, idx) => {
      const qty = Number(item.qty) || 1;
      return `
      <div class="quote-item-row">
        <div>
          <div style="font-weight:700; font-size:0.92rem;">${idx + 1}. ${item.name}</div>
          <div style="font-size:0.78rem; color:#475569; font-family:var(--font-mono);">SKU: ${item.sku} ${item.brand ? "| " + item.brand : ""}</div>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <button type="button" class="quote-qty-btn" data-sku="${item.sku}" data-delta="-1" aria-label="تقليل الكمية">-</button>
          <span style="min-width:22px; text-align:center; font-weight:800;">${qty}</span>
          <button type="button" class="quote-qty-btn" data-sku="${item.sku}" data-delta="1" aria-label="زيادة الكمية">+</button>
          <button type="button" class="quote-remove-btn" data-sku="${item.sku}">حذف</button>
        </div>
      </div>
    `;
    })
    .join("");

  container.querySelectorAll(".quote-qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      changeQuoteQty(btn.dataset.sku, Number(btn.dataset.delta || 1));
    });
  });

  container.querySelectorAll(".quote-remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => removeFromQuoteList(btn.dataset.sku));
  });

  const lines = list
    .map((x, i) => `${i + 1}) ${x.name} - SKU: ${x.sku} | الكمية: ${Number(x.qty) || 1}`)
    .join("\n");
  const msg = `مرحباً شركة الراية، أرغب في طلب تسعير للقطع التالية:\n${lines}`;
  waLink.href = `https://wa.me/201555559740?text=${encodeURIComponent(msg)}`;
}

function openQuoteDrawer() {
  const backdrop = document.getElementById("quote-drawer-backdrop");
  if (!backdrop) return;
  renderQuoteDrawerItems();
  backdrop.classList.add("open");
}

function closeQuoteDrawer() {
  const backdrop = document.getElementById("quote-drawer-backdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
}

function printQuoteList() {
  const list = getQuoteList();
  if (!list.length) {
    if (typeof showCopyToast === "function") {
      showCopyToast("القائمة فارغة ولا توجد أصناف للطباعة");
    }
    return;
  }

  const rowsHtml = list
    .map((item, idx) => {
      const qty = Number(item.qty) || 1;
      return `
      <tr>
        <td>${idx + 1}</td>
        <td>${item.name}</td>
        <td style="font-family:monospace;">${item.sku}</td>
        <td>${item.brand || "-"}</td>
        <td>${qty}</td>
      </tr>
    `;
    })
    .join("");

  const totalPieces = list.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
  const printWin = window.open("", "_blank", "width=820,height=650");
  if (!printWin) return;

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <title>قائمة طلب تسعير - شركة الراية</title>
      <style>
        body { font-family: Arial, Tahoma, sans-serif; padding: 28px; color: #0f172a; }
        h1 { margin: 0 0 6px; font-size: 22px; }
        .meta { color: #475569; font-size: 13px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: right; font-size: 14px; }
        th { background: #f1f5f9; font-weight: bold; }
        .summary { margin-top: 16px; font-weight: bold; font-size: 14px; }
      </style>
    </head>
    <body>
      <h1>شركة الراية — قائمة طلب تسعير (مقايسة قطع غيار)</h1>
      <div class="meta">التاريخ: ${new Date().toLocaleDateString("ar-EG")} | الهاتف / واتساب: 01555559740</div>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>اسم القطعة</th>
            <th>رقم القطعة (SKU)</th>
            <th>الماركة</th>
            <th>الكمية</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="summary">إجمالي الأصناف: ${list.length} | إجمالي القطع: ${totalPieces}</div>
      <script>
        window.onload = function () {
          window.print();
        };
      <\/script>
    </body>
    </html>
  `);
  printWin.document.close();
}
function initHomeQuickSearch() {
  const form = document.getElementById("home-quick-search");
  const input = document.getElementById("home-search-input");
  if (!form || !input) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) {
      window.location.href = "products.html";
      return;
    }
    window.location.href = `products.html?q=${encodeURIComponent(q)}`;
  });
}