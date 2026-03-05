function permission() {
  // apple needs to request for permisson ahhhh
  
  if (typeof DeviceOrientationEvent.requestPermission === "undefined") {
    return Promise.resolve()
  } else {  
    return DeviceOrientationEvent.requestPermission()
  }
}

function handleOrientation(event) {
  const gamma = event.gamma + 90
  const gamma_display = document.getElementById("gamma")

  const background = document.body

  gamma_display.innerText = Math.round(gamma)

  // up is pass, down is correct
  if (portrait_lanscape_state === "landscape-primary") {
    if (90 < gamma && gamma < 135) {
      background.style.backgroundColor = "green"
    } else if (45 < gamma && gamma <= 90) {
      background.style.backgroundColor = "red"
    } else if ((135 <= gamma && gamma <= 180) || (0 <= gamma && gamma <= 45)) {
      background.style.backgroundColor = "white"
    }
  } else if (portrait_lanscape_state === "landscape-secondary") {
    if (90 < gamma && gamma < 135) {
      background.style.backgroundColor = "red"
    } else if (45 < gamma && gamma <= 90) {
      background.style.backgroundColor = "green"
    } else if ((135 <= gamma && gamma <= 180) || (0 <= gamma && gamma <= 45)) {
      background.style.backgroundColor = "white"
    }
  } else {
    background.style.backgroundColor = "white"
  }
}

async function fetchWordlist(filename) {
  const f = await fetch(filename)
  const text = await f.text()
  const words = text.split("\n")
  return words.filter((word) => word !== "")
}

// start
const button = document.getElementById("button")
const output = document.getElementById("output")

let portrait_lanscape_state = screen.orientation.type

fetchWordlist("wordlists/wordlist.txt")
  .then(words => {
    console.log(words)
    output.innerText = words
  })

// event listeners
screen.orientation.addEventListener("change", (event) => {
  portrait_lanscape_state = screen.orientation.type
  // output.innerText = portrait_lanscape_state
});

let orientation_listener_attempted = false
button.addEventListener("click", () => {
  permission().then(() => {
    // add orientation thing
    if (orientation_listener_attempted === false) {
      window.addEventListener("deviceorientation", handleOrientation)
      orientation_listener_attempted = true
    }
  })
})
