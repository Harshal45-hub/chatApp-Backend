const io = require("socket.io-client");
const readline = require("readline");

const socket = io("http://localhost:5000");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function takeMessage() {
    rl.question("Enter your message: ", (message) => {
        socket.emit("message", message);
        takeMessage();
    });
}

socket.on("connect", () => {
    console.log("Connected:", socket.id);

    socket.on("message", (message) => {
        console.log("Server:", message);
    });

    takeMessage()

});


