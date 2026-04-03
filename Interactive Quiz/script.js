const quizData = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "OS"],
        answer: "Markup Language"
    },
    {
        question: "Which is used for styling?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: "CSS"
    },
    {
        question: "Which language is used for web interactivity?",
        options: ["C++", "Python", "JavaScript", "Java"],
        answer: "JavaScript"
    },
    {
        question: "What does CPU stand for?",
        options: ["Central Process Unit", "Central Processing Unit", "Computer Unit", "Control Unit"],
        answer: "Central Processing Unit"
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        answer: "<a>"
    }
];

let currentQuestion = 0;
let score = 0;
let selected = "";

const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    let q = quizData[currentQuestion];
    questionEl.innerText = q.question;

    optionsEl.forEach((btn, index) => {
        btn.innerText = q.options[index];
        btn.classList.remove("selected");
        btn.onclick = () => selectOption(btn);
    });
}

function selectOption(button) {
    optionsEl.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    selected = button.innerText;
}

nextBtn.onclick = () => {
    if (selected === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;
    selected = "";

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    document.querySelector(".quiz-container").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("scoreText").innerText = "Score: " + score + "/5";

    let msg = "";
    if (score === 5) msg = "Excellent!";
    else if (score >= 3) msg = "Good!";
    else msg = "Try Again!";

    document.getElementById("message").innerText = msg;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("result").classList.add("hidden");
    document.querySelector(".quiz-container").classList.remove("hidden");
    loadQuestion();
}

loadQuestion();