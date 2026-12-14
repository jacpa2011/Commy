var ADRES = "https://txdbesnykzxmellavwuh.supabase.co"
var KEY = "sb_publishable_d6Cw3QxOoigovtql93d71w_wFabQCGR"
var FUNCTIE = ADRES + "/functions/v1/reviews"

// get approved reviews, newest first
function laad() {
  fetch(ADRES + "/rest/v1/reviews?select=naam,tekst,created_at&approved=eq.true&order=created_at.desc", {
    headers: { apikey: KEY }
  })
  .then(function(r) { return r.json() })
  .then(function(data) {
    if (!Array.isArray(data)) return
    for (var i = 0; i < data.length; i++) {
      var div = document.createElement("div")
      div.className = "rev"
      div.textContent = '"' + data[i].tekst + '"'
      var wie = document.createElement("span")
      wie.className = "wie"
      wie.textContent = "- " + (data[i].naam || "Anonymous comrade")
      div.appendChild(wie)
      document.getElementById("lijst").appendChild(div)
    }
  })
}

function stuur(e) {
  e.preventDefault()
  var naam = document.getElementById("naam").value.trim()
  var tekst = document.getElementById("tekst").value.trim()
  var bericht = document.getElementById("bericht")
  if (tekst == "") return

  // is bot, act like its send
  if (document.getElementById("website").value != "") {
    klaar()
    return
  }

  // the cloudflare check, no token = not done yet
  var token = ""
  if (window.turnstile) token = turnstile.getResponse()
  if (!token) {
    bericht.textContent = "Please wait for the check to finish, comrade."
    return
  }

  document.getElementById("knopstuur").disabled = true
  fetch(FUNCTIE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ naam: naam, tekst: tekst, token: token })
  })
  .then(function(r) {
    if (r.ok) klaar()
    else {
      bericht.textContent = "Something went wrong, try again later comrade."
      document.getElementById("knopstuur").disabled = false
      if (window.turnstile) turnstile.reset()
    }
  })
  .catch(function() {
    bericht.textContent = "Something went wrong, try again later comrade."
    document.getElementById("knopstuur").disabled = false
    if (window.turnstile) turnstile.reset()
  })
}

function klaar() {
  document.getElementById("form").style.display = "none"
  document.getElementById("bericht").textContent = "Thank you, comrade. Your review is waiting for approval."
}

laad()
