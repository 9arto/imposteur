/* Imposteur — PETITES ANIMATIONS : elles sont dans css/style.css (transform et opacity seulement).
   Tout est coupé si le téléphone demande « Réduire les animations ». */
window.App = window.App || {};

App.motion = {
  reduced() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } },

  /* Petite vibration iPhone (astuce de l'interrupteur iOS 18+, sans garantie) ; Android : vibrate. */
  haptic() {
    try {
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // écran jamais touché : le navigateur refuserait
      if (navigator.vibrate) { navigator.vibrate(12); return; }
      const label = document.createElement('label'), input = document.createElement('input');
      input.type = 'checkbox'; input.setAttribute('switch', '');
      label.appendChild(input); label.hidden = true;
      document.body.appendChild(label); label.click(); label.remove();
    } catch (e) { /* rien */ }
  }
};
