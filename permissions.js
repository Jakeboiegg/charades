export function request_permission() {
  const permission_splash = document.getElementById("splash")
  const permission_button = document.getElementById("permission-button")
  const warning_splash = document.getElementById("warning")
  const splash_wrapper = document.getElementById("splash-wrapper")

  if (typeof DeviceOrientationEvent.requestPermission === "function") { //ios device spotted
    splash_wrapper.style.display = "flex"
    permission_splash.style.display = "flex"

    permission_button.addEventListener("click", () => {
      DeviceOrientationEvent.requestPermission().then(result => {
        permission_splash.style.display = "none"
        if (result === "granted") {
          splash_wrapper.style.display = "none"
        } else { // permission denied 
          warning_splash.style.display = "flex"
        }
      })
    })
  }
}
