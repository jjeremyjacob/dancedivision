(() => {
    const references = [
["YOUTUBE", "MR G on SUMMER HEIGHTS HIGH / ZANE PERFORMANCE REFERENCE.", "https://www.youtube.com/watch?v=v9IBj-G5_O8"],
       ["YOUTUBE", '"THE BREAKFAST CLUB / DANCE REFERENCE."', "https://youtu.be/VG78fq6KAPA?t=93"],
        ["VERTICAL SERIES", "ALEXIS BITTAR NARRATIVE SERIES (FASHION).", "https://www.instagram.com/reel/DcG3as-OCQw/?igsh=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA=="],
        ["INSTAGRAM REEL", "EMILY DEFOREST SUNGLASSES.", "https://www.instagram.com/p/DaWM3k8HdkH/?igsh=MzRlODBiNWFlZA=="],
        ["INSTAGRAM REEL", "ISAAC POWELL CRUISING.", "https://www.instagram.com/reel/Dap7SnjxNoi/?igsh=MzRlODBiNWFlZA=="],
        ["INSTAGRAM REEL", "TATE JUSTUS DANCING.", "https://www.instagram.com/tv/CY5Vkm5lN6d/?igsh=MzRlODBiNWFlZA=="],
        ["INSTAGRAM REEL", "JACK FERVER DRAMATUB.", "https://www.instagram.com/reel/CpWSn_-j2P4/?igsh=MzRlODBiNWFlZA=="],
        ["INSTAGRAM REEL", "YONATAN GEBEYAHU MOLIERING.", "https://www.instagram.com/reel/DCE791xvB4l/?igsh=MzRlODBiNWFlZA=="],
        ["YOUTUBE", 'SMERZ "DREAMS" DANCE VIDEO REFERENCE.', "https://www.youtube.com/watch?v=Tkyn9CyxIIM"],
        ["YOUTUBE", '"NOUVELLE VAGUE" NARRATIVE CINEMA VERITE.', "https://www.youtube.com/watch?v=UufRzKVFseg"],
        ["YOUTUBE", '"BAND A PART" DANCING IN CAFE.', "https://www.youtube.com/watch?v=J1q9G2YmVqI"],
        ["YOUTUBE", '"PEN15" TRAILER.', "https://www.youtube.com/watch?v=VMVoOZ0fKGI"],
        ["YOUTUBE", '"PRETTY IN PINK" TRAILER.', "https://www.youtube.com/watch?v=mRLQUGq8eE8"],
        ["YOUTUBE", '"THE BREAKFAST CLUB" TRAILER.', "https://www.youtube.com/watch?v=BSXBvor47Zs"],
        ["YOUTUBE", '"EUPHORIA" TRAILER.', "https://www.youtube.com/watch?v=UR4Pxgnm-GA"],
        ["YOUTUBE", '"WE ARE WHO WE ARE" TRAILER.', "https://www.youtube.com/watch?v=7DSZaNHckv8"],
        ["YOUTUBE", '"SUSPIRIA" 1977 FULL FILM.', "https://www.youtube.com/watch?v=AmEtccHsw1k"]
    ];

    const list = document.getElementById("designInspirationList");
    if (!list) return;

    references.forEach(([type, description, url], index) => {
        const link = document.createElement("a");
        link.className = "inspiration-reference";
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const number = document.createElement("span");
        number.className = "reference-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const kind = document.createElement("span");
        kind.className = "reference-type";
        kind.textContent = type;

        const title = document.createElement("span");
        title.className = "reference-description";
        title.textContent = description;

        const arrow = document.createElement("span");
        arrow.className = "reference-arrow";
        arrow.textContent = "↗";

        link.append(number, kind, title, arrow);
        list.appendChild(link);
    });
})();
