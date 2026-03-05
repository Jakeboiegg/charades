import { parseWordlist } from "/parser.js"

let game_running = false
let handle_orientation = null
let word_results = {}

export function play_game(theme) {
  game_running = true
  word_results = {}

  switch_to_game_div(theme)
  start_timer()
  start_word_switcher(theme)
}

function switch_to_game_div(theme) {
  const theme_selector_div = document.getElementById("theme-selector")
  const game_div = document.getElementById("game")
  const game_theme_element = document.getElementById("game-theme")

  theme_selector_div.style.display = "none"
  game_div.style.display = "flex"
  game_theme_element.innerText = theme
}

function start_timer() {
  const timer_element = document.getElementById("timer")
  let time_remaining = 5 // initial time (in seconds)
  timer_element.innerHTML = time_remaining

  const countdown = setInterval(updateCountdown, 1000) // every 1 second
  function updateCountdown() {
    time_remaining--

    if (!game_running) {
      clearInterval(countdown)
    }

    if (time_remaining >= 0) {
      timer_element.innerHTML = time_remaining
    } else {
      clearInterval(countdown)
      if (game_running){
        game_running = false
        end() // show end screen
      }
    }
  }
}

function start_word_switcher(theme) {
  const body = document.body
  const word_element = document.getElementById("word")

  const text_wordlist = localStorage.getItem("wordlist")
  const wordlist = parseWordlist(text_wordlist)

  let words = wordlist[theme]
  shuffle(words)
  
  let word_index = 0
  word_element.innerText = words[word_index]

  let previous_result = "nothing"
  
  if (handle_orientation) {
    window.removeEventListener("deviceorientation", handle_orientation)
  }

  handle_orientation = (event) => {
    if (game_running) {
      const result = get_orientation_result(event)

      // change background
      if (result === "nothing") {
        body.style.background = "#232136"
      } else if (result === "skip") {
        body.style.background = "#eb6f92"
      } else if (result === "correct") {
        body.style.background = "#3e8fb0"
      }

      // append words to word_results
      if (previous_result === "skip" && result === "nothing") {
        word_results[words[word_index]] = "skip"
      } else if (previous_result === "correct" && result === "nothing") {
        word_results[words[word_index]] = "correct"
      }

      // switch words 
      if ((previous_result === "skip" || previous_result === "correct") && result === "nothing") {
        word_index++;
        if (word_index < words.length) {
          word_element.innerText = words[word_index]
        } else {
          game_running = false
          end()
        }
      }

      previous_result = result
    }
  }
  window.addEventListener("deviceorientation", handle_orientation)
}

function end() {
  const theme_selector_div = document.getElementById("theme-selector")
  const game_div = document.getElementById("game")
  const end_div = document.getElementById("end")

  const results_div = document.getElementById("results")
  const home_button = document.getElementById("home-button")

  // append last word
  if (word_index < words.length) {
    word_results[words[word_index]] = "skip"
  }

  // switch to end screen
  game_div.style.display = "none"
  end_div.style.display = "flex"
  document.body.style.background = "#232136"

  home_button.addEventListener("click", () => {
    end_div.style.display = "none"
    theme_selector_div.style.display = "flex"
  })

  // remove previous results
  results_div.querySelectorAll(".result_word").forEach(word_element => {
    word_element.remove()
  })

  for (const word in word_results) {
    const p = document.createElement("p")
    p.innerText = word
    p.className = "result_word"
    if (word_results[word] === "skip") {
      p.style.color = "#908caa"
    } else { // correct
      p.style.color = "#9ccfd8"
    }
    results_div.appendChild(p)
  }

}

// utils
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function get_orientation_result(event) {
  const gamma = event.gamma + 90

  // up is pass, down is correct
  if (screen.orientation.type === "landscape-primary") {
    if (90 < gamma && gamma < 135) {
      return "correct"
    } else if (45 < gamma && gamma <= 90) {
      return "skip"
    } else if ((135 <= gamma && gamma <= 180) || (0 <= gamma && gamma <= 45)) {
      return "nothing"
    }
  } else if (screen.orientation.type === "landscape-secondary") {
    if (90 < gamma && gamma < 135) {
      return "skip"
    } else if (45 < gamma && gamma <= 90) {
      return "correct"
    } else if ((135 <= gamma && gamma <= 180) || (0 <= gamma && gamma <= 45)) {
      return "nothing"
    }
  } else {
    return "nothing"
  }
}

