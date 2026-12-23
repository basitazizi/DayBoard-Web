/** The site opens in white. A visitor who picks black has that choice kept in their own browser under this key. */
export const THEME_KEY = "theme";

/** Runs before the page is painted, so a saved black theme never flashes white. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
