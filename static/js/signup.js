const signupPage = (() => {
  
  const DOM = {
    form: document.getElementById("signupForm"),
    name: document.getElementById("userName"),
    email: document.getElementById("userEmail"),
    password: document.getElementById("userPassword")
  };

  const ACTION = {
    submit: "submit"
  };
  
  const ROUTE = {
    signup: "/createUser"
  };
  
  const _addListeners = () => {
    if (!DOM.form) return;

    DOM.form.addEventListener(ACTION.submit, async (e) => {
      e.preventDefault();

      const payload = {
        name: DOM.name.value,
        email: DOM.email.value,
        password: DOM.password.value
      };

      try {
        const res = await fetch(ROUTE.signup, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        alert(data.message || data.error);
      } catch (err) {
        console.error("Signup error:", err);
      }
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
  signupPage.init();
});