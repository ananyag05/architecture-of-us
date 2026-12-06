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
            "Aduwa coffee wala date and KGH ko exhibition still feels like a dream to me, even today. Estooo darako thye ma. Ke huney ho, will I mess up, will I do something wrong, kei hola naramro jasto. Then maile sochya bhanda completely different gari the date worked out. It was perfect. Hehe I still cherish the memory of you holding my arms mid way jaani belaa.",
        caption: "OUR FIRST COFFEES TOGETHER.",
        image: "assets/entrance.jpg"
    },

    living: {
        number: "SPACE 02 / OUR SECOND DATE",
        title: "Judy, Nick & Us.",
        description:
            "Ma fattu, second date ma ni darako. Ke huni ho ke huni ho bhanera. I really wanted to spend time with you tyo din in a way timi ni awkward nabhai ra date ni forced nalagne gari. So the best option was to do an activity together hehe. Malai tyo figurine banauda, timilai jiskayera, photo khichera, khayera, kaile 4 hours bityo thahani paaina alikati ni. Easily my favorite date because khai I really think tespachi hami aile jati close bhayauu hehe.",
        caption: "OUR LITTLE PATAN ADVENTURE.",
        image: "assets/living.jpg"
    },

    window: {
        number: "SPACE 03 / A LITTLE REMINDER",
        title: "A Little Reminder.",
        description:
            "Timi ta mero wallet mai chau hehe. I know it's just a picture, but ma wallet nabokne manche wallet bokne bhako chu because you are in it. Aile when we're not in the same place, alikati bhayeni closeness feel bhako matters a lottt to me. It's a small thing, tara it makes me happy, and weirdly closer to you.",
        caption: "CARRYING YOU WITH ME.",
        image: "assets/window.jpg"
    },

    library: {
        number: "SPACE 04 / MY FAVOURITE",
        title: "This One.",
        description:
            "I really, really love this picture of you. I don't even know what it is about this one, but I can look at it so many times and never get bored. You look so pretty. That's it. That's the message. Mero mayalu prettiest hehe. Proud dibipagluu.",
        caption: "MY FAVOURITE PICTURE OF YOU.",
        image: "assets/library.jpg"
    },

    terrace: {
        number: "SPACE 05 / THE FUTURE",
        title: "More To Come.",
        description:
            "Six months matra bhayo, and look at how many memories we already have. Ajhai kati dates ma janu cha, kati thau ghumna cha, kati random kura garnu cha, kati photos khichnu cha. I hope we get to do all of it together. And a whole lot more. So yo section chainey khaali, to look forward to us and creating more amazing memories together.",
        caption: "AJHAI TA DHERAI BAKI CHA.",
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

// SECRET BIRTHDAY LETTER

const openLetterButton = document.getElementById("open-letter");
const closeLetterButton = document.getElementById("close-letter");
const birthdayLetter = document.getElementById("birthday-letter");

openLetterButton.addEventListener("click", () => {
    birthdayLetter.classList.add("active");
});

closeLetterButton.addEventListener("click", () => {
    birthdayLetter.classList.remove("active");
});

/* LETTER HEADING TYPING EFFECT */

const letterHeading = document.getElementById("letter-heading");
const headingText = "One last thing...";

let typingTimer;

openLetterButton.addEventListener("click", () => {
    clearInterval(typingTimer);
    letterHeading.textContent = "";

    let index = 0;

    typingTimer = setInterval(() => {
        letterHeading.textContent += headingText[index];
        index++;

        if (index >= headingText.length) {
            clearInterval(typingTimer);
        }
    }, 100);
});
