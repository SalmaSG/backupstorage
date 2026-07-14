// Introduction to JavaScript Demo
// This file explains key JavaScript concepts with simple examples.
// Add it to an HTML page and, optionally, include an element with ID "js-demo-output".

const introJavaScriptDemo = (() => {
    const lines = [];

    function output(message) {
        lines.push(message);
        const outputElement = typeof document !== 'undefined' ? document.getElementById('js-demo-output') : null;
        if (outputElement) {
            outputElement.innerHTML = lines.map(line => `<div>${line}</div>`).join('');
        } else {
            console.log(message);
        }
    }

    function clearOutput() {
        lines.length = 0;
        const outputElement = typeof document !== 'undefined' ? document.getElementById('js-demo-output') : null;
        if (outputElement) {
            outputElement.innerHTML = '';
        }
    }

    function helloWorld() {
        output('1. Hello, World!');
        output('   JavaScript is the language of the web.');
    }

    function variablesAndTypes() {
        output('2. Variables and data types:');

        const name = 'JavaScript Learner';
        let score = 100;
        const isActive = true;
        const pi = 3.14;
        const languages = ['HTML', 'CSS', 'JavaScript'];

        output(`   const name = '${name}';`);
        output(`   let score = ${score};`);
        output(`   const isActive = ${isActive};`);
        output(`   const pi = ${pi};`);
        output(`   const languages = [${languages.join(', ')}];`);
    }

    function functionsExample() {
        output('3. Functions:');

        function greet(user) {
            return `Hello, ${user}!`;
        }

        const greetArrow = user => `Welcome, ${user}!`;
        const result1 = greet('Student');
        const result2 = greetArrow('Developer');

        output(`   function greet(user) { ... } => ${result1}`);
        output(`   const greetArrow = user => ... => ${result2}`);
    }

    function objectsAndArrays() {
        output('4. Objects and arrays:');

        const person = {
            firstName: 'Alex',
            lastName: 'Rivera',
            age: 28,
            fullName() {
                return `${this.firstName} ${this.lastName}`;
            }
        };

        const todos = [
            { id: 1, text: 'Learn basics', done: true },
            { id: 2, text: 'Build a demo', done: false }
        ];

        output(`   person.fullName() => ${person.fullName()}`);
        output('   To-do items:');
        todos.forEach(todo => output(`      ${todo.id}. ${todo.text} (done: ${todo.done})`));
    }

    function conditionalsAndLoops() {
        output('5. Conditionals and loops:');

        const value = 7;
        if (value % 2 === 0) {
            output('   value is even');
        } else {
            output('   value is odd');
        }

        output('   Looping through numbers:');
        for (let i = 1; i <= 5; i += 1) {
            output(`      number ${i}`);
        }
    }

    function domInteraction() {
        if (typeof document === 'undefined') {
            output('6. DOM interaction requires a browser environment.');
            return;
        }

        const demoButton = document.getElementById('js-demo-button');
        if (demoButton) {
            demoButton.textContent = 'Run JavaScript Demo';
            demoButton.addEventListener('click', run);
            output('6. DOM interaction is ready. Click the button to run the demo again.');
        } else {
            output('6. No button found. Add an element with ID "js-demo-button" to enable interaction.');
        }
    }

    function run() {
        clearOutput();
        helloWorld();
        variablesAndTypes();
        functionsExample();
        objectsAndArrays();
        conditionalsAndLoops();
        domInteraction();
    }

    return {
        run,
        clear: clearOutput
    };
})();

// Automatically run when the script loads in a browser.
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        const outputElement = document.getElementById('js-demo-output');
        const button = document.getElementById('js-demo-button');
        if (outputElement) {
            introJavaScriptDemo.run();
        }
        if (button) {
            button.addEventListener('click', introJavaScriptDemo.run);
        }
    });
}

// Export for modern module usage if available.
if (typeof exports !== 'undefined') {
    exports.introJavaScriptDemo = introJavaScriptDemo;
}
