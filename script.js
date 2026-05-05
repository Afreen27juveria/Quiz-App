const questions =[
    {
        question: "What is the capital of France?",
        answers:[
            {text: "Berlin", correct: false},
            {text: "Madrid", correct: false},
            {text: "Paris", correct: true},
            {text: "Rome", correct: false},
        ] 
    },
    {
        question: "What is the largest planet in our solar system?",
        answers:[
            {text: "Earth", correct: false},
            {text: "Jupiter", correct: true},
            {text: "Mars", correct: false},
            {text: "Saturn", correct: false},
        ]
    },
    {
        question: "Who wrote 'To Kill a Mockingbird'?",
        answers:[
            {text: "Harper Lee", correct: true},
            {text: "Mark Twain", correct: false},
            {text: "Ernest Hemingway", correct: false},
            {text: "F. Scott Fitzgerald", correct: false},  
        ]
    },
    {
        question: "What is the chemical symbol for water?",
        answers:[
            {text: "H2O", correct: true},
            {text: "O2", correct: false},
            {text: "CO2", correct: false},
            {text: "NaCl", correct: false},
        ]
    }, 
    {
        question: "Which country is known as the Land of the Rising Sun?",
        answers:[
            {text: "China", correct: false},
            {text: "Japan", correct: true},
            {text: "South Korea", correct: false},
            {text: "Thailand", correct: false},
        ]
    },
    {
        question: "What is the smallest prime number?",
        answers:[
            {text: "0", correct: false},
            {text: "1", correct: false},
            {text: "2", correct: true},
            {text: "3", correct: false},
        ]
    },
    {
        question: "Who painted the Mona Lisa?",
        answers:[
            {text: "Vincent van Gogh", correct: false},
            {text: "Pablo Picasso", correct: false},
            {text: "Leonardo da Vinci", correct: true},
            {text: "Michelangelo", correct: false},
        ]   
    },
    {
        question: "What is the largest mammal?",            
        answers:[
            {text: "Elephant", correct: false},
            {text: "Blue Whale", correct: true},    
            {text: "Giraffe", correct: false},
            {text: "Hippopotamus", correct: false},
        ]
    }
];


const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
});
}


function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else{
        showScore();
    }
}


nextButton.addEventListener("click", () =>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
startQuiz();
    }
});

startQuiz();