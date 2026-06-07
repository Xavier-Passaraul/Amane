document.addEventListener("DOMContentLoaded", () => {

  const footerContainer = document.getElementById("footer-placeholder");

  // Si no existe el contenedor, no hace nada
  if(!footerContainer) return;

  fetch("./footer.html")
    .then(res => {
      if(!res.ok) throw new Error("No se pudo cargar el footer");
      return res.text();
    })
    .then(data => {
      footerContainer.innerHTML = data;

      // Año automático
      const year = document.getElementById("year");
      if(year){
        year.textContent = new Date().getFullYear();
      }
    })
    .catch(err => console.error("Error footer:", err));

});