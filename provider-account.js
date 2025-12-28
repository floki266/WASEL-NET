// ===== جلب بيانات المستخدم والمزود =====
const user = JSON.parse(localStorage.getItem("currentUser"));
const providerSession = JSON.parse(localStorage.getItem("providerSession"));

// منع الدخول بدون تسجيل
if (!user || !providerSession || !providerSession.provider) {
  window.location.href = "home.html";
}

// بيانات المزود المختار
const provider = providerSession.provider;

// ===== أزرار التنقل =====
const navHome = document.getElementById("navHome");
const navAccount = document.getElementById("navAccount");

if (navHome) {
  navHome.addEventListener("click", () => {
    window.location.href = "home.html";
  });
}

if (navAccount) {
  navAccount.addEventListener("click", () => {
    window.location.href = "home.html#account";
  });
}

// ===== تعبئة بيانات الواجهة =====
const providerNameEl = document.getElementById("providerName");
const providerBrandEl = document.getElementById("providerBrand");
const userNameEl = document.getElementById("userName");
const providerIcon = document.getElementById("providerLogoImg");

if (providerNameEl) {
  providerNameEl.innerText = `حسابي في ${provider.name}`;
}

if (providerBrandEl) {
  providerBrandEl.innerText = provider.name;
}

// اسم المستخدم الخاص بحساب المزود
if (userNameEl) {
  userNameEl.innerText =
    providerSession.providerUsername && providerSession.providerUsername.trim() !== ""
      ? providerSession.providerUsername
      : "مشترك جديد";
}

// صورة شركة المزود
if (providerIcon && provider.logo) {
  providerIcon.src = provider.logo;
  providerIcon.alt = provider.name;
}

// ===== الباقات =====
const packages = {
  normal: [
    { speed: "20", price: "20" },
    { speed: "50", price: "60", featured: true },
    { speed: "100", price: "100" }
  ],
  monthly: [
    { speed: "4", price: "40" },
    { speed: "6", price: "60", featured: true },
    { speed: "8", price: "80" }
  ],
  yearly: [
    { speed: "4", price: "100" },
    { speed: "6", price: "200", featured: true },
    { speed: "8", price: "300" }
  ]
};

// ===== عرض الباقات =====
function showPackages(type, btn) {

  // تفعيل التبويب بشكل صحيح
  document.querySelectorAll(".tab").forEach(tab =>
    tab.classList.remove("active")
  );

  if (btn) btn.classList.add("active");

  const grid = document.getElementById("packagesGrid");
  if (!grid) return;

  grid.innerHTML = "";

  packages[type].forEach(pkg => {
    const unit = (type === "normal") ? "قيقا" : "ميجا"; // تغيير وحدة الباقة العادية إلى قيقـا
    const card = document.createElement("div");
    card.className =
      "package-card" + (pkg.featured ? " featured" : "");

    card.innerHTML = `
      <h3>${pkg.speed} ${unit}</h3>
      <p>${pkg.price} دينار</p>
      <button onclick="subscribePackage('${type}', '${pkg.speed}', '${pkg.price}')">
        اشتراك الآن
      </button>
    `;

    grid.appendChild(card);
  });
}

// ===== الاشتراك في باقة مع تأكيد =====
function subscribePackage(type, speed, price) {

  const confirmed = confirm(`هل أنت متأكد من الاشتراك في باقة ${speed} مقابل ${price} دينار؟`);
  if (!confirmed) return;

  const subscription = {
    provider: provider.name,
    type,
    speed,
    price
  };

  user.subscription = subscription;
  localStorage.setItem("currentUser", JSON.stringify(user));

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users = users.map(u => u.phone === user.phone ? user : u);
  localStorage.setItem("users", JSON.stringify(users));

  alert(`تم الاشتراك بنجاح في باقة ${speed}`);
}

// ===== دعم فني =====
function supportTicket() {
  const issue = prompt("اكتب مشكلتك وسيتم التواصل معك:");
  if (issue && issue.trim() !== "") {
    alert("شكرًا لك! تم استلام مشكلتك، وسيتم التواصل معك قريبًا.");
    console.log("مشكلة المستخدم:", issue);
  } else {
    alert("لم تقم بكتابة أي مشكلة.");
  }
}

// ===== تشغيل افتراضي عند تحميل الصفحة =====
document.addEventListener("DOMContentLoaded", () => {
  showPackages("normal", document.querySelector(".tab.active"));
});
