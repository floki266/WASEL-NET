document.addEventListener("DOMContentLoaded", () => {

    // ===== تأثير الضغط على الأزرار =====
    document.querySelectorAll(".btn").forEach(btn => {
        btn.addEventListener("mousedown", () => {
            btn.style.transform = "scale(0.96)";
        });
        btn.addEventListener("mouseup", () => {
            btn.style.transform = "scale(1)";
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "scale(1)";
        });
    });

    // ===== السماح بالأرقام فقط في حقول الهاتف =====
    document.querySelectorAll("input[type='tel']").forEach(input => {
        input.addEventListener("input", () => {
            input.value = input.value.replace(/[^0-9]/g, "");
        });
    });

    // ==================================================
    // ================ إنشاء حساب ======================
    // ==================================================
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("registerName").value.trim();
            const phone = document
              .getElementById("registerPhone")
              .value.replace(/\s+/g, "");
            const password = document.getElementById("registerPassword").value.trim();

            if (!name || phone.length < 8 || password.length < 6) {
                alert("الرجاء إدخال اسم المستخدم ورقم هاتف صحيح وكلمة مرور قوية");
                return;
            }

            let users = JSON.parse(localStorage.getItem("users")) || [];

            if (users.some(u => u.phone === phone)) {
                alert("هذا الرقم مسجل مسبقًا");
                return;
            }

            const newUser = {
                name,
                phone,
                password,
                email: "",
                banks: [],
                subscription: null
            };

            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));

            alert("تم إنشاء الحساب بنجاح");
            window.location.href = "login.html";
        });
    }

    // ==================================================
    // ================= تسجيل الدخول ===================
    // ==================================================
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const phone = document.getElementById("loginPhone").value.trim();
            const password = document.getElementById("loginPassword").value.trim();

            let users = JSON.parse(localStorage.getItem("users")) || [];
            const user = users.find(
                u => u.phone === phone && u.password === password
            );

            if (!user) {
                alert("رقم الهاتف أو كلمة المرور غير صحيحة");
                return;
            }

            localStorage.setItem("currentUser", JSON.stringify(user));

            alert("تم تسجيل الدخول بنجاح");
            window.location.href = "home.html";
        });
    }

    // ==================================================
    // ================= نسيت كلمة المرور =================
    // ==================================================
    document.querySelectorAll(".forgot").forEach(el => {
        el.addEventListener("click", (e) => {
            e.preventDefault(); // منع الانتقال للرابط

            // طلب إدخال رقم الهاتف
            const phone = prompt("ادخل رقم هاتفك لتصلك رسالة إعادة تعيين كلمة المرور:");

            if (!phone) {
                alert("لم يتم إدخال رقم الهاتف");
                return;
            }

            // التحقق من وجود المستخدم بالرقم
            let users = JSON.parse(localStorage.getItem("users")) || [];
            const user = users.find(u => u.phone === phone.replace(/\s+/g, ""));

            if (!user) {
                alert("رقم الهاتف غير مسجل لدينا");
                return;
            }

            // إذا كان موجودًا
            alert("سيصلك رمز SMS لإعادة تعيين كلمة المرور");
        });
    });

});
