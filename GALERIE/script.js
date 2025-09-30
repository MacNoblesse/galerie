function myFunction(imgs){
    var expandedImg = document.getElementById("expandedImg")
    var imgtext = document.getElementById("imgtext")
    expandedImg.src = imgs.src;
    imgtext.innerHTML = imgs.alt;
    expandedImg.parentElement.style.display = "block"
}
