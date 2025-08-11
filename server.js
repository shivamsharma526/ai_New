const app = require("./src/app");
const { createServer } = require("http")
const { Server } = require("socket.io");
const main = require("./src/services/ai.service")
require('dotenv').config()
const PORT = process.env.PORT || 3000
app.get("/", (req, res) => {
    res.send("hello world")
})

const chatHistroy = [
    {
        role: "user",
        parts: [{ text: "who was the PM of INDIA in 2019 ?" }]
    },
    {
        role: "model",
        parts: [{ text: "the prime minister of india in 2019 was **Narendra modi**" }]
    }

];
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "*"
    }
});

io.on("connection", (socket) => {
    console.log("A user connect")


    socket.on("disconnect", () => {
        console.log("user is disconnect")
    })
    socket.on("message", async (data) => {
        chatHistroy.push({
            role: "user",
            parts: [{ text: data }]
        })
        const res = await main(chatHistroy);
        const prompt = `${res}\n\nAdd suitable emojis at the end of sentences.`;
        let d = socket.emit("ai_response", prompt)

    })
});

httpServer.listen(PORT, () => { console.log(PORT) });