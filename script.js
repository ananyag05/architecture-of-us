
// =====================================
// 1. ARCHITECTURAL DRAWING ANIMATION
// =====================================

const wallPaths = document.querySelectorAll(".walls path");

wallPaths.forEach((path, index) => {
    const length = path.getTotalLength();

    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;

    path.style.animation =
        `draw-line 1.8s ease forwards ${index * 0.2}s`;
});


// =====================================
// 2. ROOM CONTENT
// =====================================


const rooms = {

    
entrance: {
    number: "SPACE 01 / THE FIRST DATE",
    title: "Where It Started.",
    description:
        "Our first date at Aduwa Coffee. I still think those coffees were almost too pretty to drink. It was such a simple little date, but I remember how nice it felt sitting there with you. Funny how a couple of coffees can end up meaning so much.",
    caption: "OUR FIRST COFFEES TOGETHER.",
    image: "assets/entrance.jpg"
},

living: {
    number: "SPACE 02 / OUR SECOND DATE",
    title: "A Little Piece of Patan.",
    description:
        "Roaming around Patan together, making our own little Judy and Nick figurines for each other. I don't know what I love more — the fact that we made them for each other or that we now have these tiny little versions of us taking home a memory of that day.",
    caption: "JUDY, NICK AND US.",
    image: "assets/living.jpg"
},


    library: {
        number: "SPACE 03 / MY FAVOURITE",
        title: "My Favourite Picture.",
        description:
            "I don't think you realise how much I love this picture of you. I could look at it a hundred times and still stop to admire it. There's just something about this picture that makes me smile every single time.",
        caption: "I NEVER GET TIRED OF THIS ONE.",
        image: "assets/library.jpg"
    },

    window: {
        number: "SPACE 04 / A LITTLE REMINDER",
        title: "A Little Piece of You.",
        description:
            "There's a picture of you that I carry around in my wallet. It's a small thing, really, but I like having a little reminder of you with me. Especially on days when I can't be with you.",
        caption: "ALWAYS CLOSE, EVEN FROM FAR AWAY.",
        image: "assets/window.jpg"
    },

    terrace: {
        number: "SPACE 05 / THE FUTURE",
        title: "To Be Continued.",
        description:
            "We've only been doing this for six months, and there's still so much we haven't done together. More dates, more places, more pictures and more memories. I can't wait for all of it.",
        caption: "THERE'S STILL SO MUCH AHEAD.",
        image: null
    }

};



// =====================================
// 3. PREPARE THE MEMORY IMAGE
// =====================================

const experience = document.getElementById("room-experience");

const memoryFrame = document.querySelector(".memory-frame");
const memoryPlaceholder = document.querySelector(".memory-placeholder");

// Create an image element inside the existing memory frame
const memoryImage = document.createElement("img");

memoryImage.className = "memory-image";
memoryImage.alt = "A memory from our story";

memoryFrame.insertBefore(memoryImage, memoryPlaceholder);


// =====================================
// 4. OPEN A ROOM
// =====================================

document.querySelectorAll(".room").forEach(room => {

    room.addEventListener("click", () => {

        const selected = rooms[room.dataset.room];

        document.getElementById("experience-number").textContent =
            selected.number;

        document.getElementById("experience-title").textContent =
            selected.title;

        document.getElementById("experience-description").textContent =
            selected.description;

        document.getElementById("memory-caption").textContent =
            selected.caption;

        // Display photograph if one exists
        if (selected.image) {

            memoryImage.style.display = "block";
            memoryPlaceholder.style.display = "none";

            memoryImage.src = selected.image;

            // If the photograph cannot be found, show placeholder
            memoryImage.onerror = () => {
                memoryImage.style.display = "none";
                memoryPlaceholder.style.display = "grid";
                console.error("Could not load image:", selected.image);
            };

        } else {

            // Terrace has no photograph yet
            memoryImage.style.display = "none";
            memoryImage.removeAttribute("src");

            memoryPlaceholder.style.display = "grid";
        }

        experience.classList.add("active");

    });

});


// =====================================
// 5. RETURN TO FLOOR PLAN
// =====================================

document.getElementById("close-room").addEventListener("click", () => {

    experience.classList.remove("active");

});
