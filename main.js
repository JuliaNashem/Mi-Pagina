let boton = document.getElementById("boton");

boton.addEventListener('click', () => {
  let correcta = ["r3", "r7", "r10", "r16", "r19", "r22", "r27", "r29", "r35", "r40"]
  let nombre = document.getElementById("nom")
  let conta = 0;

  correcta.forEach(id => {
    let input = document.getElementById(id);
    if (input && input.checked) {
      conta++;
    }
  });

  
let resultados ={
    nombre: nombre.value,
    puntaje: conta,
  }

let ranking = JSON.parse(localStorage.getItem("ranking")) || []

ranking.push(resultados)
ranking.sort((a,b) => b.puntaje - a.puntaje)

localStorage.setItem("ranking",JSON.stringify(ranking))
localStorage.setItem("resultados", JSON.stringify(resultados));

console.log(localStorage.getItem("ranking"));

window.location.href = "resultado.html";

});