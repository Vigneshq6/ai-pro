# 🎓 AI Tutor — React Chatbot

A personal AI-powered tutoring chatbot built with React and the Anthropic Claude API.

## Features
- 6 subject modes: Math, Science, History, English, Coding, General
- Real-time AI responses via Claude (claude-sonnet-4)
- Typing indicator while AI is thinking
- Auto-growing textarea input
- Keyboard shortcut: Enter to send, Shift+Enter for new line

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up your API key
Create a `.env` file in the project root:
```
REACT_APP_ANTHROPIC_API_KEY=your_api_key_here
```
Get your API key from: https://console.anthropic.com/

### 3. Start the app
```bash
npm start
```
The app will open at http://localhost:3000

---

## 📁 Project Structure
```
ai-tutor/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Message.jsx         # Single chat bubble
│   │   ├── TypingIndicator.jsx # Animated dots while AI responds
│   │   ├── SubjectCard.jsx     # Subject selection card
│   │   └── ChatInput.jsx       # Textarea + send button
│   ├── constants/
│   │   └── subjects.js         # Subject list (id, label, icon, color)
│   ├── utils/
│   │   └── api.js              # Anthropic API call + system prompt
│   ├── App.jsx                 # Main app logic + screens
│   ├── App.css                 # All styles
│   └── index.js                # React entry point
├── .env                        # Your API key (never commit this!)
├── .env.example                # Template for the .env file
├── .gitignore
└── package.json
```

---

## ⚠️ Important Security Note
The API key is used directly in the browser (client-side). This is fine for local development and personal use. For a production app, you should proxy the API call through your own backend server to keep the key secret.

---

## 🛠 Built With
- React 18
- Anthropic Claude API (claude-sonnet-4)
- Create React App
