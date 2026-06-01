# 🛡️ Phishing Awareness Bot

An interactive web application designed to educate users about phishing attacks and test their ability to identify suspicious emails. This bot helps improve cybersecurity awareness through hands-on learning and quizzes.

## Features

- **Interactive Quiz System**: Test your ability to identify phishing emails vs legitimate ones
- **Educational Content**: Learn about different types of phishing attacks and how to protect yourself
- **Statistics Tracking**: Monitor your progress and improvement over time
- **Modern UI**: Beautiful, responsive design that works on all devices
- **Real-world Examples**: Practice with realistic phishing scenarios

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## How to Use

1. **Quiz Tab**: 
   - Click "Start Quiz" to begin testing your phishing detection skills
   - Review each email carefully
   - Click "Phishing" or "Legitimate" based on your assessment
   - Get immediate feedback and explanations
   - Track your score as you progress

2. **Learn Tab**:
   - Read educational content about phishing
   - Learn about red flags to watch for
   - Understand different types of phishing attacks
   - Discover best practices for protection

3. **Statistics Tab**:
   - View your quiz completion history
   - Track your average and best scores
   - Monitor your improvement over time

## Project Structure

```
phishing-awareness-bot/
├── server.js          # Express server and API routes
├── package.json       # Node.js dependencies
├── public/
│   ├── index.html     # Main HTML file
│   ├── styles.css     # Styling
│   └── app.js         # Frontend JavaScript
└── README.md          # This file
```

## API Endpoints

- `GET /api/quizzes` - Get all quiz questions
- `GET /api/quizzes/:id` - Get a specific quiz question
- `POST /api/check-answer` - Submit an answer and get feedback
- `GET /api/education` - Get educational content

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Storage**: LocalStorage for statistics

## Security Features

- Input sanitization
- XSS protection
- Safe email content display

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## License

MIT License - feel free to use this project for educational purposes.

## Educational Purpose

This tool is designed for educational and awareness purposes only. It helps users learn to identify phishing attempts in a safe, controlled environment.

---

**Stay Safe Online!** 🛡️

