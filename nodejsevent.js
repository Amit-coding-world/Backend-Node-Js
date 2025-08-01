const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('WaterFull', () => {
  console.log('an event occurred!');
  setTimeout(()=>{
    console.log("Please turn off the motor!Its a gentle reminder")
  },3000)
});
myEmitter.emit('WaterFull');