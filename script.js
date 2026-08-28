/* ========================================
   RSG BUSINESS MANAGER
   CLEAN FINAL JAVASCRIPT
======================================== */


/* ========================================
   DATA
======================================== */

let transactions = [];
let currentTransactionId = null;
let deleteTransactionId = null;

const DEFAULT_PIN = "1234";


/* ========================================
   ELEMENTS
======================================== */

const splashScreen = document.getElementById("splashScreen");
const pinScreen = document.getElementById("pinScreen");
const app = document.getElementById("app");

const pinInput = document.getElementById("pinInput");
const showPin = document.getElementById("showPin");
const unlockBtn = document.getElementById("unlockBtn");
const pinMessage = document.getElementById("pinMessage");

const dashboardBalance = document.getElementById("dashboardBalance");
const todayIncome = document.getElementById("todayIncome");
const todayExpense = document.getElementById("todayExpense");

const monthlyIncome = document.getElementById("monthlyIncome");
const monthlyExpense = document.getElementById("monthlyExpense");
const monthlyProfit = document.getElementById("monthlyProfit");

const cashboxBalance = document.getElementById("cashboxBalance");
const cashboxIncome = document.getElementById("cashboxIncome");
const cashboxExpense = document.getElementById("cashboxExpense");

const reportIncome = document.getElementById("reportIncome");
const reportExpense = document.getElementById("reportExpense");
const reportProfit = document.getElementById("reportProfit");
const reportMonth = document.getElementById("reportMonth");

const transactionForm = document.getElementById("transactionForm");
const transactionFormTitle =
    document.getElementById("transactionFormTitle");

const transactionDescription =
    document.getElementById("transactionDescription");

const transactionAmount =
    document.getElementById("transactionAmount");

const transactionType =
    document.getElementById("transactionType");

const saveTransactionBtn =
    document.getElementById("saveTransactionBtn");

const transactionSearch =
    document.getElementById("transactionSearch");

const transactionFilter =
    document.getElementById("transactionFilter");

const transactionList =
    document.getElementById("transactionList");

const dashboardTransactions =
    document.getElementById("dashboardTransactions");

const emptyTransactions =
    document.getElementById("emptyTransactions");

const detailsModal =
    document.getElementById("detailsModal");

const detailsTypeIcon =
    document.getElementById("detailsTypeIcon");

const detailsAmount =
    document.getElementById("detailsAmount");

const detailsType =
    document.getElementById("detailsType");

const detailsDescription =
    document.getElementById("detailsDescription");

const detailsDate =
    document.getElementById("detailsDate");

const detailsId =
    document.getElementById("detailsId");

const deleteModal =
    document.getElementById("deleteModal");

const pinChangeModal =
    document.getElementById("pinChangeModal");

const restoreFileInput =
    document.getElementById("restoreFileInput");


/* ========================================
   STORAGE
======================================== */

function loadData() {

    try {

        const savedTransactions =
            localStorage.getItem("rsg_transactions");

        if (savedTransactions) {

            const parsed =
                JSON.parse(savedTransactions);

            if (Array.isArray(parsed)) {
                transactions = parsed;
            }

        } else {

            /* Compatibility with old version */

            const oldTransactions =
                localStorage.getItem("transactions");

            if (oldTransactions) {

                const parsed =
                    JSON.parse(oldTransactions);

                if (Array.isArray(parsed)) {
                    transactions = parsed;
                }

            }

        }

    } catch (error) {

        console.error(
            "Transaction loading error:",
            error
        );

        transactions = [];

    }

}


function saveData() {

    localStorage.setItem(
        "rsg_transactions",
        JSON.stringify(transactions)
    );

}


/* ========================================
   PIN
======================================== */

function getPin() {

    return localStorage.getItem("rsg_pin")
        || localStorage.getItem("pin")
        || DEFAULT_PIN;

}


function setDefaultPinIfNeeded() {

    if (!localStorage.getItem("rsg_pin")) {

        const oldPin =
            localStorage.getItem("pin");

        if (oldPin) {

            localStorage.setItem(
                "rsg_pin",
                oldPin
            );

        } else {

            localStorage.setItem(
                "rsg_pin",
                DEFAULT_PIN
            );

        }

    }

}


function showMainApp() {

    if (pinScreen) {
        pinScreen.style.display = "none";
    }

    if (app) {
        app.style.display = "block";
    }

}


