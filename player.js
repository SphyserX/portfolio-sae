// verifie que le serveur PeerTube repond, sinon affiche mon lecteur
const frame = document.getElementById("iut-video");

// mon lecteur est le dernier recours : on laisse 10 secondes au serveur
// (AbortController marche aussi sur les navigateurs plus anciens)
const controller = new AbortController();
setTimeout(() => controller.abort(), 10000);

fetch(frame.dataset.check, { signal: controller.signal })
  .then((response) => {
    // erreur 404, 500... : la video n'est pas disponible
    if (!response.ok) {
      throw new Error("video unavailable");
    }
  })
  .catch(() => {
    frame.src = "player.html";
  });
