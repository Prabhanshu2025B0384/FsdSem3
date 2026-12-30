const EventEmitter = require('events');

class FakeElement extends EventEmitter {
  constructor(tag, id) {
    super();
    this.tag = tag;
    this.id = id;
  }

  addEventListener(eventType, callback) {
    this.on(eventType, callback);
  }

  trigger(eventType, data = {}) {
    const event = {
      type: eventType,
      target: { tag: this.tag, id: this.id },
      data,
      time: new Date().toISOString()
    };
    this.emit(eventType, event);
  }
}

const searchBox = new FakeElement('input', 'search-box');
const saveButton = new FakeElement('button', 'save-btn');

searchBox.addEventListener('input', (event) => {
  console.log(`${event.type} on #${event.target.id}: "${event.data.value}"`);
});

saveButton.addEventListener('click', (event) => {
  console.log(`${event.type} on #${event.target.id} at ${event.time}`);
});

searchBox.trigger('input', { value: 'Node.js Events' });
saveButton.trigger('click');