function showLockScreen() {

    if (app) {
        app.style.display = "none";
    }

    if (pinScreen) {
        pinScreen.style.display = "flex";
    }

    if (pinInput) {
        pinInput.value = "";
        pinInput.focus();
    }

}


function checkPin() {

    const enteredPin =
        pinInput ? pinInput.value.trim() : "";

    if (enteredPin === getPin()) {

        pinMessage.textContent = "";

        sessionStorage.setItem(
            "rsg_unlocked",
            "true"
        );

        showMainApp();

    } else {

        pinMessage.textContent =
            "Incorrect PIN";

    }

}


if (unlockBtn) {

    unlockBtn.addEventListener(
        "click",
        checkPin
    );

}


if (pinInput) {

    pinInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {
                checkPin();
            }

        }
    );

}


if (showPin) {

    showPin.addEventListener(
        "change",
        function () {

            pinInput.type =
                showPin.checked
                    ? "text"
                    : "password";

        }
    );

}


/* ========================================
   FORMAT MONEY
======================================== */

function money(amount) {

    const number =
        Number(amount) || 0;

    return "৳" + number.toLocaleString(
        "en-BD",
        {
            maximumFractionDigits: 2
        }
    );

}


/* ========================================
   DATE HELPERS
======================================== */

function getTodayString() {

    const date = new Date();

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function formatDate(dateValue) {

    if (!dateValue) {
        return "Unknown date";
    }

    const date =
        new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return String(dateValue);
    }

    return date.toLocaleString(
        "en-BD",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


function getTransactionDate(transaction) {

    if (transaction.createdAt) {
        return new Date(transaction.createdAt);
    }

    if (transaction.date) {
        return new Date(transaction.date);
    }

    return new Date();

}


/* ========================================
   CREATE TRANSACTION
======================================== */

function createTransaction(
    description,
    amount,
    type
) {

    return {

        id:
            "RSG-" +
            Date.now() +
            "-" +
            Math.floor(
                Math.random() * 1000
            ),

        description:
            description.trim(),

        amount:
            Number(amount),

        type:
            type,

        createdAt:
            new Date().toISOString()

    };

}


/* ========================================
   ADD TRANSACTION
======================================== */

function openTransactionForm(type) {

    currentTransactionId = null;

    transactionFormTitle.textContent =
        type === "income"
            ? "Add Income"
            : "Add Expense";

    saveTransactionBtn.textContent =
        "Save Transaction";

    transactionType.value =
        type;

    transactionDescription.value = "";
    transactionAmount.value = "";

    transactionForm.classList.remove(
        "hidden"
    );

    transactionDescription.focus();

}


function closeTransactionForm() {

    currentTransactionId = null;

    transactionForm.classList.add(
        "hidden"
    );

}


function saveTransaction() {

    const description =
        transactionDescription.value.trim();

    const amount =
        Number(transactionAmount.value);

    const type =
        transactionType.value;

    if (!description) {

        alert(
            "Please enter a description."
        );

        transactionDescription.focus();

        return;

    }


    if (!amount || amount <= 0) {

        alert(
            "Please enter a valid amount."
        );

        transactionAmount.focus();

        return;

    }


    /* EDIT */

    if (currentTransactionId) {

        const index =
            transactions.findIndex(
                function (transaction) {

                    return transaction.id ===
                        currentTransactionId;

                }
            );

        if (index !== -1) {

            transactions[index].description =
                description;

            transactions[index].amount =
                amount;

            transactions[index].type =
                type;

        }

        currentTransactionId = null;

    }

    /* ADD */

    else {

        const transaction =
            createTransaction(
                description,
                amount,
                type
            );

        transactions.unshift(
            transaction
        );

    }


    saveData();

    closeTransactionForm();

    updateEverything();

}


/* ========================================
   EDIT TRANSACTION
======================================== */

function editTransaction(id) {

    const transaction =
        transactions.find(
            function (item) {
                return item.id === id;
            }
        );

    if (!transaction) {
        return;
    }


    currentTransactionId =
        transaction.id;

    transactionFormTitle.textContent =
        "Edit Transaction";

    saveTransactionBtn.textContent =
        "Update Transaction";

    transactionDescription.value =
        transaction.description;

    transactionAmount.value =
        transaction.amount;

    transactionType.value =
        transaction.type;

    transactionForm.classList.remove(
        "hidden"
    );

    closeModal(detailsModal);

    transactionForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* ========================================
   DELETE
======================================== */

function askDelete(id) {

    deleteTransactionId = id;

    closeModal(detailsModal);

    if (deleteModal) {
        deleteModal.classList.add("show");
    }

}


function confirmDelete() {

    if (!deleteTransactionId) {
        return;
    }

    transactions =
        transactions.filter(
            function (transaction) {

                return transaction.id !==
                    deleteTransactionId;

            }
        );

    saveData();

    deleteTransactionId = null;

    closeModal(deleteModal);

    updateEverything();

}


function cancelDelete() {

    deleteTransactionId = null;

    closeModal(deleteModal);

}


/* ========================================
   TRANSACTION CARD
======================================== */

function createTransactionCard(
    transaction,
    showActions = true
) {

    const card =
        document.createElement("div");

    card.className =
        "transaction-card " +
        transaction.type;

    const icon =
        transaction.type === "income"
            ? "↑"
            : "↓";

    const sign =
        transaction.type === "income"
            ? "+"
            : "-";

    const amount =
        money(transaction.amount);

    const date =
        formatDate(
            getTransactionDate(transaction)
        );

    card.innerHTML = `

        <div class="transaction-icon">
            ${icon}
        </div>

        <div class="transaction-info">

            <div class="transaction-description">
                ${escapeHTML(transaction.description)}
            </div>

            <div class="transaction-date">
                ${escapeHTML(date)}
            </div>

        </div>

        <div class="transaction-amount">
            ${sign}${amount}
        </div>

        ${
            showActions
                ? `
                <div class="transaction-actions">

                    <button
                        type="button"
                        data-action="view"
                        aria-label="View">
                        👁
                    </button>

                    <button
                        type="button"
                        data-action="edit"
                        aria-label="Edit">
                        ✏️
                    </button>

                    <button
                        type="button"
                        data-action="delete"
                        aria-label="Delete">
                        🗑️
                    </button>

                </div>
                `
                : ""
        }

    `;


    if (showActions) {

        const buttons =
            card.querySelectorAll(
                ".transaction-actions button"
            );

        buttons.forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function (event) {

                        event.stopPropagation();

                        const action =
                            button.dataset.action;

                        if (action === "view") {
                            showTransactionDetails(
                                transaction.id
                            );
                        }

                        if (action === "edit") {
                            editTransaction(
                                transaction.id
                            );
                        }

                        if (action === "delete") {
                            askDelete(
                                transaction.id
                            );
                        }

                    }
                );

            }
        );

    }


    return card;

}


