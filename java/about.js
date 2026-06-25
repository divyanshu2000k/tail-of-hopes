// Fade-in animation for paragraphs

window.addEventListener("load", () => {

    const elements = document.querySelectorAll("h1, p");

    elements.forEach((element, index) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = "all 0.8s ease";

        setTimeout(() => {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }, index * 250);
    });
});


// Header color effect while scrolling

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 40){
        header.style.background = "#cfe0d1";
        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.12)";
    }

    else{
        header.style.background = "#dbe9dc";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.08)";
    }
});