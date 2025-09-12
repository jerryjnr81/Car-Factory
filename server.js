import express from "express";
const app = express();
const port = 1500;

app.use(express.json());









//Jerry Update

app.get ("/", (req, res) => {
    res.send("Welcome to the student portial");
})


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})