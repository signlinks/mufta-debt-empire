
"use strict";

/*
    MUFTA'S DEBT EMPIRE
    Lunch Outstanding Recovery System
*/

// Outstanding entries
const outstandingEntries = [
    {
        description: "Lunch",
        period: "6 Days",
        amount: 2800
    },
    {
        description: "Lunch",
        period: "Last Friday",
        amount: 550
    },
    {
        description: "Lunch",
        period: "Yesterday",
        amount: 280
    },
    {
        description: "Lunch",
        period: "Today",
        amount: 290
    }
];

// Format amounts in Pakistani Rupees
function formatCurrency(amount) {
    return "Rs. " + amount.toLocaleString("en-PK") + "/-";
}

// Render the outstanding table
function displayOutstanding() {

    const tableBody = document.getElementById("outstanding-list");
    const totalElement = document.getElementById("total-amount");

    if (!tableBody || !totalElement) {
        console.error("Required HTML elements were not found.");
        return;
    }

    tableBody.innerHTML = "";

    let total = 0;

    outstandingEntries.forEach((entry, index) => {

        total += entry.amount;

        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        numberCell.textContent = index + 1;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = entry.description;

        const periodCell = document.createElement("td");
        periodCell.textContent = entry.period;

        const amountCell = document.createElement("td");
        amountCell.textContent = formatCurrency(entry.amount);

        row.append(
            numberCell,
            descriptionCell,
            periodCell,
            amountCell
        );

        tableBody.appendChild(row);
    });

    totalElement.textContent = formatCurrency(total);

    console.log("Outstanding total:", total);
}

// Toast notification
let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Build a friendly reminder message
function getReminderMessage() {

    const total = outstandingEntries.reduce(
        (sum, item) => sum + item.amount,
        0
    );

    return [
        "🚨 OFFICIAL NOTICE FOR MUFTA SHEHZAD 🚨",
        "",
        "ابے مفتے! دے دے پیسے 😂",
        "",
        "Your lunch outstanding:",
        "",
        ...outstandingEntries.map(item =>
            `${item.period}: ${formatCurrency(item.amount)}`
        ),
        "",
        `TOTAL OUTSTANDING: ${formatCurrency(total)}`,
        "",
        "کھانا کھا لیا، اب بل بھی ادا کر دو بھائی! 🤣"
    ].join("\n");
}

// Share reminder
async function shareReminder() {

    const message = getReminderMessage();

    const shareData = {
        title: "Mufta's Debt Empire 😂",
        text: message,
        url: window.location.href
    };

    try {

        if (navigator.share) {

            await navigator.share(shareData);

        } else if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(message);

            showToast("Reminder copied! Send it to Mufta 😂");

        } else {

            window.prompt("Copy this reminder and send it to Mufta:", message);
        }

    } catch (error) {

        if (error.name !== "AbortError") {
            console.error("Sharing failed:", error);
            showToast("Please use the copy option in your browser.");
        }
    }
}

// Promise button
function promiseToPay() {

    const messages = [
        "اچھا مفتے! بہانے بند، پیسے شروع! 😂",
        "قسم سے لنچ یاد ہے، بل بھی یاد رکھو! 🤣",
        "وعدہ نہیں، اب ادائیگی چاہیے! 💸",
        "ہوٹل والا تمہارا انتظار کر رہا ہے! 🍔",
        "مفتے بھائی! اکاؤنٹ زیرو کرو! 😂"
    ];

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    showToast(randomMessage);

    launchConfetti();
}

// Simple confetti effect
function launchConfetti() {

    const emojis = ["💸", "💰", "😂", "🍔", "🎉"];

    for (let i = 0; i < 25; i++) {

        const item = document.createElement("span");

        item.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-35px";
        item.style.fontSize = (18 + Math.random() * 18) + "px";
        item.style.zIndex = "9999";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const duration = 2000 + Math.random() * 2000;

        item.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(110vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in"
            }
        );

        setTimeout(() => item.remove(), duration);
    }
}

// Print or save as PDF
function printOutstanding() {
    window.print();
}

// Attach button events
document.addEventListener("DOMContentLoaded", () => {

    displayOutstanding();

    document
        .getElementById("share-btn")
        .addEventListener("click", shareReminder);

    document
        .getElementById("print-btn")
        .addEventListener("click", printOutstanding);

    document
        .getElementById("promise-btn")
        .addEventListener("click", promiseToPay);

});
