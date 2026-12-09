const fifthElement = document.getElementById("el5");
const sixthElement = document.querySelector("#el5 + p");

function toggleColor(element, firstClass, secondClass) {
    if (element.classList.contains(firstClass)) {
        element.classList.remove(firstClass);
        element.classList.add(secondClass);
    } else {
        element.classList.remove(secondClass);
        element.classList.add(firstClass);
    }
}

fifthElement.addEventListener("click", function () {
    toggleColor(fifthElement, "style-first", "style-second");
});

sixthElement.addEventListener("click", function () {
    toggleColor(sixthElement, "style-second", "style-first");
});

const cityLink = document.getElementById("city-link");
const btnAdd = document.getElementById("btn-add");
const btnZoomIn = document.getElementById("btn-zoom-in");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnRemove = document.getElementById("btn-remove");

btnAdd.addEventListener("click", function () {
    if (!document.getElementById("city-img")) {
        const img = document.createElement("img");
        img.id = "city-img";
        img.src = "Ki.jpg";
        img.alt = "Фотографія корпусу КПІ";
        img.width = 600;
        cityLink.appendChild(img);
    }
});

btnZoomIn.addEventListener("click", function () {
    const img = document.getElementById("city-img");
    if (img) {
        img.width += 50;
    }
});

btnZoomOut.addEventListener("click", function () {
    const img = document.getElementById("city-img");
    if (img && img.width > 100) {
        img.width -= 50;
    }
});

btnRemove.addEventListener("click", function () {
    const img = document.getElementById("city-img");
    if (img) {
        img.remove();
    }
});