/** @jest-environment jsdom */
const fs = require('fs');
const path = require('path');

// 1. Load the HTML and Script before each test
const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('Week 6: Group Dashboard Functional Tests', () => {
    let scoreDisplay, incBtn, decBtn, logList;

    beforeEach(() => {
        document.documentElement.innerHTML = html.toString();
        // Clear the require cache so the script runs fresh for every test
        jest.resetModules();
        require('../script.js');

        scoreDisplay = document.getElementById('score-display');
        incBtn = document.getElementById('increment-btn'); // Ensure these IDs match your instructions
        decBtn = document.getElementById('decrement-btn');
        logList = document.getElementById('activity-log');
    });

    test('Requirement 2 & 3: Score increments and logs activity', () => {
        const initialLogCount = logList.children.length;
        
        // Simulate click
        incBtn.click();
        
        expect(scoreDisplay.innerText).toBe("1");
        expect(logList.children.length).toBeGreaterThan(initialLogCount);
    });

    test('Requirement 3: Score never goes below zero', () => {
        // Start at 0, click decrement
        decBtn.click();
        
        expect(scoreDisplay.innerText).toBe("0");
    });

    test('Requirement 4: Status toggle changes class', () => {
        const statusElement = document.getElementById('status-indicator');
        // We assume your toggle function is attached to a button or the element itself
        // Here we test the logic: calling the function or clicking a toggle button
        const toggleBtn = document.getElementById('status-toggle-btn');
        
        const hasClassInitially = statusElement.classList.contains('online');
        toggleBtn.click();
        expect(statusElement.classList.contains('online')).toBe(!hasClassInitially);
    });
});
