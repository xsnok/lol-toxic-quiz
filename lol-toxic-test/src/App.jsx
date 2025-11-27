import "./App.css";
// App.jsx
import React, { useState } from "react";

const questions = [
  // 1. Ping Spam
  "Spam-pinged '?' on your jungler after dying?",
  "Pinged 'on my way' but ghosted?",
  "Spam-pinged a teammate's ability?",
  "Pinged stolen CS with '?'",
  "Ping-spammed during a teamfight?",

  // 2. Chat Flaming & Blaming
  "Typed 'jg diff' to blame jungler?",
  "Said 'uninstall' to a teammate?",
  "Called someone a 'feeder' publicly?",
  "Typed 'ez' mid‑game?",
  "Blamed support for 'no vision'?",

  // 3. Early FF/FF Spam
  "Typed 'gg' at 5 minutes?",
  "Spammed '/ff' at 15 min?",
  "Begged 'surrender now' early?",
  "Said 'ff bot diff'?",
  "Voted yes on every early FF?",

  // 4. Rage Quitting & AFK
  "Left after dying 3x?",
  "Went AFK in fountain?",
  "DC'd loading screen?",
  "Quit champ select on bad picks?",
  "Stayed AFK after tilting?",

  // 5. Inting & Griefing
  "Intentionally fed under tower?",
  "Stole jungler camps?",
  "Ran it down mid?",
  "Bought troll items?",
  "KS'd then fed back kills?",

  // 6. BM & Taunting
  "Spam-emoted /d on enemies?",
  "Laugh-spammed over kills?",
  "Typed 'ez' post-game?",
  "Dance-emoted in enemy face?",
  "BM'd with question mark emote?",

  // 7. Dodging & Smurfing
  "Dodged bad enemy picks?",
  "Smurfed to stomp low elo?",
  "Dodged 3+ queues in a row?",
  "Made smurfs for one-tricks?",
  "Boosted a friend?",

  // 8. Post-Game Abuse
  "Reported whole team after loss?",
  "Typed 'uninstall all' in lobby?",
  "Mass-reported one player?",
  "Left negative OP.GG review?",
  "Blocked everyone post-tilt?",

  // 9. Voice Chat Toxicity
  "Yelled slurs in VC?",
  "Rage-screamed at teammates?",
  "Mic-spammed music?",
  "Threatened IRL?",
  "Called out accents/race?",

  // 10. Slurs & Extreme Hate
  "Used racial slurs?",
  "Dropped homophobic slurs?",
  "Said 'kys' or suicide bait?",
  "Threatened doxxing?",
  "Got chat-banned repeatedly?",
];

const results = [
  {
    max: 5,
    title: "� Pure Support Main – Saint Level,
    img: "https://i.imgur.com/yzg1d7H.png",
  ,
  {
    max: 15,
    title: "� Slightly Toxic – Yasuo Player Energy,
    img: "https://i.imgur.com/O9pIv6t.png",
  ,
  {
    max: 30,
    title: "� Problematic – Rengar One-Trick Vibes,
    img: "https://i.imgur.com/7s6fLwJ.png",
  ,
  {
    max: 45,
    title: "� Extremely Toxic – Classic LoL Player,
    img: "https://i.imgur.com/3h5n4bY.png",
  ,
  {
    max: 50,
    title: "☠️ PERMA-BANNED ENERGY – You Are The Reason Riot Made /muteall",
    img: "https://i.imgur.com/3h5n4bY.png",
  },
;

export default function App() {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => setSubmitted(true);

  const score = answers.reduce((acc, val) => acc + (val === 1 ? 1 : 0), 0);
  const result =
    results.find((r) => score <= r.max) || results[results.length - 1];

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "20px auto",
        textAlign: "center",
        fontFamily: "Arial",
      }}
    >
      <h1>How Toxic Are You? – LoL Edition</h1>

      {!submitted ? (
        <div>
          <div
            style={{
              textAlign: "left",
              maxHeight: "70vh",
              overflowY: "scroll",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "10px",
            }}
          >
            {questions.map((q, i) => (
              <div key={i} style={{ marginBottom: "15px" }}>
                <p style={{ marginBottom: "5px" }}>
                  {i + 1}. {q}
                </p>
                <button
                  onClick={() => handleChange(i, 1)}
                  style={{
                    marginRight: "5px",
                    backgroundColor: answers[i] === 1 ? "#f7c843" : "#eee",
                  }}
                >
                  Yes �
                </button>
                <button
                  onClick={() => handleChange(i, 0)}
                  style={{
                    backgroundColor: answers[i] === 0 ? "#f7c843" : "#eee",
                  }}
                >
                  No �
                </button>
              </div>
            �
          </div>
          <button
            onClick={handleSubmit}
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              fontSize: "18px",
            }}
          >
            Submit Quiz
          </button>
        </div>
       : (
        <div>
          <h2>
            Your Toxicity Score: {score} / {questions.length}
          </h2>
          <h2>{result.title}</h2>
          <img
            src={result.img}
            alt="Result"
            style={{ marginTop: 20, borderRadius: 10, maxWidth: 300 }}
          />
          <p style={{ marginTop: 15 }}>Refresh to try again �</p>
        </div>
    </div>
       }