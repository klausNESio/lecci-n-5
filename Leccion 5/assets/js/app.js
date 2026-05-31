document.addEventListener("DOMContentLoaded", () => {
  const botonIrArriba = document.getElementById("boton-ir-arriba");

  botonIrArriba.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  });
});