/* ========================================
   ESCAPE HTML
======================================== */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* ========================================
   SHOW TRANSACTIONS
======================================== */

function showTransactions() {

    if (!transactionList) {
        return;
    }


    const searchValue =
        transactionSearch
            ? transactionSearch.value
                .trim()
                .toLowerCase()
            : "";


    const filterValue =
        transactionFilter
            ? transactionFilter.value
            : "all";


    const filteredTransactions =
        transactions.filter(
            function (transaction) {

                const description =
                    String(
                        transaction.description || ""
                    ).toLowerCase();

                const matchesSearch =
                    !searchValue ||
                    description.includes(
                        searchValue
                    );

                const matchesFilter =
                    filterValue === "all" ||
                    transaction.type ===
                        filterValue;

                return (
                    matchesSearch &&
                    matchesFilter
                );

            }
        );


    transactionList.innerHTML = "";


    if (
        filteredTransactions.length === 0
    ) {

        if (emptyTransactions) {
            emptyTransactions.style.display =
                "block";
        }

        return;

    }


    if (emptyTransactions) {
        emptyTransactions.style.display =
            "none";
    }


    filteredTransactions.forEach(
        function (transaction) {

            transactionList.appendChild(
                createTransactionCard(
                    transaction,
                    true
                )
            );

        }
    );

}


/* ========================================
   DASHBOARD TRANSACTIONS
======================================== */

function showDashboardTransactions() {

    if (!dashboardTransactions) {
        return;
    }

    dashboardTransactions.innerHTML = "";

    const recent =
        transactions.slice(0, 5);

    recent.forEach(
        function (transaction) {

            dashboardTransactions.appendChild(
                createTransactionCard(
                    transaction,
                    false
                )
            );

        }
    );

}


/* ========================================
   DASHBOARD CALCULATION
======================================== */

