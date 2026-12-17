(() => {
  const params = new URLSearchParams(location.search);
  const token = params.get("token") || "";
  const action = params.get("action") || "";
  const confirm = document.querySelector("#confirm");
  const cancel = document.querySelector("#cancel");
  const explain = document.querySelector("#explain");
  const status = document.querySelector("#status");
  const valid = /^[a-f0-9]{64}$/.test(token) && ["approve","reject"].includes(action);
  explain.textContent = action === "approve"
    ? "Tu vas autoriser ce mot. Il sera alors visible dans le répertoire."
    : "Tu vas refuser cette proposition. Elle sera supprimée.";
  confirm.textContent = action === "approve" ? "Autoriser le mot" : "Refuser la proposition";
  if (!valid) {
    confirm.disabled = true;
    status.textContent = "Lien invalide ou incomplet.";
    status.classList.add("error");
  }
  cancel.addEventListener("click", () => { location.href = "/"; });
  confirm.addEventListener("click", async () => {
    confirm.disabled = true;
    cancel.disabled = true;
    status.textContent = "Traitement en cours…";
    try {
      const response = await fetch("https://okevhmzimpnwbxlcmeve.supabase.co/functions/v1/vocabulaire-moderation", {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": "sb_publishable_qcjP0tVFFg0zsKYs1r6jDg_w38gtiVy" },
        body: JSON.stringify({ action: "moderate", token, decision: action })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "La validation a échoué.");
      status.textContent = result.message;
      explain.textContent = "Tu peux fermer cette page.";
      confirm.hidden = true;
      cancel.textContent = "Retour au répertoire";
    } catch (error) {
      status.textContent = error.message || "Une erreur est survenue.";
      status.classList.add("error");
      confirm.disabled = false;
      cancel.disabled = false;
    }
  });
})();