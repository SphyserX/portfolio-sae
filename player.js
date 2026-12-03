// verifie que le serveur PeerTube repond, sinon affiche mon lecteur
const frame = document.getElementById("iut-video");

// pas de reponse au bout de 4 secondes = serveur indisponible
fetch(frame.dataset.check, { signal: AbortSignal.timeout(4000) })
  .then((response) => {
    // erreur 404, 500... : la video n'est pas disponible
    if (!response.ok) {
      throw new Error("video unavailable");
    }
  })
  .catch(() => {
    frame.src = "player.html";
  });
