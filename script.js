const glass = document.querySelector("#magnifying-glass")
const desk = document.querySelector("#desk")
const items = document.querySelectorAll(".desk-items");
const panel = document.querySelector("#memory-panel");
const close = document.querySelector("#close-panel");

//my memory objects
const memories = {
    photograph: {
        title: "My absolute peak college trip",
        description: "I went on a tour with my college mates."
    },
    envelope: {
        title: "Love Letter",
        description: "She said she loved me just as much."
    },
    "pocket-watch": {
        title: "Mah ROLEXX",
        description: "Wish I had it."
    },
    "case-folder": {
        title: "My github projects",
        description: "This is something I hold very dear to me."
    },
    "ticket": {
        title: "Comee INNN",
        description: "Tickets to my mind. ( but u're already in.)"
    }


};

let lastItem = null;
 let x = 0;
 let y =0;

 document.onkeydown = function(event) {
    if (event.key.startsWith("Arrow")) {
    event.preventDefault();
}
    switch(event.key) {
        case "ArrowLeft":
            x -= 10;
            break;
        case "ArrowRight":
            x += 10;
            break;
        case "ArrowUp":
            y -= 10;
            break;
        case "ArrowDown":
            y += 10;
            break;
    }

    if (x < 0) {
    x = 0;
    }
    if (y < 0) {
        y = 0;
    }
    if (x > desk.clientWidth - glass.offsetWidth) {
    x = desk.clientWidth - glass.offsetWidth;
    }

    if (y > desk.clientHeight - glass.offsetHeight) {
        y = desk.clientHeight - glass.offsetHeight;
    }
    glass.style.transform = `translate(${x}px, ${y}px)`;
    checkOverlap();
 }
close.addEventListener("click", function() {
    panel.hidden = true;
});

let discovered = [];

function checkOverlap() {
    const glassRect = glass.getBoundingClientRect();
    let found = null;

    items.forEach(function(item) {
        const rect = item.getBoundingClientRect();

        if (
            glassRect.left < rect.right &&
            glassRect.right > rect.left &&
            glassRect.top < rect.bottom &&
            glassRect.bottom > rect.top
        ) {
            found = item.id;
        }
    });

    if (found && found !== lastItem && memories[found]) {
        panel.querySelector("h2").textContent = memories[found].title;
        panel.querySelector("p").textContent = memories[found].description;
        panel.hidden = false;
        if (!discovered.includes(found)) {
            discovered.push(found);
            document.querySelector("#progress").textContent =
            "Cases solved: " + discovered.length + "/5";
    }
    }

    lastItem = found;
}