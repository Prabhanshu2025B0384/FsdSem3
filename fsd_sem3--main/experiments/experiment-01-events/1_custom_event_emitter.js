const EventEmitter = require('events');

const appEmitter = new EventEmitter();

appEmitter.on('greet', (userName) => {
  console.log(`Hello, ${userName}! Event listener executed.`);
});

appEmitter.on('exit', (exitCode = 0) => {
  console.log(`Application closing with status code ${exitCode}.`);
});

appEmitter.emit('greet', 'Prabhanshu');
appEmitter.emit('greet', 'Developer');
appEmitter.emit('exit', 0);