function updateDashboard() {

    let balance = 0;
    let income = 0;
    let expense = 0;

    let todayIncomeTotal = 0;
    let todayExpenseTotal = 0;

    let monthIncomeTotal = 0;
    let monthExpenseTotal = 0;


    const today =
        getTodayString();

    const now =
        new Date();

    const currentMonth =
        now.getMonth();

    const currentYear =
        now.getFullYear();


    transactions.forEach(
        function (transaction) {

            const amount =
                Number(transaction.amount) || 0;

            const type =
                transaction.type;

            const date =
                getTransactionDate(
                    transaction
                );


            if (type === "income") {

                income += amount;
                balance += amount;

            } else if (type === "expense") {

                expense += amount;
                balance -= amount;

            }


            const year =
                date.getFullYear();

            const month =
                date.getMonth();

            const dateOnly =
                `${year}-${String(
                    month + 1
                ).padStart(2, "0")}-${String(
                    date.getDate()
                ).padStart(2, "0")}`;


            if (dateOnly === today) {

                if (type === "income") {
                    todayIncomeTotal += amount;
                }

                if (type === "expense") {
                    todayExpenseTotal += amount;
                }

            }


            if (
                month === currentMonth &&
                year === currentYear
            ) {

                if (type === "income") {
                    monthIncomeTotal += amount;
                }

                if (type === "expense") {
                    monthExpenseTotal += amount;
                }

            }

        }
    );


    const profit =
        monthIncomeTotal -
        monthExpenseTotal;


  dashboardBalance.textContent =
        money(balance);

    todayIncome.textContent =
        money(todayIncomeTotal);

    todayExpense.textContent =
        money(todayExpenseTotal);

    monthlyIncome.textContent =
        money(monthIncomeTotal);

    monthlyExpense.textContent =
        money(monthExpenseTotal);

    monthlyProfit.textContent =
        money(profit);


    if (cashboxBalance) {
        cashboxBalance.textContent =
            money(balance);
    }

    if (cashboxIncome) {
        cashboxIncome.textContent =
            money(income);
    }

    if (cashboxExpense) {
        cashboxExpense.textContent =
            money(expense);
    }


    if (reportIncome) {
        reportIncome.textContent =
            money(monthIncomeTotal);
    }

    if (reportExpense) {
        reportExpense.textContent =
            money(monthExpenseTotal);
    }

    if (reportProfit) {
        reportProfit.textContent =
            money(profit);
    }


    if (reportMonth) {

        reportMonth.textContent =
            now.toLocaleDateString(
                "en-BD",
                {
                    month: "long",
                    year: "numeric"
                }
            );

    }

}


/* ========================================
   EVERYTHING UPDATE
======================================== */

function updateEverything() {

    updateDashboard();

    showTransactions();

    showDashboardTransactions();

}


/* ========================================
   TRANSACTION DETAILS
======================================== */

function showTransactionDetails(id) {

    const transaction =
        transactions.find(
            function (item) {
                return item.id === id;
            }
        );

    if (!transaction) {
        return;
    }


    const isIncome =
        transaction.type === "income";


    detailsTypeIcon.textContent =
        isIncome ? "↑" : "↓";

    detailsAmount.textContent =
        (isIncome ? "+" : "-") +
        money(transaction.amount);

    detailsType.textContent =
        isIncome
            ? "Income"
            : "Expense";

    detailsDescription.textContent =
        transaction.description;

    detailsDate.textContent =
        formatDate(
            getTransactionDate(transaction)
        );

    detailsId.textContent =
        transaction.id;


    currentTransactionId =
        transaction.id;


    detailsModal.classList.add(
        "show"
    );

}


/* ========================================
   MODAL HELPERS
======================================== */

function closeModal(modal) {

    if (modal) {
        modal.classList.remove("show");
    }

}


if (
    document.getElementById(
        "closeDetailsModal"
    )
) {

    document.getElementById(
        "closeDetailsModal"
    ).addEventListener(
        "click",
        function () {

            closeModal(detailsModal);

        }
    );

}


if (
    document.getElementById(
        "detailsEditBtn"
    )
) {

    document.getElementById(
        "detailsEditBtn"
    ).addEventListener(
        "click",
        function () {

            if (currentTransactionId) {

                editTransaction(
                    currentTransactionId
                );

            }

        }
    );

}


if (
    document.getElementById(
        "detailsDeleteBtn"
    )
) {

    document.getElementById(
        "detailsDeleteBtn"
    ).addEventListener(
        "click",
        function () {

            if (currentTransactionId) {

                askDelete(
                    currentTransactionId
                );

            }

        }
    );

}


