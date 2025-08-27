// script.js

// 1. Define your array of excuses
const excuses = [
    "I got stuck in the blood pressure machine at the grocery store.",
    "I ate cat food instead of tuna and am deathly ill.",
    "There is a free giveaway at Starbucks, and the line is really long.",
    "I accidentally glued myself to the ceiling.",
    "a flock of particularly aggressive geese has blockaded my driveway.",
    "my psychic told me not to leave the house",
    "winning is everything and I'm currently in a staring contest with a squirrel",
    "I slept on my arms funny and they are still asleep.",
    "I woke up in a parallel universe where Tuesdays don't exist.",
    "I'm pretty high right now and I might start hallucinating",
    "the pizza I ordered is late, and I have to be home to pay for it",
    "I had a dream my cat died and I am afraid to leave her alone.",
    "I have to go to the beach because the doctor told me I needed more Vitamin D",
    "I'm waiting for my pet rock to finish its morning meditation.",
    "I'm stuck in a time loop, and it's always Saturday.",
    "my imaginary friend is having a bad day, and I need to comfort them.",
    "My goldfish is ill.",
    "the stairs were removed from my second-story walk-up due to a condo violation.",
    "a wild boar escaped its vehicle on the interstate and caused a traffic jam.",
    "my kids changed all the clocks in the house.",
    "I've been abducted by aliens, but they promised to bring me back by next week.",
    "I'm stuck in a roundabout.",
    "my wife put all my underwear in the washer."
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