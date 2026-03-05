import { populate_selection_screen } from "/populate_selection_screen.js"

const ai_prompt = `Create a list of 20–30 charades words in the following format:

#[theme name]
word1
word2
word3
...

Guidelines:
Each word can be one or more words (e.g. “washing the car”, “ice cream truck”), but try to use only one word as far as possible.
Use only nouns, verbs, or short action phrases that can be acted out.
Avoid abstract ideas, emotions, or adjectives.
Keep the words fun, recognizable, and suitable for all audiences.
Avoid repeating similar ideas
Do not include explanations, numbering, or extra text outside the format.
Please search online if you need to.

If the user did not change the theme, please ask theme for a theme and generate the words.

Theme: #####`

export function setup_editor() {
  const initial_wordlist = localStorage.getItem("wordlist")

  const edit_field = document.getElementById("edit-field")
  edit_field.value = initial_wordlist

  const theme_selector = document.getElementById("theme-selector")
  const edit_page = document.getElementById("edit")
  const home_button = document.getElementById("edit-home-button")
  const ai_prompt_button = document.getElementById("ai-prompt-template")

  edit_field.addEventListener("change", () => {
    localStorage.setItem("wordlist", edit_field.value)
  })

  home_button.addEventListener("click", () => {
    populate_selection_screen()
    edit_page.style.display = "none"
    theme_selector.style.display = "flex"
  })

  const initial_ai_button_text = "ai prompt template"
  ai_prompt_button.innerHTML = initial_ai_button_text
  ai_prompt_button.addEventListener("click", () => {
    navigator.clipboard.writeText(ai_prompt)
    ai_prompt_button.innerHTML = "copied!"
    setTimeout(() => {
      ai_prompt_button.innerHTML = initial_ai_button_text
    }, 1000)
  })
}
