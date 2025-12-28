document.addEventListener("DOMContentLoaded", () => {

  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // تعبئة بيانات الحساب
  const accountName = document.getElementById("accountName");
  const accountPhone = document.getElementById("accountPhone");
  const accountEmail = document.getElementById("accountEmail");

  accountName.value = user.name || "";
  accountPhone.value = user.phone || "";
  accountEmail.value = user.email || "";

  const editBtn = document.getElementById("editAccountBtn");
  const saveBtn = document.getElementById("saveAccountBtn");

  editBtn.addEventListener("click", () => {
    accountName.disabled = false;
    accountPhone.disabled = false;
    accountEmail.disabled = false;
    editBtn.style.display = "none";
    saveBtn.style.display = "block";
  });

  saveBtn.addEventListener("click", () => {
    user.name = accountName.value;
    user.phone = accountPhone.value;
    user.email = accountEmail.value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users = users.map(u => u.phone === user.phone ? user : u);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(user));

    accountName.disabled = true;
    accountPhone.disabled = true;
    accountEmail.disabled = true;
    editBtn.style.display = "block";
    saveBtn.style.display = "none";

    alert("تم حفظ التغييرات بنجاح!");
  });

  // التنقل بين الأقسام
  const navHome = document.getElementById("navHome");
  const navAccount = document.getElementById("navAccount");
  const homeSection = document.getElementById("homeSection");
  const accountSection = document.getElementById("accountSection");

  navHome.addEventListener("click", () => {
    homeSection.style.display = "block";
    accountSection.style.display = "none";
    navHome.classList.add("primary");
    navAccount.classList.remove("primary");
  });

  navAccount.addEventListener("click", () => {
    homeSection.style.display = "none";
    accountSection.style.display = "block";
    navAccount.classList.add("primary");
    navHome.classList.remove("primary");
  });

  // ===== الحسابات المصرفية =====
  const bankName = document.getElementById("bankName");
  const bankAccountNumber = document.getElementById("bankAccountNumber");
  const addBankBtn = document.getElementById("addBankBtn");
  const bankList = document.getElementById("bankList");

  if (!user.banks) user.banks = [];
  renderBanks();

  addBankBtn.addEventListener("click", () => {
    const name = bankName.value.trim();
    const number = bankAccountNumber.value.trim();
    if (!name || !number) {
      alert("الرجاء إدخال اسم البنك ورقم الحساب");
      return;
    }
    const isDefault = user.banks.length === 0; // الحساب الأول افتراضي
    user.banks.push({ name, number, isDefault });
    updateUserBanks();
    bankName.value = "";
    bankAccountNumber.value = "";
    renderBanks();
  });

  function renderBanks() {
    bankList.innerHTML = "";
    if (!user.banks || user.banks.length === 0) {
      bankList.innerHTML = "<p>لا توجد حسابات مصرفية حتى الآن.</p>";
      return;
    }
    user.banks.forEach((b, index) => {
      const div = document.createElement("div");
      div.className = "bank-card";
      div.style.border = b.isDefault ? "2px solid #5a4bff" : "1px solid #eee";
      div.innerHTML = `
        <h4>${b.name} ${b.isDefault ? "(افتراضي)" : ""}</h4>
        <p>رقم الحساب: ${b.number}</p>
        <div class="actions">
          <button class="btn gray" onclick="deleteBank(${index})">حذف</button>
          ${!b.isDefault ? `<button class="btn primary" onclick="setDefaultBank(${index})">تعيين كافتراضي</button>` : ""}
        </div>
      `;
      bankList.appendChild(div);
    });
  }

  window.deleteBank = function(index) {
    if (confirm("هل أنت متأكد من حذف هذا الحساب؟")) {
      user.banks.splice(index, 1);
      updateUserBanks();
      renderBanks();
    }
  }

  window.setDefaultBank = function(index) {
    user.banks.forEach((b, i) => {
      b.isDefault = (i === index);
    });
    updateUserBanks();
    renderBanks();
  }

  function updateUserBanks() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users = users.map(u => u.phone === user.phone ? user : u);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

});

// اختيار مزود الخدمة
function selectProvider(name, logo) {
  localStorage.setItem("selectedProvider", JSON.stringify({ name, logo }));
  window.location.href = "provider-login.html";
}
