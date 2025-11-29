"use strict";

let currentNumber = 0;
let instance;

class Counter {
    constructor() { }

    /**
     * Returns the singleton instance of the Counter class.
     * If an instance does not already exist, a new one is created.
     * This ensures that only one instance of Counter is used
     * throughout the application.
     *
     * @returns {Counter} The singleton instance of the Counter class.
     */
    static getInstance() {
        if (!instance) {
            instance = new Counter();
        }

        return instance;
    }

    /**
     * Increments the currentNumber by one and returns the updated value.
     *
     * @returns {number} The updated value of currentNumber after incrementing.
     */
    increase() {
        return ++currentNumber;
    }

    /**
     * Decrements the currentNumber by one and returns the updated value.
     *
     * @returns {number} The updated value of currentNumber after decrementing.
     */
    decrease() {
        return --currentNumber;
    }
}

const counterObject = Counter.getInstance();
const countFrozen = Object.freeze(counterObject);

export default countFrozen;
