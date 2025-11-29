import countFrozen from "./singleton.js";

const firstBtn = document.getElementById("first");

/**
 * Handles the first button click event. Increments the value of the singleton
 * instance and logs the new value to the console.
 */
const firstBtnHandler = () => {
    let currentNum = countFrozen.increase();
    console.log(`From singleton.js: ${currentNum}`);
};

const secondBtn = document.getElementById("second");

/**
 * Handles the second button click event. Decrements the value of the singleton
 * instance and logs the new value to the console.
 */
const secondBtnHandler = () => {
    let currentNum = countFrozen.decrease();
    console.log(`From singleton.js: ${currentNum}`);
};

firstBtn?.addEventListener("click", firstBtnHandler);

secondBtn?.addEventListener("click", secondBtnHandler);
