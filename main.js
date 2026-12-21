// To change the phone

let img = document.querySelector('.img');

function phone(x) {
    img.src = x;
}

   // To change the Bg

let body = document.querySelector('body');

function bg(bg) {
    body.style.backgroundImage = bg;
}


// Scroll

let up = document.getElementById('up');

window.onscroll = function () {

    if (scrollY >= 20) {

        up.style.display = 'block';

    } else {

        up.style.display = 'none';

    }

}
up.onclick = function () {

    scroll({
        top: 0,
        left: 0,
        behavior: "smooth"
    });

}