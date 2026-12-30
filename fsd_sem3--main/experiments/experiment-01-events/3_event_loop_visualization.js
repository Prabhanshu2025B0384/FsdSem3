console.log('1. Sync start');

setTimeout(() => {
  console.log('5. setTimeout (0ms)');
}, 0);

setImmediate(() => {
  console.log('6. setImmediate');
});

Promise.resolve().then(() => {
  console.log('4. Promise microtask');
});

process.nextTick(() => {
  console.log('3. process.nextTick');
});

console.log('2. Sync end');
