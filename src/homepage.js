
function homePageLoad(){
    const cont = document.querySelector("#content");
    const content = document.createElement("div");
    content.classList.add("home");

    const title = document.createElement("h1");
    title.textContent = "Generic Restaurant";
    content.appendChild(title);

    const image = document.createElement("div");
    image.classList.add("image");
    content.appendChild(image);

    const desc = document.createElement("p");
    desc.classList.add("desc");
    desc.textContent = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem quisquam veniam reprehenderit itaque earum consequatur unde atque expedita error illo, nam harum quae sed, repellat accusantium libero ipsam distinctio minima.";
    content.appendChild(desc);

    const hours = document.createElement("div");
    hours.classList.add("hours");
    const pOne = document.createElement("p");
    pOne.textContent = "Hours of operation:";
    const pTwo = document.createElement("p");
    pTwo.textContent = "Monday - Friday: 8am - 8pm";
    const pThree = document.createElement("p");
    pThree.textContent = "Closed on weekends";
    hours.appendChild(pOne);
    hours.appendChild(pTwo);
    hours.appendChild(pThree);
    content.appendChild(hours);
    cont.appendChild(content);
}

export {homePageLoad};