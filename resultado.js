const datos = localStorage.getItem("resultados")
if(datos){
    const resultado = JSON.parse(datos)
    document.querySelector("span").textContent = `${resultado.puntaje}/10`
    document.querySelector("i").textContent = `Jugador: ${resultado.nombre}`
}
const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
const cuerpo = document.querySelector("#tablaranking tbody");

ranking.forEach((jugador, index) => {
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${index + 1}</td>
    <td>${jugador.nombre}</td>
    <td>${jugador.puntaje}/10</td>
  `;
  cuerpo.appendChild(fila);
});


let boton2 = document.getElementById("borrar");
boton2.addEventListener("click",()=>{localStorage.clear()})