let homeScore = 0;
let homeScoreEl = document.getElementById("home-score")

function addHomeOne() {
  homeScore += 1;
  homeScoreEl.textContent = homeScore
  console.log (homeScore)
}

function addHomeTwo() {
  homeScore += 2;
  homeScoreEl.textContent = homeScore
  console.log (homeScore)
}

function addHomeThree() {
  homeScore += 3;
  homeScoreEl.textContent = homeScore
  console.log (homeScore)
}

let guestScore = 0;
let guestScoreEl = document.getElementById("guest-score")

function addGuestOne() {
  guestScore += 1;
  guestScoreEl.textContent = guestScore
  console.log (guestScore)
}

function addGuestTwo() {
  guestScore += 2;
  guestScoreEl.textContent = guestScore
  console.log (guestScore)
}

function addGuestThree() {
  guestScore += 3;
  guestScoreEl.textContent = guestScore
  console.log (guestScore)
}