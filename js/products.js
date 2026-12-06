document.addEventListener("DOMContentLoaded", () => {
  const catalogGrid = document.getElementById("products-grid");
  const searchInput = document.getElementById("product-search");
  const brandSelect = document.getElementById("brand-filter");
  const categoryButtons = document.querySelectorAll(".pill-btn[data-cat]");

  // دالة مساعدة لتنظيف الكود (تجاهل المسافات والشرط أثناء البحث)
  const normalizeCode = (str) => String(str || "").toLowerCase().replace(/[\s\-_]/g, "");

  // 1. عرض كروت المنتجات في صفحة products.html
  if (catalogGrid && typeof RAYA_PRODUCTS !== "undefined") {
    const urlParams = new URLSearchParams(window.location.search);
    let activeCategory = urlParams.get("cat") || "all";
    let activeBrand = "ALL";
    const initialQuery = (urlParams.get("q") || "").trim();
    let searchQuery = initialQuery.toLowerCase();

    if (searchInput && initialQuery) {
      searchInput.value = initialQuery;
    }

    categoryButtons.forEach((btn) => {
      if (btn.dataset.cat === activeCategory) btn.classList.add("active");
      else btn.classList.remove("active");

      btn.addEventListener("click", () => {
        categoryButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.cat;
        renderProducts();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderProducts();
      });
    }

    if (brandSelect) {
      brandSelect.addEventListener("change", (e) => {
        activeBrand = e.target.value.toUpperCase();
        renderProducts();
      });
    }

    function renderProducts() {
      const cleanQuery = normalizeCode(searchQuery);

      const filtered = RAYA_PRODUCTS.filter((item) => {
        const matchCat = activeCategory === "all" || item.category === activeCategory;
        const matchBrand =
          activeBrand === "ALL" || (item.brand || "").toUpperCase().includes(activeBrand);

        const altList = Array.isArray(item.altCodes)
          ? item.altCodes
          : item.altCodes
          ? [item.altCodes]
          : [];

        const matchAlt =
          cleanQuery.length > 0 &&
          altList.some(
            (code) =>
              String(code).toLowerCase().includes(searchQuery) ||
              normalizeCode(code).includes(cleanQuery)
          );

        const matchSearch =
          !searchQuery ||
          item.name.toLowerCase().includes(searchQuery) ||
          item.sku.toLowerCase().includes(searchQuery) ||
          normalizeCode(item.sku).includes(cleanQuery) ||
          item.brand.toLowerCase().includes(searchQuery) ||
          item.models.toLowerCase().includes(searchQuery) ||
          matchAlt;

        return matchCat && matchBrand && matchSearch;
      });

      if (filtered.length === 0) {
        catalogGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:48px; background:#fff; border-radius:8px; border:1px solid #E2E8F0;">
          <h3>لم يتم العثور على قطع مطابقة لبحثك</h3>
          <p style="color:#525866; margin:10px 0 20px;">يمكنك إرسال رقم القطعة أو صورتها مباشرة لفريق المبيعات لتوفيرها لك.</p>
          <a href="request-part.html" class="btn btn-primary">اطلب القطعة الآن</a>
        </div>`;
        return;
      }

      catalogGrid.innerHTML = filtered
        .map((p) => {
          const cardImg = p.image || (Array.isArray(p.images) && p.images[0]) || "";
          const altList = Array.isArray(p.altCodes)
            ? p.altCodes
            : p.altCodes
            ? [p.altCodes]
            : [];

          const matchedAltCode =
            cleanQuery.length > 0
              ? altList.find(
                  (code) =>
                    String(code).toLowerCase().includes(searchQuery) ||
                    normalizeCode(code).includes(cleanQuery)
                )
              : "";

          return `
        <article class="industrial-card tilt-3d">
          <div class="card-media ${cardImg ? "has-img" : ""}">
            <span class="card-tag-top">${p.brand}</span>
            ${
              cardImg
                ? `<img src="${cardImg}" alt="${p.name}" class="product-card-img" />`
                : `<div style="text-align:center;">
                     <div style="font-size:2.6rem; margin-bottom:6px;">⚙️</div>
                     <span class="sku-badge">${p.sku}</span>
                   </div>`
            }
          </div>
          <div class="card-body">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="font-size:0.8rem; color:var(--primary-orange); font-weight:700;">${p.categoryAr}</span>
              <div class="sku-copy-group">
                <span class="sku-badge">${p.sku}</span>
                <button type="button" class="copy-sku-btn" data-sku="${p.sku}">نسخ</button>
              </div>
            </div>
            ${
              matchedAltCode
                ? `<div style="font-size:0.76rem; background:#fff7ed; color:#9a3412; border:1px solid #fed7aa; padding:3px 8px; border-radius:6px; margin-bottom:6px; font-family:var(--font-mono);">
                     مطابق للرقم البديل: ${matchedAltCode}
                   </div>`
                : ""
            }
            <h3 class="card-title">${p.name}</h3>
            <p class="card-text">${p.desc}</p>
            <div style="font-size:0.82rem; color:var(--secondary-navy); font-weight:600; margin-bottom:14px;">
              الموديلات: <span style="font-family:var(--font-mono);">${p.models}</span>
            </div>
            <div class="card-footer">
              <a href="product-details.html?id=${p.id}" class="btn btn-outline" style="flex:1;">التفاصيل</a>
              <button type="button" class="add-quote-btn" data-id="${p.id}" data-sku="${p.sku}" data-name="${p.name}" data-brand="${p.brand}">+ السلة</button>
              <a href="request-part.html?part=${encodeURIComponent(p.name)}&sku=${encodeURIComponent(p.sku)}" class="btn btn-primary" style="flex:1;">طلب تسعير</a>
            </div>
          </div>
        </article>
      `;
        })
        .join("");

      if (typeof init3DTiltCards === "function") init3DTiltCards();
      enableSkuCopy(catalogGrid);

      catalogGrid.querySelectorAll(".add-quote-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof addToQuoteList === "function") {
            addToQuoteList({
              id: btn.dataset.id,
              sku: btn.dataset.sku,
              name: btn.dataset.name,
              brand: btn.dataset.brand
            });
          }
        });
      });
    }

    renderProducts();
  }

  // 2. عرض معرض الصور وتفاصيل القطعة + الأرقام البديلة + القطع ذات الصلة في product-details.html
  const detailsContainer = document.getElementById("product-details-container");
  if (detailsContainer && typeof RAYA_PRODUCTS !== "undefined") {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id") || RAYA_PRODUCTS[0].id;
    const product = RAYA_PRODUCTS.find((p) => p.id === productId) || RAYA_PRODUCTS[0];

    const gallery =
      Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : product.image
        ? [product.image]
        : [];

    const altList = Array.isArray(product.altCodes)
      ? product.altCodes
      : product.altCodes
      ? [product.altCodes]
      : [];

    let currentIndex = 0;
    const mainImgSrc = gallery[0] || "";

    const sameCategory = RAYA_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category === product.category
    );
    const otherProducts = RAYA_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category
    );
    const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 3);

    detailsContainer.innerHTML = `
      <div class="details-layout">
        <div class="details-gallery-col">
          <div class="details-main-box ${mainImgSrc ? "zoomable" : ""}">
            <span class="card-tag-top">${product.brand}</span>
            ${
              mainImgSrc
                ? `<img id="main-detail-img" src="${mainImgSrc}" alt="${product.name}" class="details-main-img" title="اضغط لفتح الصورة" />`
                : `<div style="text-align:center;">
                     <div style="font-size:4.5rem; margin-bottom:12px;">⚙️</div>
                     <span class="sku-badge" style="font-size:1rem;">SKU: ${product.sku}</span>
                   </div>`
            }
          </div>

          ${
            gallery.length > 1
              ? `<div id="detail-thumbs" class="detail-thumbs">
                  ${gallery
                    .map(
                      (imgSrc, idx) => `
                    <button type="button" class="detail-thumb-btn ${idx === 0 ? "active" : ""}" data-index="${idx}" data-src="${imgSrc}" aria-label="صورة ${idx + 1}">
                      <img src="${imgSrc}" alt="${product.name} - صورة ${idx + 1}" />
                    </button>
                  `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>

        <div class="details-info-col">
          <span class="section-subtitle">${product.categoryAr}</span>
          <h2 style="font-size:1.8rem; font-weight:800; margin-bottom:12px;">${product.name}</h2>
          <p style="color:var(--text-muted); margin-bottom:20px;">${product.desc}</p>
          <div class="hud-specs" style="margin-bottom:24px;">
            <div class="hud-row" style="background:var(--bg-canvas); color:var(--text-main);">
              <strong>رقم القطعة (SKU):</strong>
              <div class="sku-copy-group">
                <span class="sku-badge">${product.sku}</span>
                <button type="button" class="copy-sku-btn" data-sku="${product.sku}">نسخ</button>
              </div>
            </div>
            ${
              altList.length > 0
                ? `<div class="hud-row" style="background:var(--bg-canvas); color:var(--text-main);">
                    <strong>أرقام بديلة / متوافقة:</strong>
                    <span style="font-family:var(--font-mono); font-weight:700;">${altList.join(" / ")}</span>
                  </div>`
                : ""
            }
            <div class="hud-row" style="background:var(--bg-canvas); color:var(--text-main);">
              <strong>الماركات المتوافقة:</strong>
              <span style="font-family:var(--font-mono); font-weight:700;">${product.brand}</span>
            </div>
            <div class="hud-row" style="background:var(--bg-canvas); color:var(--text-main);">
              <strong>الموديلات:</strong>
              <span style="font-family:var(--font-mono);">${product.models}</span>
            </div>
            <div class="hud-row" style="background:var(--bg-canvas); color:var(--text-main);">
              <strong>المنشأ / المواصفات:</strong>
              <span>${product.origin}</span>
            </div>
          </div>
          <ul style="margin-bottom:24px; display:grid; gap:8px;">
            ${product.specs.map((s) => `<li>✅ ${s}</li>`).join("")}
          </ul>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <button type="button" id="detail-add-quote" class="add-quote-btn" style="padding:12px 18px; font-size:0.95rem;">+ أضف للسلة</button>
            <a href="request-part.html?part=${encodeURIComponent(product.name)}&sku=${encodeURIComponent(product.sku)}" class="btn btn-primary">طلب عرض سعر للقطعة</a>
            <a href="https://wa.me/201555559740?text=${encodeURIComponent("استفسار عن توفر وسعر: " + product.name + " (" + product.sku + ")")}" target="_blank" class="btn btn-whatsapp">استفسار واتساب فوري</a>
          </div>
        </div>
      </div>

      ${
        relatedProducts.length > 0
          ? `<section class="related-products-section">
              <div class="related-header">
                <h3>قطع غيار ذات صلة</h3>
                <a href="products.html?cat=${encodeURIComponent(product.category)}" class="btn btn-outline">عرض كل القسم</a>
              </div>
              <div class="cards-grid">
                ${relatedProducts
                  .map((rel) => {
                    const relImg = rel.image || (Array.isArray(rel.images) && rel.images[0]) || "";
                    return `
                  <article class="industrial-card">
                    <div class="card-media ${relImg ? "has-img" : ""}">
                      <span class="card-tag-top">${rel.brand}</span>
                      ${
                        relImg
                          ? `<img src="${relImg}" alt="${rel.name}" class="product-card-img" />`
                          : `<div style="text-align:center;">
                               <div style="font-size:2.4rem; margin-bottom:6px;">⚙️</div>
                               <span class="sku-badge">${rel.sku}</span>
                             </div>`
                      }
                    </div>
                    <div class="card-body">
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                        <span style="font-size:0.78rem; color:var(--primary-orange); font-weight:700;">${rel.categoryAr}</span>
                        <span class="sku-badge">${rel.sku}</span>
                      </div>
                      <h4 class="card-title">${rel.name}</h4>
                      <p class="card-text">${rel.desc}</p>
                      <div class="card-footer">
                        <a href="product-details.html?id=${rel.id}" class="btn btn-outline" style="flex:1;">التفاصيل</a>
                        <button type="button" class="add-quote-btn" data-id="${rel.id}" data-sku="${rel.sku}" data-name="${rel.name}" data-brand="${rel.brand}">+ السلة</button>
                        <a href="request-part.html?part=${encodeURIComponent(rel.name)}&sku=${encodeURIComponent(rel.sku)}" class="btn btn-primary" style="flex:1;">طلب تسعير</a>
                      </div>
                    </div>
                  </article>
                `;
                  })
                  .join("")}
              </div>
            </section>`
          : ""
      }

      ${
        gallery.length > 0
          ? `<div id="amazon-modal" class="amazon-modal" aria-hidden="true">
              <div class="amazon-modal-box">
                <div class="amazon-modal-top">
                  <span class="amazon-modal-title">${product.name}</span>
                  <button type="button" id="amazon-modal-close" class="amazon-modal-close" aria-label="إغلاق">✕</button>
                </div>
                <div class="amazon-modal-stage">
                  ${
                    gallery.length > 1
                      ? `<button type="button" id="amazon-prev" class="amazon-arrow" aria-label="السابق">‹</button>`
                      : ""
                  }
                  <img id="amazon-modal-img" src="${mainImgSrc}" alt="${product.name}" />
                  ${
                    gallery.length > 1
                      ? `<button type="button" id="amazon-next" class="amazon-arrow" aria-label="التالي">›</button>`
                      : ""
                  }
                </div>
                ${
                  gallery.length > 1
                    ? `<div id="amazon-modal-thumbs" class="amazon-modal-thumbs">
                        ${gallery
                          .map(
                            (imgSrc, idx) => `
                          <button type="button" class="amazon-mini-thumb ${idx === 0 ? "active" : ""}" data-index="${idx}">
                            <img src="${imgSrc}" alt="${product.name} - ${idx + 1}" />
                          </button>
                        `
                          )
                          .join("")}
                      </div>`
                    : ""
                }
              </div>
            </div>`
          : ""
      }
    `;

    enableSkuCopy(detailsContainer);

    detailsContainer.querySelectorAll(".add-quote-btn[data-sku]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof addToQuoteList === "function") {
          addToQuoteList({
            id: btn.dataset.id,
            sku: btn.dataset.sku,
            name: btn.dataset.name,
            brand: btn.dataset.brand
          });
        }
      });
    });

    const detailQuoteBtn = document.getElementById("detail-add-quote");
    if (detailQuoteBtn) {
      detailQuoteBtn.addEventListener("click", () => {
        if (typeof addToQuoteList === "function") {
          addToQuoteList({
            id: product.id,
            sku: product.sku,
            name: product.name,
            brand: product.brand
          });
        }
      });
    }

    const mainImgEl = document.getElementById("main-detail-img");
    const thumbBtns = detailsContainer.querySelectorAll(".detail-thumb-btn");
    const modal = document.getElementById("amazon-modal");
    const modalImg = document.getElementById("amazon-modal-img");
    const modalClose = document.getElementById("amazon-modal-close");
    const prevBtn = document.getElementById("amazon-prev");
    const nextBtn = document.getElementById("amazon-next");
    const miniThumbs = detailsContainer.querySelectorAll(".amazon-mini-thumb");

    function updateGallerySelection(idx) {
      if (!gallery.length) return;
      currentIndex = (idx + gallery.length) % gallery.length;
      const src = gallery[currentIndex];

      if (mainImgEl) mainImgEl.src = src;
      if (modalImg) modalImg.src = src;

      thumbBtns.forEach((btn, i) => btn.classList.toggle("active", i === currentIndex));
      miniThumbs.forEach((btn, i) => btn.classList.toggle("active", i === currentIndex));
    }

    thumbBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        updateGallerySelection(Number(btn.dataset.index || 0));
      });
    });

    miniThumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        updateGallerySelection(Number(btn.dataset.index || 0));
      });
    });

    function openModal() {
      if (!modal || !gallery.length) return;
      updateGallerySelection(currentIndex);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    if (mainImgEl) {
      mainImgEl.style.cursor = "pointer";
      mainImgEl.addEventListener("click", openModal);
    }

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (prevBtn) prevBtn.addEventListener("click", () => updateGallerySelection(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => updateGallerySelection(currentIndex + 1));

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!modal || !modal.classList.contains("open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") updateGallerySelection(currentIndex - 1);
      if (e.key === "ArrowLeft") updateGallerySelection(currentIndex + 1);
    });
  }
});

function showCopyToast(message) {
  let toast = document.getElementById("raya-copy-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "raya-copy-toast";
    toast.className = "raya-copy-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

function enableSkuCopy(container = document) {
  container.querySelectorAll(".copy-sku-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const sku = btn.dataset.sku || "";
      if (!sku) return;

      try {
        await navigator.clipboard.writeText(sku);
      } catch {
        const input = document.createElement("input");
        input.value = sku;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      showCopyToast(`تم نسخ الكود: ${sku}`);
    });
  });
}