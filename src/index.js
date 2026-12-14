import "./styles.css";
import { PageLoad } from "./landing.js";
import { MenuPage } from "./tabs/menu.js";
import { AboutPage } from "./tabs/about.js";

const navButtons = document.querySelector(".nav-btns");
const mainPage = document.querySelector("#content");
const logo = document.querySelector(".rest-name");

// PageLoad();
AboutPage();

navButtons.addEventListener('click', (event) => {
    if (event.target.matches('#menu-btn')) {
        MenuPage();
    } 
    else if (event.target.matches('#about-btn')) {
        AboutPage();
    }
    else if (event.target.matches('#reserve-btn')) {
        mainPage.innerHTML = "Reservations Page";
    }
})

logo.addEventListener('click', () => {
    PageLoad();
});