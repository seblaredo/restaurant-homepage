
function menuLoad(){
    const content = document.querySelector("#content");
    const menu = document.createElement("div");
    menu.classList.add("menu");
    const textElements = [];

    for (let i = 0; i<15; i++){
        textElements.push(document.createElement("p"));
    }
    textElements[0].textContent = "Menu item 1";
    textElements[1].textContent = "Description of menu item";
    textElements[2].textContent = "10.99";
    textElements[3].textContent = "Menu item 2";
    textElements[4].textContent = "Description of menu item";
    textElements[5].textContent = "9.99";
    textElements[6].textContent = "Menu item 3";
    textElements[7].textContent = "Description of menu item";
    textElements[8].textContent = "11.99";
    textElements[9].textContent = "Menu item 4";
    textElements[10].textContent = "Description of menu item";
    textElements[11].textContent = "8.99";
    textElements[12].textContent = "Menu item 5";
    textElements[13].textContent = "Description of menu item";
    textElements[14].textContent = "79.99";
    for (const text of textElements){
        menu.appendChild(text);
    }
    content.appendChild(menu);
}

export {menuLoad};
