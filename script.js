let openForm = document.querySelector(".fa-plus");
let closeForm = document.querySelector(".fa-circle-xmark");
let formContainer = document.querySelector(".form-container");

let stackOfTasks = document.querySelector(".cards");
let upBtn = document.querySelector(".fa-arrow-up");
let downBtn = document.querySelector(".fa-arrow-down");

//* Input variables
let imageInput = document.querySelector("#image");
let nameInput = document.querySelector("#name");
let homeInput = document.querySelector("#home");
let purposeInput = document.querySelector("#purpose");
let categoryInputs = document.querySelectorAll("input[type = 'radio']");

//^ Btn Listeners for Form open and close
openForm.addEventListener("click", () => {
    formContainer.style.display = "block";
});
closeForm.addEventListener("click", () => {
    formContainer.style.display = "none";
});

//* Handle Local Storage
function getSavedTasks() {
    try {
        let saved = JSON.parse(localStorage.getItem("tasks"));
        if (!Array.isArray(saved)) return [];
        return saved.map((item, i) => ({
            ...item,
            id: item.id || `legacy-${i}-${item.name || ""}`,
        }));
    } catch {
        return [];
    }
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addDataToLocal(data) {
    let tasks = getSavedTasks();
    tasks.push(data);
    saveTasks(tasks);
}

function isValidImageUrl(url) {
    try {
        let parsed = new URL(url);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
        return false;
    }
}

//^ Form validation
let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let image = imageInput.value.trim();
    let name = nameInput.value.trim();
    let home = homeInput.value.trim();
    let purpose = purposeInput.value.trim();

    if (!isValidImageUrl(image)) {
        alert("Plz Enter a Valid URL");
        return;
    }
    if (name === "") {
        alert("Plz Enter a Correct Name");
        return;
    }
    if (home === "") {
        alert("Plz Enter a Valid Address");
        return;
    }
    if (purpose === "") {
        alert("Plz Enter a Valid Purpose");
        return;
    }

    let checkedValue = null;
    categoryInputs.forEach((currElem) => {
        if (currElem.checked) {
            checkedValue = currElem.value;
        }
    });
    if (!checkedValue) {
        alert("Plz select a Category");
        return;
    }

    let myData = {
        id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        image,
        name,
        home,
        purpose,
        checkedValue,
    };
    addDataToLocal(myData);
    showCards();
    form.reset();
    formContainer.style.display = "none";
});

function buildCard(currElem) {
    const card = document.createElement("div");
    card.classList.add("card", "column-flex");
    if (currElem.id) {
        card.dataset.id = currElem.id;
    }
    if (currElem.checkedValue) {
        card.dataset.category = currElem.checkedValue;
    }

    // Cross icon for deleting card
    let crossIcon = document.createElement("i");
    crossIcon.classList.add("fa-solid", "fa-xmark", "delete-card");
    crossIcon.title = "Delete Card";
    card.appendChild(crossIcon);

    const imageDiv = document.createElement("div");
    imageDiv.classList.add("image");

    const img = document.createElement("img");
    img.src = isValidImageUrl(currElem.image) ? currElem.image : "";
    img.alt = currElem.name || "";
    imageDiv.appendChild(img);

    const nameHeading = document.createElement("h1");
    nameHeading.classList.add("name");
    nameHeading.textContent = currElem.name;

    const userAddress = document.createElement("div");
    userAddress.classList.add("user-address", "flex", "space-between");

    const addressLabel = document.createElement("p");
    addressLabel.textContent = "Home Town";

    const addressValue = document.createElement("p");
    addressValue.textContent = currElem.home;
    userAddress.append(addressLabel, addressValue);

    const bookings = document.createElement("div");
    bookings.classList.add("bookings", "flex", "space-between");

    const bookingLabel = document.createElement("p");
    bookingLabel.textContent = "Purpose";

    const bookingValue = document.createElement("p");
    bookingValue.textContent = currElem.purpose;
    bookings.append(bookingLabel, bookingValue);

    const cardButtons = document.createElement("div");
    cardButtons.classList.add("card-buttons", "flex");

    const callDiv = document.createElement("div");
    callDiv.classList.add("call", "flex");

    const callIcon = document.createElement("i");
    callIcon.classList.add("fa-solid", "fa-phone");

    const callText = document.createElement("p");
    callText.textContent = "Call";
    callDiv.append(callIcon, callText);

    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");

    const messageText = document.createElement("p");
    messageText.textContent = "Message";
    messageDiv.appendChild(messageText);

    cardButtons.append(callDiv, messageDiv);
    card.append(imageDiv, nameHeading, userAddress, bookings, cardButtons);

    return card;
}

