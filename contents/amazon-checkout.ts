import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: [
    "*://www.amazon.com/gp/buy/*",
    "*://www.amazon.com/*/buy/*",
    "*://www.amazon.com/gp/cart/*",
    "*://www.amazon.com/cart/*",
    "*://www.amazon.com/*progress-tracker*"
  ]
}

;(function () {
  console.log("[Loophole] content script loaded:", location.href)

  const show = () => {
    if (document.getElementById("loophole-banner")) return

    const banner = document.createElement("div")
    banner.id = "loophole-banner"
    banner.textContent = "💰 Hey! You could save this instead."
    banner.style.position = "fixed"
    banner.style.top = "0"
    banner.style.left = "0"
    banner.style.width = "100%"
    banner.style.background = "yellow"
    banner.style.padding = "10px"
    banner.style.fontSize = "18px"
    banner.style.textAlign = "center"
    banner.style.zIndex = "999999"

    document.body.appendChild(banner)
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    show()
  } else {
    document.addEventListener("DOMContentLoaded", show)
  }
})()


