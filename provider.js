document.addEventListener("DOMContentLoaded", () => {
  const provider = JSON.parse(localStorage.getItem("selectedProvider"));

  if (!provider) {
    window.location.href = "home.html";
    return;
  }

  document.getElementById("providerName").innerText = provider.name;
  document.getElementById("providerLogo").src = provider.logo;

  // ===== نسيت كلمة المرور للمزود =====
  document.querySelectorAll(".forgot").forEach(el => {
    el.addEventListener("click", () => {
      // طلب إدخال رقم الهاتف أو رقم العقد
      const userNumber = prompt("الرجاء إدخال رقمك للتواصل مع الدعم الفني:");
      if (userNumber && userNumber.trim() !== "") {
        alert(`شكرًا! سيتواصل الدعم الفني مع الرقم ${userNumber} لحل المشكلة.`);
      } else {
        alert("لم يتم إدخال أي رقم. لن يتم التواصل معك.");
      }
    });
  });
});

function goRegister() {
  window.location.href = "provider-register.html";
}

function loginProvider() {
  const contract = document.getElementById("contractNumber").value.trim();

  if (!contract) {
    alert("الرجاء إدخال رقم العقد");
    return;
  }

  // حفظ بيانات دخول المزود
  localStorage.setItem("providerSession", JSON.stringify({
    contractNumber: contract,
    provider: JSON.parse(localStorage.getItem("selectedProvider"))
  }));

  // الانتقال لواجهة حساب المزود
  window.location.href = "provider-account.html";
}
