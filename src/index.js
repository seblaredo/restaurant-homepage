import "./styles.css";
import { homePageLoad } from "./homepage.js";
import { menuLoad } from "./menu.js";
import { aboutLoad } from "./about.js";

console.log("running!");
homePageLoad();
//menuLoad();
//aboutLoad();

const content = document.querySelector("#content");
const homeButton = document.querySelector("#home");
const menuButton = document.querySelector("#menu");
const aboutButton = document.querySelector("#about");

homeButton.addEventListener('click', (e)=>{
    content.replaceChildren();
    homePageLoad();
});

menuButton.addEventListener('click', ()=>{
    content.replaceChildren();
    menuLoad();
});

aboutButton.addEventListener('click', ()=>{
    content.replaceChildren();
    aboutLoad();
});