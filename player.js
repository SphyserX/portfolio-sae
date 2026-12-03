// verifie que le serveur PeerTube repond, sinon affiche mon lecteur
const frame = document.getElementById("iut-video");

// pas de reponse au bout de 4 secondes = serveur indisponible
// (AbortController marche aussi sur les navigateurs plus anciens)
const controller = new AbortController();
setTimeout(() => controller.abort(), 4000);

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