//* Show Cards
function islocalempty() {
    let getDataToLocal = getSavedTasks();
    return getDataToLocal.length
}

function showCards() {
    let getDataToLocal = getSavedTasks();
    if (islocalempty() === 0){
    stackOfTasks.innerHTML = `<h1 id="empty-head">No Cards Found</h1>`;
    return;
    }
    stackOfTasks.innerHTML = "";

    getDataToLocal.forEach((currElem) => {
        stackOfTasks.appendChild(buildCard(currElem));
    });
}
showCards();
formContainer.style.display = "block";

//^ Handle Up & Down Of cards
function saveOrderFromDom() {
    let tasks = getSavedTasks();
    if (tasks.length <= 1) return;

    let domIds = Array.from(stackOfTasks.querySelectorAll(".card"))
        .map((card) => card.dataset.id)
        .filter(Boolean);

    if (domIds.length !== tasks.length) return;

    let taskMap = new Map(tasks.map((item) => [item.id, item]));
    let reordered = domIds.map((id) => taskMap.get(id)).filter(Boolean);

    if (reordered.length === tasks.length) {
        saveTasks(reordered);
    }
}

upBtn.addEventListener("click", () => {
    let firstChild = stackOfTasks.firstElementChild;
    let lastChild = stackOfTasks.lastElementChild;
    if (lastChild && lastChild !== firstChild) {
        stackOfTasks.insertBefore(lastChild, firstChild);
        addTransition();
        saveOrderFromDom();
    }
});

downBtn.addEventListener("click", () => {
    let firstChild = stackOfTasks.firstElementChild;
    if (firstChild && stackOfTasks.children.length > 1) {
        stackOfTasks.appendChild(firstChild);
        addTransition();
        saveOrderFromDom();
    }
});

function addTransition() {
    let cards = document.querySelectorAll(".card");
    cards.forEach((currElem) => {
        if (!currElem.classList.contains("transition")) {
            currElem.classList.add("transition");
        }
    });
}

//* Handle Filter Cards
let showFilterCard = document.querySelector(".filter-cards");
let colorFilter = document.querySelector(".colors-filter");

colorFilter.addEventListener("click", (e) => {
    let clickedDot = e.target.closest("[title]");
    if (!clickedDot) return;

    let selectedCategory = clickedDot.getAttribute("title");
    let cards = getSavedTasks();

    showFilterCard.innerHTML = "";

    cards.forEach((currElem) => {
        if (selectedCategory === currElem.checkedValue) {
            showFilterCard.appendChild(buildCard(currElem));
        }
    });
});

//* Delete Card from Stack & Filter
function deleteCardById(id) {
    if (!id) return;
    let updated = getSavedTasks().filter((item) => item.id !== id);
    saveTasks(updated);
    showCards();

    if (showFilterCard && showFilterCard.children.length > 0) {
        let activeCategory = showFilterCard.querySelector(".card")?.dataset.category;
        showFilterCard.innerHTML = "";
        if (activeCategory) {
            updated
                .filter((item) => item.checkedValue === activeCategory)
                .forEach((currElem) => showFilterCard.appendChild(buildCard(currElem)));
        }
    }
    showCards();
}

stackOfTasks?.addEventListener("click", (e) => {
    let cross = e.target.closest("i.fa-xmark");
    if (!cross) return;
    deleteCardById(cross.closest(".card")?.dataset.id);
});

showFilterCard?.addEventListener("click", (e) => {
    let cross = e.target.closest("i.fa-xmark");
    if (!cross) return;
    deleteCardById(cross.closest(".card")?.dataset.id);
});