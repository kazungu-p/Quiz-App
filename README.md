#live demo

📘 Quiz App – React + Vite

A simple and interactive multiple-choice quiz application built using React, Vite, and modern JavaScript.
Users can answer questions, get instant feedback (correct/wrong), view their final score, and reset the quiz.

🚀 Features

✔ Multiple-choice questions
✔ Instant feedback on answer selection
✔ Score tracking
✔ Next question navigation
✔ Final results screen
✔ Reset to start over
✔ Clean and responsive UI
✔ Lightweight and fast (powered by Vite)

🛠️ Tech Stack
Technology	Purpose
React	Building the UI
Vite	Fast development environment
JavaScript (ES6+)	Logic + functionality
CSS	Styling the interface

📂 Project Structure
src/
 ├── assets/
 │    └── data.js        # Quiz questions
 ├── components/
 │    └── Quiz/          # Quiz component folder
 │         ├── Quiz.jsx
 │         └── Quiz.css
 ├── App.jsx
 └── main.jsx

public/

📦 Installation & Setup

Follow these steps to run the project locally:

1️⃣ Clone the repository
git clone <your-repo-url>

2️⃣ Move into the project folder
cd your-project-name

3️⃣ Install dependencies
npm install

4️⃣ Start development server
npm run dev


Vite will start the app and give you a local URL (usually http://localhost:5173
).

🧠 How It Works

The app loads questions from data.js.

When a user selects an answer:

The chosen option highlights green if correct, red if wrong.

Incorrect answers also highlight the correct option.

The Next button loads the following question.

After the final question, the user sees their total score.

A Reset button restarts the entire quiz.


🔧 Available Scripts
npm run dev

Runs the app in development mode.

npm run build

Builds the app for production.

npm run preview

Previews the production build locally.

📜 License

This project is open-source and available under the MIT License.
You are free to modify and distribute it.

🤝 Contributions

Contributions, issues, and feature requests are welcome.
Feel free to open a pull request or create an issue.

⭐ Show Support

If you like this project, please consider starring the repo ⭐ on GitHub!
