import { request_permission } from "/permissions.js";
import { registerServiceWorker } from "/add_service_worker.js"
import { populate_selection_screen } from "/populate_selection_screen.js";
import { init_wordlist } from "/parser.js";

// page loaded
registerServiceWorker()

request_permission() // shows popup if neccessary

init_wordlist() // setup initial wordlist if none found

populate_selection_screen()
