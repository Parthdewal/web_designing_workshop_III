const EventEmitter = require('events');

// Task 1: Custom EventEmitter
const events = new EventEmitter();

events.on('greet', name => console.log(`Hello ${name}!`));
events.on('exit', code => console.log(`Exit code: ${code}`));

events.emit('greet', 'Parth');
events.emit('exit', 0);

// Task 2: DOM-like Event Handling
const button = new EventEmitter();

button.on('click', () => console.log('Button clicked'));
button.on('mouseover', () => console.log('Mouse over'));

button.emit('click');
button.emit('mouseover');

// Task 3: Event Loop
console.log('1. Synchronous');

setImmediate(() => {
    console.log('3. setImmediate');

    setTimeout(() => {
        console.log('4. setTimeout');
    }, 0);
});

process.nextTick(() => {
    console.log('2. process.nextTick');
});