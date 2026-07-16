function aboutLoad(){
    const content = document.querySelector("#content");
    const about = document.createElement("div");
    about.classList.add("about");
    const h = document.createElement("h1");
    h.textContent = "About us!";
    const p = document.createElement("p");
    p.textContent = "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum excepturi aliquam, id impedit quae placeat, nam qui exercitationem sit deserunt amet fuga mollitia nesciunt vero ipsam, quibusdam odit! Accusamus, explicabo?";
    about.appendChild(h);
    about.appendChild(p);
    content.appendChild(about);
}

export {aboutLoad};