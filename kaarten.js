var rolMax = 30
var gebMax = 25
var set = "rol"
var nu = 0

// switch subtab
function toon(welk) {
  set = welk
  document.getElementById("rolgrid").style.display = welk == "rol" ? "grid" : "none"
  document.getElementById("gebgrid").style.display = welk == "geb" ? "grid" : "none"
  document.getElementById("subrol").className = welk == "rol" ? "subtab aan" : "subtab"
  document.getElementById("subgeb").className = welk == "geb" ? "subtab aan" : "subtab"
}

function pad(n) {
  return set == "rol" ? "img/kaarten/kaart" + n + ".jpg" : "img/kaarten/event" + n + ".jpg"
}

function kijk(n) {
  nu = n
  document.getElementById("grootkaart").src = pad(nu)
  document.getElementById("groot").style.display = "flex"
}

function dicht() {
  document.getElementById("groot").style.display = "none"
}

// next or back, stay in the same set
function ander(x, e) {
  e.stopPropagation()
  var max = set == "rol" ? rolMax : gebMax
  nu = nu + x
  if (nu < 1) nu = max
  if (nu > max) nu = 1
  kijk(nu)
}

document.onkeydown = function(e) {
  if (document.getElementById("groot").style.display != "flex") return
  if (e.key == "Escape") dicht()
  if (e.key == "ArrowLeft") ander(-1, e)
  if (e.key == "ArrowRight") ander(1, e)
}
