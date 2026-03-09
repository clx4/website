var pix = new Array("catcat.png", "borzoi.gif",
                    "cat.gif", "cat-gettin-a-fade.gif", "eggcat.gif", "nose.gif", 
                    "orange-cat.gif", "cat2.gif");

function choosePic() {
    var i = Math.floor(Math.random() * pix.length);
    document.getElementById("shuffle").src = "/img/pfp/" + pix[i];
}

window.onload = choosePic();