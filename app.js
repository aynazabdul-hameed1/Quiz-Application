// Firebase config
var firebaseConfig = {
  apiKey: "AIzaSyDlZpgrjIS8Xs0ftQiysEXZ7BsA8-9rVmw",
  authDomain: "quiz-application-6bec8.firebaseapp.com",
  databaseURL: "https://quiz-application-6bec8-default-rtdb.firebaseio.com",
  projectId: "quiz-application-6bec8",
  storageBucket: "quiz-application-6bec8.firebasestorage.app",
  messagingSenderId: "797701994191",
  appId: "1:797701994191:web:0c5d7e4da8e9c2861ee9ba"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var db = firebase.database();

// Quiz Questions
var questions = [
  {
    question: "1. Which HTML tag is used to create a hyperlink?",
    option1: "<link>",
    option2: "<a>",
    option3: "<href>",
    corrAnswer: "<a>",
  },
  {
    question: "CSS Stands for",
    option1: "Cascoding Style Sheets",
    option2: "Cascading Style Sheets",
    option3: "Cascating Style Sheets",
    corrAnswer: "Cascading Style Sheets",
  },
  {
    question: "Which tag is used for most large heading",
    option1: "<h6>",
    option2: "<h2>",
    option3: "<h1>",
    corrAnswer: "<h1>",
  },
  {
    question: "Which tag is used to make element unique ",
    option1: "id",
    option2: "class  ",
    option3: "label",
    corrAnswer: "id",
  },
  {
    question: "Any element assigned with id, can be get in css ",
    option1: "by # tag",
    option2: "by @ tag",
    option3: "by & tag",
    corrAnswer: "by # tag",
  },
  {
    question: "CSS can be used with ______ methods ",
    option1: "8",
    option2: "3",
    option3: "4",
    corrAnswer: "3",
  },
  {
    question: "In JS variable types are ____________ ",
    option1: "6",
    option2: "3",
    option3: "8",
    corrAnswer: "8",
  },
  {
    question: "In array we can use key name and value ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
  {
    question: "toFixed() is used to define length of decimal ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "True",
  },
  {
    question: "push() method is used to add element in the start of array ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
];
var quesElement = document.getElementById("ques");
var opt1 = document.getElementById("option1");
var opt2 = document.getElementById("option2");
var opt3 = document.getElementById("option3");
var nextBtn = document.getElementById("btn");

var index = 0;
var score = 0;

// Load question on page start
function loadQuestion() {
  var q = questions[index];
  quesElement.innerText = q.question;
  opt1.innerText = q.option1;
  opt2.innerText = q.option2;
  opt3.innerText = q.option3;
}

// When user selects an option
function tigger() {
  nextBtn.disabled = false;
}

// Go to next question
function next() {
  var allInputs = document.getElementsByTagName("input");

  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      var userSelectedValue = allInputs[i].value;
      var selectedOption = questions[index]["option" + userSelectedValue];
      var correctOption = questions[index]["corrAnswer"];

      if (selectedOption === correctOption) {
        score++;
      }
      allInputs[i].checked = false;
    }
  }

  nextBtn.disabled = true;
  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// Show result popup and then save in Firebase
function showResult() {
  var percent = (score / questions.length) * 100;
  var msg = "";

  if (percent >= 70) msg = "Excellent!";
  else if (percent >= 50) msg = "Good job!";
  else msg = "Try again!";

  Swal.fire({
    title: msg,
    text: "Your score: " + percent.toFixed(0) + "%",
    icon: percent >= 50 ? "success" : "error",
    confirmButtonText: "OK",
    confirmButtonColor: "#f7c948",
    background: "#fffbe6",
    color: "#6c4b00",
  }).then(() => {
    // After showing score, ask name to save result
    saveResult(percent);
  });
}

// Save result using SweetAlert input
function saveResult(scorePercent) {
  Swal.fire({
    title: "Save Your Result",
    text: "Enter your name below:",
    input: "text",
    inputPlaceholder: "Your name",
    confirmButtonText: "Save",
    confirmButtonColor: "#f7c948",
    showCancelButton: true,
    cancelButtonText: "Cancel",
    background: "#fffbe6",
    color: "#6c4b00",
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      var name = result.value.trim();

      if (name) {
        var record = db.ref("quizResults").push();
        record.set({
          name: name,
          score: scorePercent,
          date: new Date().toLocaleString(),
        });

        Swal.fire({
          title: "Saved!",
          text: "Your score (" + scorePercent.toFixed(0) + "%) has been saved successfully.",
          icon: "success",
          confirmButtonColor: "#f7c948",
          background: "#fffbe6",
          color: "#6c4b00",
        });
      }
    } else {
      Swal.fire({
        title: "Not Saved",
        text: "Your result was not saved.",
        icon: "info",
        confirmButtonColor: "#f7c948",
        background: "#fffbe6",
        color: "#6c4b00",
      });
    }
  });
}