if (
    document.getElementById(
        "cancelDeleteBtn"
    )
) {

    document.getElementById(
        "cancelDeleteBtn"
    ).addEventListener(
        "click",
        cancelDelete
    );

}


if (
    document.getElementById(
        "confirmDeleteBtn"
    )
) {

    document.getElementById(
        "confirmDeleteBtn"
    ).addEventListener(
        "click",
        confirmDelete
    );

}


/* ========================================
   TRANSACTION FORM EVENTS
======================================== */

if (
    document.getElementById(
        "addIncomeBtn"
    )
) {

    document.getElementById(
        "addIncomeBtn"
    ).addEventListener(
        "click",
        function () {

            openTransactionForm(
                "income"
            );

        }
    );

}


if (
    document.getElementById(
        "addExpenseBtn"
    )
) {

    document.getElementById(
        "addExpenseBtn"
    ).addEventListener(
        "click",
        function () {

            openTransactionForm(
                "expense"
            );

        }
    );

}


if (
    document.getElementById(
        "closeTransactionForm"
    )
) {

    document.getElementById(
        "closeTransactionForm"
    ).addEventListener(
        "click",
        closeTransactionForm
    );

}


if (saveTransactionBtn) {

    saveTransactionBtn.addEventListener(
        "click",
        saveTransaction
    );

}


/* ========================================
   SEARCH & FILTER
======================================== */

if (transactionSearch) {

    transactionSearch.addEventListener(
        "input",
        showTransactions
    );

}


if (transactionFilter) {

    transactionFilter.addEventListener(
        "change",
        showTransactions
    );

}


/* ========================================
   NAVIGATION
======================================== */

