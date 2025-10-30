function myFunction() {
    var x = document.getElementById("myLinks");
    if (x.style.display === "block") {
        x.style.display = "none";
    } else {
        x.style.display = "block";
    }
}

let listItems = document.querySelectorAll(".third-desc-box ul li");
listItems.forEach(item => {
    let coverImg = document.querySelector('#cover-image');
    let eValue = item.getAttribute('data-value');

    item.addEventListener('mouseenter', () => {
        if (eValue == 1) {
            coverImg.src = "https://cdn.prod.website-files.com/673b02b9de85dfa7b6de6c73/673cb2b53da02173393411e6_Integrations-3.svg";
        } else if (eValue == 2) {
            coverImg.src = "https://cdn.prod.website-files.com/673b02b9de85dfa7b6de6c73/673cb2b5d257cd3a04bc5299_Integrations-2.svg";
        } else if (eValue == 3) {
            coverImg.src = "https://cdn.prod.website-files.com/673b02b9de85dfa7b6de6c73/673cb2b517df3a4d905c8179_Integrations-1.svg";
        } else if (eValue == 4) {
            coverImg.src = "https://cdn.prod.website-files.com/673b02b9de85dfa7b6de6c73/673cb2b5361f4da555c6cbb6_Integrations.svg";
        }
    });

    item.addEventListener('mouseleave', () => {
        coverImg.src = "https://cdn.prod.website-files.com/673b02b9de85dfa7b6de6c73/673cb2b55011fc80529c0991_Integrations-4.svg";
    });
});




