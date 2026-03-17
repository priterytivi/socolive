const express = require("express");
const axios = require("axios");

const app = express();

app.get("/thapcam.m3u", async (req, res) => {
    try {
        const { data } = await axios.get("https://pub-26bab83910ab4b5781549d12d2f0ef6f.r2.dev/thapcam.json");

        let m3u = "#EXTM3U\n\n";

        data.forEach((item, i) => {
            const name = item.title || `Match ${i}`;
            const stream = item.stream || item.link;

            if (!stream) return;

            m3u += `#EXTINF:-1 group-title="Thapcam",${name}\n`;
            m3u += `${stream}\n\n`;
        });

        res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
        res.send(m3u);

    } catch (e) {
        res.send("ERROR");
    }
});

app.listen(3000, () => console.log("http://localhost:3000/thapcam.m3u"));
