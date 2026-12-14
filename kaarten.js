var nu = 1
var max = 29

function kijk(n) {
  nu = n
  document.getElementById("grootkaart").src = "img/kaarten/kaart" + nu + ".jpg"
  document.getElementById("groot").style.display = "flex"
}

function dicht() {
  document.getElementById("groot").style.display = "none"
}

// next or back, at end go to begin
function ander(x, e) {
  e.stopPropagation()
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
