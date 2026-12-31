const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "tes hitt bro @zeuszjir"
    });
});

module.exports = app;
