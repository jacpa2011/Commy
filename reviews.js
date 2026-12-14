var ADRES = "https://txdbesnykzxmellavwuh.supabase.co"
var KEY = "sb_publishable_d6Cw3QxOoigovtql93d71w_wFabQCGR"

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

  document.getElementById("knopstuur").disabled = true
  fetch(ADRES + "/rest/v1/reviews", {
    method: "POST",
    headers: {
      apikey: KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify({ naam: naam == "" ? null : naam, tekst: tekst })
  })
  .then(function(r) {
    if (r.ok) klaar()
    else {
      bericht.textContent = "Something went wrong, try again later comrade."
      document.getElementById("knopstuur").disabled = false
    }
  })
  .catch(function() {
    bericht.textContent = "Something went wrong, try again later comrade."
    document.getElementById("knopstuur").disabled = false
  })
}

function klaar() {
  document.getElementById("form").style.display = "none"
  document.getElementById("bericht").textContent = "Thank you, comrade. Your review is waiting for approval."
}

laad()
