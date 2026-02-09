const starsContainer = document.querySelector(".stars");


for (let i = 0; i < 100; i++) {
    let star = document.createElement("div");
    star.className = "star";

    const size = Math.random() * 3 + 2;
    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = "-20px";
    star.style.position = "fixed";
    star.style.fontSize = (Math.random()*10+14)

    star.style.animationDuration = (Math.random() * 10 + 8) + "s";
    star.style.animationDelay = Math.random() * 5 + "s";
    star.style.opacity = Math.random();

    starsContainer.appendChild(star);
} 