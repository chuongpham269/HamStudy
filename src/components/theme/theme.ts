export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

// Runs before first paint (inlined in <head>) so a saved dark theme never flashes light.
// No saved choice → follow the operating system.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;
