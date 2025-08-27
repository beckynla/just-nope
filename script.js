// script.js

// 1. Define your array of excuses
const excuses = [
    "my cat ate my car keys.",
    "I accidentally glued myself to the ceiling.",
    "a flock of particularly aggressive geese has blockaded my driveway.",
    "my dog ate my homework, and then my car, and then my house.",
    "I'm currently in a staring contest with a squirrel, and I'm losing.",
    "my coffee machine declared independence.",
    "I woke up in a parallel universe where Tuesdays don't exist.",
    "my spirit animal is a sloth, and it's telling me to stay in bed.",
    "I'm pretty sure my bed is a black hole, and it won't let me go.",
    "I'm training for the 'World's Laziest Person' competition.",
    "my alarm clock started singing opera, and I couldn't turn it off.",
    "I'm waiting for my pet rock to finish its morning meditation.",
    "I'm stuck in a time loop, and it's always Monday.",
    "my imaginary friend is having a bad day, and I need to comfort them.",
    "I'm allergic to mornings.",
    "I'm currently negotiating with my duvet for five more minutes.",
    "my brain is still buffering.",
    "I've been abducted by aliens, but they promised to bring me back by next week.",
    "I'm pretty sure my socks are sentient and plotting against me.",
    "I'm having an existential crisis about the meaning of spreadsheets."
];

// 2. Get references to your DOM elements
let nopeButton; // Will be assigned in initializeUI as it's dynamically created
const resetButton = document.getElementById('reset-button');
const excuseArea = document.getElementById('excuse-area');

// 3. Function to handle the "Just Nope" button click
function handleNopeClick() {
    nopeButton.classList.add('hidden'); // Hide the "Just Nope" button

    const randomIndex = Math.floor(Math.random() * excuses.length);
    const randomExcuse = excuses[randomIndex];

    excuseArea.textContent = randomExcuse; // Display the excuse

    resetButton.classList.remove('hidden'); // Show the "No, for real tho" button
}

// 4. Function to initialize or reset the UI
function initializeUI() {
    // Restore the initial HTML for the excuse area, including the button
    excuseArea.innerHTML = '<button id="nope-button">Just Nope</button>';
    nopeButton = document.getElementById('nope-button'); // Get reference to the newly created button

    // Ensure correct visibility
    nopeButton.classList.remove('hidden');
    resetButton.classList.add('hidden');

    // Attach the event listener to the (potentially new) nopeButton
    nopeButton.addEventListener('click', handleNopeClick);
}

// 5. Add event listener for the "No, for real tho" button
resetButton.addEventListener('click', initializeUI); // Clicking reset button re-initializes UI

// 6. Initialize the UI when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', initializeUI);