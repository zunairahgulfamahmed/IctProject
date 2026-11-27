const list=document.getElementById("list");

if (list) {
    const searchBox=document.getElementById("q");
    const chips=document.querySelectorAll(".chip");
    const noResults=document.getElementById("none");
    let activeGenre="All";

    function applyFilters() {
        let count=0;
        let search=searchBox.value.toLowerCase().trim();

        list.querySelectorAll(".card").forEach(card => {
            let genre=activeGenre === "All" || card.dataset.genre === activeGenre;
            let title=card.dataset.title.includes(search);

            card.hidden= !(genre && title);

            if (genre && title) count++;
        });
        noResults.hidden=count>0;
    }

    function selectGenre(genre) {
        activeGenre=genre;
        chips.forEach(chip => {
            chip.classList.toggle("on", chip.dataset.f === genre);
        });
        applyFilters();
    }

    chips.forEach(chip => {
        chip.onclick= () => selectGenre(chip.dataset.f);
    });
    searchBox.oninput=applyFilters;
    let genre=new URLSearchParams(location.search).get("genre");

    if (genre) selectGenre(genre);
}