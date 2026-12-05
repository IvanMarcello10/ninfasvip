// ==== CONFIGURAÇÃO ====
// Coloque aqui os dados do grupo/canal que você quer simular.
const CONFIG = {
  // Link de convite (join) — leva pro app/site do Telegram
  inviteLink: "https://t.me/+kexjiBmcfUBmZmU5",

  // Link público de visualização (preview sem entrar)
  // Só funciona se o canal for PÚBLICO. Formato: https://t.me/s/<username>
  // Para canais privados com link de convite (+hash), não existe preview público.
  previewLink: "https://t.me/s/SEU_USERNAME_AQUI",

  title: "𝗡𝗶𝗻𝗳𝗲𝘁𝗶𝗻𝗵𝗮𝘀 𝗖𝗟𝗨𝗕 🍑🤩",
  subscribers: "88 833 subscribers",
  photo: "https://placehold.co/320x320/6ba587/ffffff?text=GROUP",
};

// Preenche os campos
document.getElementById("groupTitle").textContent = CONFIG.title;
document.getElementById("groupNameStrong").textContent = CONFIG.title;
document.getElementById("groupSubs").textContent = CONFIG.subscribers;
document.getElementById("groupPhoto").src = CONFIG.photo;

document.getElementById("joinBtn").href = CONFIG.inviteLink;
document.getElementById("viewBtn").href = CONFIG.previewLink;

// Se o previewLink estiver vazio, esconde o botão
if (!CONFIG.previewLink) {
  document.getElementById("viewBtn").style.display = "none";
}s