document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const partParam = urlParams.get("part");
  const skuParam = urlParams.get("sku");

  const partInput = document.getElementById("part-name");
  const skuInput = document.getElementById("part-number");
  if (partInput && partParam) partInput.value = partParam;
  if (skuInput && skuParam) skuInput.value = skuParam;

  const forms = document.querySelectorAll(".raya-frontend-form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (typeof showToast === "function") {
        showToast("✅ تم استلام طلبك بنجاح! سيتواصل معك فريق مبيعات الراية قريباً.");
      }
      form.reset();
    });
  });
});
