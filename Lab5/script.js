const form = document.getElementById("user-form");

const fields = [
    {
        input: document.getElementById("pib"),
        label: "ПІБ",
        regex: /^[А-ЯІЇЄҐ][а-яіїєґ']+\s[А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/
    },
    {
        input: document.getElementById("idcard"),
        label: "ID-card",
        regex: /^[А-ЯІЇЄҐA-Z]{2}\s№\d{6}$/
    },
    {
        input: document.getElementById("faculty"),
        label: "Факультет",
        regex: /^[А-ЯІЇЄҐа-яіїєґA-Za-z]{4}$/
    },
    {
        input: document.getElementById("birthdate"),
        label: "Дата народження",
        regex: /^\d{2}\.\d{2}\.\d{4}$/
    },
    {
        input: document.getElementById("address"),
        label: "Адреса",
        regex: /^м\.\s\d{6}$/
    }
];

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isAllValid = true;

    for (let i = 0; i < fields.length; i++) {
        const value = fields[i].input.value.trim();
        if (fields[i].regex.test(value)) {
            fields[i].input.classList.remove("error");
            fields[i].input.classList.add("valid");
        } else {
            fields[i].input.classList.remove("valid");
            fields[i].input.classList.add("error");
            isAllValid = false;
        }
    }

    if (isAllValid) {
        const resultWindow = window.open("", "_blank", "width=450,height=350");
        resultWindow.document.write("<h2>Введені дані</h2>");
        for (let i = 0; i < fields.length; i++) {
            resultWindow.document.write(
                "<p><b>" + fields[i].label + ":</b> " + fields[i].input.value.trim() + "</p>"
            );
        }
        resultWindow.document.close();
    }
});

const table = document.getElementById("grid-table");
const colorPicker = document.getElementById("color-picker");
const variant = 4;

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

for (let r = 0; r < 6; r++) {
    const tr = document.createElement("tr");
    for (let c = 0; c < 6; c++) {
        const td = document.createElement("td");
        const cellNumber = r * 6 + c + 1;
        td.textContent = cellNumber;
        td.dataset.row = r;
        td.dataset.col = c;

        if (cellNumber === variant) {
            td.addEventListener("mouseover", function () {
                td.style.backgroundColor = getRandomColor();
            });

            td.addEventListener("click", function () {
                td.style.backgroundColor = colorPicker.value;
            });

            td.addEventListener("dblclick", function () {
                const allCells = table.querySelectorAll("td");
                for (let i = 0; i < allCells.length; i++) {
                    const row = Number(allCells[i].dataset.row);
                    const col = Number(allCells[i].dataset.col);
                    if (row + col === 5) {
                        allCells[i].style.backgroundColor = colorPicker.value;
                    }
                }
            });
        }

        tr.appendChild(td);
    }
    table.appendChild(tr);
}