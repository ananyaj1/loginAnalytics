const loginPage = (() => {
  
  const DOM = {
    form: document.getElementById("loginForm"),
    email: document.getElementById("userEmail"),
    password: document.getElementById("userPassword"),
    signup: document.getElementById("signupRoute"),
  };

  const ACTION = {
    submit: "submit",
    click: "click"
  };
  
  const ROUTE = {
    login: "/loginUser", 
    signup: "/signup",
  };
  
  const _addListeners = () => {
    if (!DOM.form) return;

    // Login User
    DOM.form.addEventListener(ACTION.submit, async (e) => {
      e.preventDefault();

      const payload = {
        email: DOM.email.value,
        password: DOM.password.value
      };

      try {
        const res = await fetch(ROUTE.login, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        alert(data.message || data.error);
      } catch (err) {
        console.error("Login error:", err);
      }
    });

    // Navigate to signup page
    DOM.signup.addEventListener(ACTION.click, async (e) => {
      e.preventDefault();
      window.location.href = ROUTE.signup;
    });
  };

  // public init method
  const init = () => {
    _addListeners();
  };

  return { init };
})();

// run when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  loginPage.init();
});