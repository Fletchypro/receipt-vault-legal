(() => {
  const form = document.getElementById("delete-account-form");
  const success = document.getElementById("delete-success");
  const errorEl = document.getElementById("delete-error");
  const submitBtn = document.getElementById("delete-submit");
  const confirmText = document.getElementById("confirm-text");
  const confirmPermanent = document.getElementById("confirm-permanent");

  if (!form || !success || !errorEl || !submitBtn) return;

  const params = new URLSearchParams(window.location.search);
  if (params.get("submitted") === "1") {
    form.hidden = true;
    success.hidden = false;
  }

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = !message;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showError("");

    const email = String(new FormData(form).get("email") || "").trim();
    const typed = String(confirmText?.value || "").trim();

    if (!email) {
      showError("Enter the email associated with your account.");
      return;
    }

    if (!confirmPermanent?.checked) {
      showError("Confirm that you want permanent account deletion.");
      return;
    }

    if (typed !== "DELETE") {
      showError('Type DELETE in all caps to confirm.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting…";

    try {
      const body = new FormData(form);
      body.set("request_type", "permanent_account_deletion");
      body.set("product", "Receipt Vault");
      body.set("requested_at", new Date().toISOString());

      const response = await fetch(form.action, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      history.replaceState({}, "", "delete-account.html?submitted=1");
    } catch (_error) {
      showError(
        "We could not submit your request automatically. Please try again in a moment, or open Support and use the Delete Account link after refreshing this page."
      );
      submitBtn.disabled = false;
      submitBtn.textContent = "Permanently delete my account";
    }
  });
})();
