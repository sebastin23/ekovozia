/* Ekovozia ya no tiene cuentas. Este archivo se deja vacío a propósito para que una copia antigua
   de la web que aún lo cargue no muestre la ventana de crear cuenta. Puedes borrarlo cuando
   la web ya no lo pida (comprueba que https://ekovozia.pages.dev/account.js dé error 404). */
(function () {
  "use strict";
  try { localStorage.removeItem("ekv-account"); sessionStorage.removeItem("ekv-acc-skip"); } catch (e) {}
  window.EkoAccount = { token: function () { return ""; }, user: function () { return ""; } };
})();
