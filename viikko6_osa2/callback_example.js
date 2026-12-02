setTimeout(doSomething,2000);

function doSomething(){
    console.log("Demonstrating the callbacks");
}
console.log("The application is started");

setTimeout(function() {
    console.log("Anonymous function");
}, 2000);

console.log("Anonymous function");

setTimeout(() => {
    console.log("Arrow function");
}, 2000);

console.log("Arrow function");
