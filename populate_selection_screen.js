import { parseWordlist } from "/parser.js";
import { play_game } from "/game.js";
import { setup_editor } from "/edit.js"

export function populate_selection_screen() {

  const text_wordlist = localStorage.getItem("wordlist")
  const wordlist = parseWordlist(text_wordlist)

  let themes = Object.keys(wordlist)

  const theme_selector = document.getElementById("theme-selector")

  // remove existing themes and edit button (if any)
  let to_remove = Array.from(theme_selector.querySelectorAll(".theme"));
  if (document.getElementById("edit-button")) to_remove.push(document.getElementById("edit-button"));
  to_remove.forEach(el => el.remove());
  
  for (const theme of themes) {
    // construct the element
    let theme_element = document.createElement("div")
    theme_element.className = "theme"
    let anchor_tag = document.createElement("p") // not anchor anymore lol
    anchor_tag.innerText = theme
    anchor_tag.style.fontSize = "45px"
    anchor_tag.style.color = "#908caa"
    theme_element.appendChild(anchor_tag)

    theme_element.addEventListener("click", () => {
      play_game(theme)
    })

    // append to theme_selector
    theme_selector.appendChild(theme_element)
  }

  const edit_button = document.createElement("button")
  edit_button.innerText = "edit"
  edit_button.id = "edit-button"
  theme_selector.appendChild(edit_button)

  edit_button.addEventListener("click", () => {
    const edit_page = document.getElementById("edit")
    theme_selector.style.display = "none"
    edit_page.style.display = "flex"
  })

  setup_editor()
}
