const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const VERIFY_TOKEN = "myverifytoken";
const ACCESS_TOKEN = "EAAQ4pK6v6joBQZC7CJiWO9GUdyKiePYBZCkfFTMYy1sQWkBYeT5aEKkg5ZAAsSoa00ZAS8tJLSlfp1hO9jHZBuxu86YLDJillz11ZBzs7u0T08BPNconY6lM0aYcOLEYP7a7J5ZCTL0ue6O9i1peq38YVYjadwrauTQwzSDAkpHMV3phuvU3ZCEhqy8zW8ddEgZDZD";
const PHONE_NUMBER_ID = "957859254083216";

// Webhook verification
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === VERIFY_TOKEN) {
    console.log("Webhook verified!");
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Receive messages
app.post("/webhook", async (req, res) => {
  try {
    const message = req.body.entry[0].changes[0].value.messages[0];
    const from = message.from;
    const text = message.text.body;

    console.log("User said:", text);

    await axios.post(
      `https://graph.facebook.com/v22.0/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: from,
        text: { body: "Hello 👋 Welcome to Knowledge Innovations Real Estate. How can I help you today?" }
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.sendStatus(200);
  } catch (error) {
    console.log("Error:", error.response?.data || error.message);
    res.sendStatus(500);
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
