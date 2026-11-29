(() => {
/* ========================================================
   CHARACTERS
   ======================================================== */

const characters = [

    {
        name:
            "LUCY D'ANGELO",

        role:
            "DANCE DIVISION STUDENT - JUNIOR",

        image:
            "images/character-01-headshot.jpg",

        bio:
            "Lucy is ambitious, driven, competitive, and intensely determined to succeed in realizing childhood dreams. They are a natural organizer and a forceful creative presence, constantly pushing themselves and everyone around them toward something bigger. Lucy wants to be recognized as exceptional and has a deep need to prove that their vision is worthy of attention. Their confidence often masks insecurity, particularly when they feel overshadowed by Frankie’s seemingly effortless talent. Lucy’s ambition can become controlling, and their desire to shape the project—and the people within it—gradually creates tension with those closest to them.",

        casting:
            "Emily DeForest",

        actorBio:
            "New York–based actor and performer, with training in drama at the University of North Carolina School of the Arts."
    },


    {
        name:
            "FRANKIE FLINT",

        role:
            "DANCE DIVISION STUDENT - JUNIOR",

        image:
            "images/character-02-headshot.jpg",

        bio:
            "Frankie is the kind of magnetic performer one dreams of being. They are effortless. Frankie is returning to school after disappearing at the end of the sophomore spring semester and missing the fall semester. No one knows why... Frankie discovered that her mother (other mother) is the famous Sandrana Bell. Frankie is a magnetic, instinctive, and extraordinarily talented dancer. They possess a natural physicality and confidence that makes their movement appear effortless. Unlike Lucy, Frankie doesn't seem driven by the need to prove themselves. Independent, funny, perceptive, and difficult to control, Frankie has a strong sense of their own identity. They quickly recognize the tensions developing around them and are not afraid to challenge people when something feels wrong. Their presence becomes increasingly important to both the project and Lucy's emotional trajectory.",

        casting:
            "Ashley Hill",

        actorBio:
            "Actor with a professional contemporary dance background; she has performed with GALLIM at The Joyce Theater and Jacob’s Pillow."
    },


    {
        name:
            "JONAH LENTZ",

        role:
            "FILM DIVISION STUDENT - SENIOR",

        image:
            "images/character-03-headshot.jpg",

        bio:
            "Jonah is observant and introverted but overcomes these qualities as they discovery their true place in the world as a filmmaker as this project takes over their life. He understands people through the smallest gestures and often notices what everyone else misses. They are desperate to make a name for themselves before graduating with any prospects. Jonah is a serious, observant senior studying film. They wear glasses and tend toward sensible clothing and practical equipment. Their original purpose within Dance Division is to document the dancers for their thesis. As the project develops, Jonah becomes much more than an observer. They are increasingly drawn into the interpersonal dynamics surrounding the dancers and begin to understand how much is happening beneath the surface. Their camera gives them a unique position: they are simultaneously documenting the story and becoming part of it.",

        casting:
            "Yonatan Gebeyehu",

        actorBio:
            "Brooklyn-based actor, singer, and musician whose credits span Off-Broadway, regional theater, and television."
    },


    {
        name:
            "JUDE HARRISON",

        role:
            "DANCE DIVISION STUDENT - JUNIOR",

        image:
            "images/character-04-headshot.jpg",

        bio:
            "Jude moves between worlds — a beauty, a talent, and (internallly) a poet. Their physicality carries both control and vulnerability and leads people to take them for granted by only appreciating them superficially. They begin the season dating Lucy but evolve beyond the smallness of that relationship and being to explore other possibilities (they kiss Frankie, bisexual). Jude is talented, charismatic, ambitious, and career-minded. They are deeply invested in the success of Dance Division and initially share Lucy's creative vision and excitement about what the project could become. Their relationship with Lucy is complicated by the pressure of the project and by their own professional ambitions. Jude cares about Lucy but increasingly struggles with the intensity of their relationship. They ultimately offer Lucy genuine encouragement while making clear that their professional goals and personal feelings are not necessarily the same thing.",

        casting:
            "David Mattar Merten",

        actorBio:
            "They/he actor and queer Arab-German-Irish artist; an MFA graduate of Brown University/Trinity Rep, with Broadway and Off-Broadway credits."
    },


    {
        name:
            "HENRY ZANE",

        role:
            "DANCE DIVISION PROGRAM DIRECTOR / GRAHAM & DOG OBSESSED / FRANKIE'S FATHER",

        image:
            "images/character-05-headshot.jpg",

        bio:
            "Henry is theatrical, complicated and deeply physical. They understand performance as both protection and revelation. A photo of Martha Graham with her dogs hangs on the wall behind their desk. Zane is a demanding, sarcastic, and authoritative professor who controls much of the department's access to studios, resources, and opportunities. They are skeptical of Lucy's ambitions and have little patience for unnecessary theatrics. Despite their strict exterior, Zane understands dance deeply and recognizes genuine talent when they see it. Their complicated history with choreographer Sandrana Bell gives them a personal connection to the larger dance world and helps explain some of their resistance to the people and ideas Lucy is pursuing.",

        casting:
            "Jack Ferver",

        actorBio:
            "Writer, choreographer, performer, and actor. Screen credits include WÜM, Gayby, High Maintenance, and Strangers with Candy."
    },


    {
        name:
            "BODHI D'ANGELO",

        role:
            "COMPUTER SCIENCE DIVISION STUDENT - FRESHMAN / LUCY'S BROTHER",

        image:
            "images/character-06-headshot.jpg",

        bio:
            "Bodhi is the spiritually enlightenend character who doesn't know everything. Bodhi is Lucy's younger brother and an easygoing, curious, warm presence. They have an analogue soul—someone who is grounded, observant, and genuinely interested in the world around them. Bodhi has a relaxed quality that contrasts with Lucy's intensity. They are loyal and emotionally open without being naive, and their growing connection with Frankie becomes an important part of the story. Bodhi isn't a player; they approach relationships with genuine curiosity and affection.",

        casting:
            "Peter Smith",

        actorBio:
            "Actor and singer whose work includes theater, film, television, and original music."
    },


    {
        name:
            "KIM CONRAD",

        role:
            "FILM MAJOR & DANCE MINOR STUDENT - JUNIOR",

        image:
            "images/character-07-headshot.jpg",

        bio:
            "Kim is the most explicitly funny character. Kim is untethered and it keeps her on the outside. She says things like “You’re half black?” (to Frankie) and “I thought you were gay.” (to moser)",

        casting:
            "Becky Abrams",

        actorBio:
            "Brooklyn-based actor, comedian, writer, and voiceover artist, with improv and sketch comedy experience."
    },

/*
    {
        name:
            "SANDRANA BELL",

        role:
            "FAMOUS CONTEMPORARY CHOREOGRAPHER",

        image:
            "images/character-08-headshot.jpg",

        bio:
            "Sandrana is a famous choreographer. After giving birth to Frankie, she gets offered a dance contract in Europe and leaves the child with Louise. In the second season we discover that Sandrana isn't actually evil and that she essentially got pregnant for Louise and it was Louise who insisted Sandrana take the job in Europe. Zane however has never been able to reconcile the fact that Sandrana left. Zane being biologically linked to Frankie through Sandrana, they both becomes ghostly spirits to the life of Frankie.",

        casting:
            "April Mathis — Actor"
    },

        {
        name:
            "LOUISE FLINT",

        role:
            "FRANKIE'S MOM - CHEMISTRY TEACHER",

        image:
            "images/character-15-headshot.jpg",

        bio:
            "Frankie's Mother. Part of trio of friends with Sandrana and Zane. She is a chemistry teacher at Bardonia and is the one who raised Frankie after Sandrana left.",

        casting:
            "Erin Markey — Actor"
    },


    {
        name:
            "NOMI",

        role:
            "ZANE'S DOG",

        image:
            "images/character-11-headshot.jpg",

        bio:
            "Perfect dog.",

        casting:
            "Nomi"
    },



    {
        name:
            "SCIENCE DIVISION JUNIOR - AUDIO GUY",

        role:
            "JAKE - AUDIO GUY",

        image:
            "images/character-13-headshot.jpg",

        bio:
            "Audio person who lives in same house as Bodhi.",

        casting:
            "Jacob Robert van Winkle"
    },


    {
        name:
            "FILM DIVISION JUNIOR - CAMERA 2",

        role:
            "STANLEY - CAMERA GUY",

        image:
            "images/character-14-headshot.jpg",

        bio:
            "Camera person who lives in same house as Kim.",

        casting:
            "Jeremy Jacob - Director"
    }*/

];


const characterImage =
    document.getElementById(
        "characterImage"
    );

const characterNumber =
    document.getElementById(
        "characterNumber"
    );

const characterRole =
    document.getElementById(
        "characterRole"
    );

const characterName =
    document.getElementById(
        "characterName"
    );

const characterBio =
    document.getElementById(
        "characterBio"
    );

const characterCasting =
    document.getElementById(
        "characterCasting"
    );

const characterActorBio =
    document.getElementById(
        "characterActorBio"
    );

const characterFooterName =
    document.getElementById(
        "characterFooterName"
    );

const characterPrev =
    document.getElementById(
        "characterPrev"
    );

const characterNext =
    document.getElementById(
        "characterNext"
    );

const characterCurrent =
    document.getElementById(
        "characterCurrent"
    );

const characterTotal =
    document.getElementById(
        "characterTotal"
    );

const characterRoster =
    document.getElementById("characterRoster");


let characterIndex = 0;


if (characterTotal) {

    characterTotal.textContent =
        String(characters.length)
            .padStart(2, "0");

}


function buildCharacterRoster() {

    if (!characterRoster) return;

    characterRoster.innerHTML = "";

    characters.forEach((character, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "character-roster-item";
        button.dataset.characterIndex = String(index);
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-label", `${character.name}, ${character.role}`);

        const image = document.createElement("img");
        image.src = character.image;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";

        const copy = document.createElement("span");
        copy.className = "character-roster-copy";

        const name = document.createElement("strong");
        name.textContent = character.name;

        const role = document.createElement("span");
        role.className = "character-roster-meta";
        role.textContent = character.role;

        const arrow = document.createElement("span");
        arrow.className = "character-roster-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";

        copy.append(name, role);
        button.append(image, copy, arrow);
        button.addEventListener("click", () => updateCharacter(index));
        characterRoster.appendChild(button);
    });
}


function updateCharacter(index) {

    if (!characters.length) {
        return;
    }


    characterIndex =
        (
            index %
            characters.length +
            characters.length
        ) %
        characters.length;


    const character =
        characters[characterIndex];

    if (characterRoster) {
        characterRoster.querySelectorAll(".character-roster-item").forEach((button, index) => {
            const selected = index === characterIndex;
            button.classList.toggle("is-active", selected);
            button.setAttribute("aria-pressed", String(selected));
        });
    }


    if (characterImage) {

        characterImage.classList.remove(
            "loaded"
        );

        characterImage.classList.add(
            "is-changing"
        );


        const preload =
            new Image();


        preload.onload = () => {

            characterImage.src =
                character.image;

            characterImage.alt =
                character.name;


            requestAnimationFrame(() => {

                characterImage.classList
                    .remove(
                        "is-changing"
                    );

                characterImage.classList
                    .add(
                        "loaded"
                    );

            });

        };


        preload.onerror = () => {

            console.error(
                "Unable to load character image:",
                character.image
            );


            characterImage.src =
                character.image;

            characterImage.alt =
                character.name;


            characterImage.classList
                .remove(
                    "is-changing"
                );

        };


        preload.src =
            character.image;

    }


    if (characterNumber) {

        characterNumber.textContent =
            String(characterIndex + 1)
                .padStart(2, "0");

    }


    if (characterCurrent) {

        characterCurrent.textContent =
            String(characterIndex + 1)
                .padStart(2, "0");

    }


    if (characterRole) {

        characterRole.textContent =
            character.role;

    }


    if (characterName) {

        characterName.textContent =
            character.name;

    }


    if (characterBio) {

        characterBio.textContent =
            character.bio;

    }


    if (characterCasting) {

        characterCasting.textContent =
            character.casting;

    }

    if (characterActorBio) {
        characterActorBio.textContent = character.actorBio;
    }


    if (characterFooterName) {

        characterFooterName.textContent =
            character.name;

    }

}


if (characterPrev) {

    characterPrev.addEventListener(
        "click",
        () => {

            updateCharacter(
                characterIndex - 1
            );

        }
    );

}


if (characterNext) {

    characterNext.addEventListener(
        "click",
        () => {

            updateCharacter(
                characterIndex + 1
            );

        }
    );

}


if (characterImage) {

    characterImage.addEventListener(
        "load",
        () => {

            characterImage.classList.add(
                "loaded"
            );

            characterImage.classList.remove(
                "is-changing"
            );

        }
    );

}


buildCharacterRoster();
updateCharacter(0);


})();