function switchScreen(screenId) {

    const screens =
        document.querySelectorAll(
            ".screen"
        );

    screens.forEach(
        function (screen) {

            screen.classList.remove(
                "active"
            );

        }
    );


    const target =
        document.getElementById(
            screenId
        );

    if (target) {

        target.classList.add(
            "active"
        );

    }


    const navItems =
        document.querySelectorAll(
            ".nav-item"
        );

    navItems.forEach(
        function (item) {

            item.classList.toggle(
                "active",
                item.dataset.screen ===
                    screenId
            );

        }
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


document
    .querySelectorAll(".nav-item")
    .forEach(
        function (item) {

            item.addEventListener(
                "click",
                function () {

                    switchScreen(
                        item.dataset.screen
                    );

                }
            );

        }
    );


/* View All */

if (
    document.getElementById(
        "viewAllTransactionsBtn"
    )
) {

    document.getElementById(
        "viewAllTransactionsBtn"
    ).addEventListener(
        "click",
        function () {

            switchScreen(
                "cashboxScreen"
            );

        }
    );

}


/* Header Settings */

if (
    document.getElementById(
        "headerSettingsBtn"
    )
) {

    document.getElementById(
        "headerSettingsBtn"
    ).addEventListener(
        "click",
        function () {

            switchScreen(
                "settingsScreen"
            );

        }
    );

}



/* ========================================
   CHANGE PIN
======================================== */

if (
    document.getElementById(
        "changePinBtn"
    )
) {

    document.getElementById(
        "changePinBtn"
    ).addEventListener(
        "click",
        function () {

            pinChangeModal.classList.add(
                "show"
            );

        }
    );

}


if (
    document.getElementById(
        "closePinChangeModal"
    )
) {

    document.getElementById(
        "closePinChangeModal"
    ).addEventListener(
        "click",
        function () {

            closeModal(
                pinChangeModal
            );

        }
    );

}


if (
    document.getElementById(
        "savePinBtn"
    )
) {

    document.getElementById(
        "savePinBtn"
    ).addEventListener(
        "click",
        function () {

            const oldPin =
                document.getElementById(
                    "oldPinInput"
                ).value.trim();

            const newPin =
                document.getElementById(
                    "newPinInput"
                ).value.trim();

            const confirmPin =
                document.getElementById(
                    "confirmPinInput"
                ).value.trim();

            const message =
                document.getElementById(
                    "changePinMessage"
                );


            if (oldPin !== getPin()) {

                message.textContent =
                    "Current PIN is incorrect.";

                return;

            }


            if (
                !/^\d{4}$/.test(newPin)
            ) {

                message.textContent =
                    "New PIN must be exactly 4 digits.";

                return;

            }


            if (newPin !== confirmPin) {

                message.textContent =
                    "New PINs do not match.";

                return;

            }


            localStorage.setItem(
                "rsg_pin",
                newPin
            );


            message.textContent =
                "PIN changed successfully.";

            document.getElementById(
                "oldPinInput"
            ).value = "";

            document.getElementById(
                "newPinInput"
            ).value = "";

            document.getElementById(
                "confirmPinInput"
            ).value = "";

        }
    );

}


/* ========================================
   LOCK APP
======================================== */

if (
    document.getElementById(
        "lockAppBtn"
    )
) {

    document.getElementById(
        "lockAppBtn"
    ).addEventListener(
        "click",
        function () {

            sessionStorage.removeItem(
                "rsg_unlocked"
            );

            showLockScreen();

        }
    );

}


/* ========================================
   BACKUP
======================================== */

if (
    document.getElementById(
        "backupBtn"
    )
) {

    document.getElementById(
        "backupBtn"
    ).addEventListener(
        "click",
        function () {

            const backup = {

                app:
                    "RSG Business Manager",

                version:
                    "3.0",

                createdAt:
                    new Date().toISOString(),

                pin:
                    getPin(),

                transactions:
                    transactions

            };


            const json =
                JSON.stringify(
                    backup,
                    null,
                    2
                );


            const blob =
                new Blob(
                    [json],
                    {
                        type:
                            "application/json"
                    }
                );


            const url =
                URL.createObjectURL(
                    blob
                );


            const link =
                document.createElement(
                    "a"
                );

            link.href = url;

            link.download =
                "RSG_Backup.json";

            document.body.appendChild(
                link
            );

            link.click();

            link.remove();

            URL.revokeObjectURL(
                url
            );

        }
    );

}


/* ========================================
   RESTORE
======================================== */

if (restoreFileInput) {

    restoreFileInput.addEventListener(
        "change",
        function (event) {

            const file =
                event.target.files[0];

            if (!file) {
                return;
            }

            const reader =
                new FileReader();

            reader.onload =
                function () {

                    try {

                        const backup =
                            JSON.parse(
                                reader.result
                            );

                        if (
                            !backup ||
                            !Array.isArray(
                                backup.transactions
                            )
                        ) {

                            alert(
                                "Invalid RSG backup file."
                            );

                            return;
                        }

                        const confirmed =
                            confirm(
                                "Restore this backup? Current data will be replaced."
                            );

                        if (!confirmed) {
                            return;
                        }

                        transactions =
                            backup.transactions;

                        saveData();

                        if (backup.pin) {

                            localStorage.setItem(
                                "rsg_pin",
                                backup.pin
                            );

                        }

                        updateEverything();

                        alert(
                            "Data restored successfully."
                        );

                    } catch (error) {

                        console.error(
                            "Restore error:",
                            error
                        );

                        alert(
                            "Could not read the backup file."
                        );

                    }

                };

            reader.readAsText(file);

            event.target.value = "";

        }
    );

}


/* ========================================
   CLOSE MODALS BY BACKDROP
======================================== */

document
    .querySelectorAll(".modal")
    .forEach(
        function (modal) {

            modal.addEventListener(
                "click",
                function (event) {

                    if (
                        event.target === modal
                    ) {

                        closeModal(modal);

                    }

                }
            );

        }
    );


/* ========================================
   KEYBOARD ESC
======================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key !== "Escape") {
            return;
        }

        closeModal(detailsModal);
        closeModal(deleteModal);
        closeModal(pinChangeModal);

    }
);


/* ========================================
   SPLASH
======================================== */

function startApp() {

    loadData();

    setDefaultPinIfNeeded();


    setTimeout(
        function () {

            if (splashScreen) {

                splashScreen.style.display =
                    "none";

            }


            const unlocked =
                sessionStorage.getItem(
                    "rsg_unlocked"
                );


            if (unlocked === "true") {

                showMainApp();

            } else {

                showLockScreen();

            }


            updateEverything();

        },
        1500
    );

}


/* ========================================
   INITIALIZE
======================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        startApp();

    }
);

// ========================================
// PWA — SERVICE WORKER
// ========================================

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js")
            .then(function () {
                console.log("RSG Service Worker registered.");
            })
            .catch(function (error) {
                console.error(
                    "Service Worker registration failed:",
                    error
                );
            });
    });
}
