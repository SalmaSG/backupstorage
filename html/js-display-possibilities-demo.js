// JavaScript Display Possibilities Demo
// This script is used by js-display-possibilities-demo.html.

function getDisplayExampleMessage() {
    return 'JavaScript can show text in the console, alerts, and the page DOM.';
}

function buildWhereToMessage() {
    return [
        'JavaScript runs in many places: browser, server, mobile apps, and smart devices.',
        'In the browser it updates page content, handles user actions, and works with HTML and CSS.',
        'On the server, Node.js runs JavaScript for APIs and backend logic.',
        'In apps, JavaScript can drive desktop or mobile user interfaces.',
    ].join('\n');
}

function runDisplayDemo() {
    const output = document.getElementById('output');
    const whereOutput = document.getElementById('where-to-output');
    const favoriteNumbers = [3, 7, 11];
    const person = { name: 'Ava', role: 'Student', level: 'Beginner' };

    output.textContent = '';
    output.textContent += '1. console.log() output appears in the browser developer console.' + '\n';
    output.textContent += '2. alert() shows a popup alert window.' + '\n';
    output.textContent += '3. DOM output updates the page content below the button.' + '\n\n';

    console.log('Console message: JavaScript is running.');
    console.log('Favorite numbers:', favoriteNumbers);
    console.table(person);

    alert(getDisplayExampleMessage());

    output.textContent += '4. Example values:' + '\n';
    output.textContent += `   Name: ${person.name}` + '\n';
    output.textContent += `   Role: ${person.role}` + '\n';
    output.textContent += `   Favorite numbers: ${favoriteNumbers.join(', ')}` + '\n';

    whereOutput.textContent = buildWhereToMessage();
}

const runButton = document.getElementById('run-demo-button');
if (runButton) {
    runButton.addEventListener('click', runDisplayDemo);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const button = document.getElementById('run-demo-button');
        if (button) {
            button.addEventListener('click', runDisplayDemo);
        }
    });
} else {
    if (runButton) {
        runButton.addEventListener('click', runDisplayDemo);
    }
}
