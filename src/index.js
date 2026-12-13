import "./styles.css";
import { PageLoad } from "./landing.js";

const navButtons = document.querySelector(".nav-btns");
const mainPage = document.querySelector("#content");
const logo = document.querySelector(".rest-name");

PageLoad();

navButtons.addEventListener('click', (event) => {
    if (event.target.matches('#menu-btn')) {
        mainPage.innerHTML = "Menu Page";
    } 
    else if (event.target.matches('#about-btn')) {
        mainPage.innerHTML = "About Page";
    }
    else if (event.target.matches('#reserve-btn')) {
        mainPage.innerHTML = "Reservations Page";
    }
})

logo.addEventListener('click', () => {
    PageLoad();
});