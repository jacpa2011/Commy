var pag = 1
var max = 10

// go page +1 or -1, not more then max
function ga(x) {
  pag = pag + x
  if (pag < 1) pag = 1
  if (pag > max) pag = max
  document.getElementById("pagina").src = "img/regels" + pag + ".png"
  document.getElementById("pagina").alt = "Commy rulebook page " + pag
  knoppen()
}

function knoppen() {
  document.getElementById("terug").disabled = pag == 1
  document.getElementById("verder").disabled = pag == max
}

knoppen()
