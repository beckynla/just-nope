# Product Requirements Document: Just Nope (MVP)

**Project:** Just Nope
**Version:** 1.0
**Date:** August 27, 2025

## 1. Overview

Just Nope is a minimalist, humorous web app that interactively completes the sentence, "I really want to come to work today but...". By clicking a button, the user generates a funny, random excuse that finishes the thought, creating a single, seamless sentence. The app's goal is to provide a quick, satisfying laugh through a clever and simple user interface.

## 2. Target Audience

This app is for office workers, students, and anyone with a job and a sense of humor. The ideal user appreciates witty, interactive web toys and the universal feeling of occasionally needing a great excuse.

## 3. MVP Scope & Features

The MVP is focused on delivering the "sentence completion" experience perfectly.

**IN SCOPE for MVP:**

*   **Single-Page, Single-Sentence UI:**
    *   A static text phrase on the page that reads: "I really want to come to work today but "
    *   An inline button immediately following the text that reads: "Just Nope".
*   **Core "Sentence Completion" Functionality:**
    *   When the "Just Nope" button is clicked, it will disappear and be instantly replaced by a randomly selected excuse from a pre-written list.
    *   The result is a single, complete sentence formatted as normal text.
*   **Replayability:**
    *   After an excuse is generated, a **"No, for real tho"** button will appear on the page below the sentence to allow the user to reset the app and generate a new excuse without reloading.
*   **Content:**
    *   A pre-written list of 15-20 excuses stored directly in the code.
*   **Design:**
    *   A clean, simple, and mobile-responsive layout that ensures the sentence reads naturally on all screen sizes.

**OUT OF SCOPE for MVP:**

*   Sharing functionality (no copy button, no social media links).
*   User accounts or logins.
*   Saving or "favoriting" excuses.
*   User-submitted excuses.
*   Different categories of excuses.
*   Animations or complex visual effects.
*   Real-time AI excuse generation.

## 4. User Flow 🚶‍♂️➡️

The user journey is designed to be interactive and satisfying:

1.  **Arrive:** The user lands on the page and sees the incomplete sentence:
    `I really want to come to work today but [ Just Nope ]`
2.  **Action:** The user clicks the "Just Nope" button.
3.  **Result:** The button vanishes and is replaced by text, completing the sentence. A **"No, for real tho"** button appears elsewhere on the page.
    `I really want to come to work today but a flock of particularly aggressive geese has blockaded my driveway.`
    `[ No, for real tho ]`
4.  **Repeat:** The user can click the **"No, for real tho"** button, which resets the UI back to the state in Step 1, ready to generate a new excuse.

## 5. Technical Implementation Details

This section outlines the specific code structure and logic for the MVP.

### Step 1: Build the Structure (The HTML - `index.html`)

**Goal:** Create the sentence, the initial button, a placeholder for the excuse, and the hidden "No, for real tho" button.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Just Nope</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <p>I really want to come to work today but <span id="excuse-area"><button id="nope-button">Just Nope</button></span></p>
    <button id="reset-button" class="hidden">No, for real tho</button>

    <script src="script.js"></script>
</body>
</html>
```

### Step 2: Style the Elements (The CSS - `style.css`)

**Goal:** Provide basic styling and hide/show functionality for elements.

```css
body {
    font-family: sans-serif;
    background-color: #f0f0f0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    padding: 20px;
    text-align: center;
}

.hidden {
    display: none;
}

button {
    padding: 10px 20px;
    font-size: 1em;
    cursor: pointer;
    border: none;
    border-radius: 5px;
    background-color: #007bff;
    color: white;
    transition: background-color 0.3s ease;
}

button:hover {
    background-color: #0056b3;
}

p {
    font-size: 1.5em;
    line-height: 1.5;
    max-width: 800px;
}

#excuse-area {
    display: inline; /* Ensures the excuse or button stays inline with the text */
}
```

### Step 3: Implement the Logic (The JavaScript - `script.js`)

**Goal:** Make the buttons work, generate random excuses, and manage UI state.

```javascript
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
```# just-nope
