(() => {
  const quizQuestions = [
    {
      question: "What is Ismayil's favorite sport?",
      answers: ["Chess", "Basketball", "Tennis", "Football"],
      correctAnswer: 0,
      explanation: "Chess is Ismayil's favorite sport."
    },
    {
      question: "Which school did Ismayil graduate from?",
      answers: ["ADA School", "FRITL", "Landau", "ADA University"],
      correctAnswer: 0,
      explanation: "Ismayil graduated from ADA School."
    },
    {
      question: "What is Ismayil's major?",
      answers: ["Computer Science", "Business", "Mathematics", "Engineering"],
      correctAnswer: 0,
      explanation: "Ismayil studies Computer Science."
    }
  ];

  const startScreen = document.querySelector("[data-about-quiz-start]");
  const gameScreen = document.querySelector("[data-about-quiz-game]");
  const resultsScreen = document.querySelector("[data-about-quiz-results]");
  const startButton = document.querySelector("[data-about-quiz-start-button]");
  const replayButton = document.querySelector("[data-about-quiz-replay]");
  const nextButton = document.querySelector("[data-about-quiz-next]");
  const progressText = document.querySelector("[data-about-quiz-progress-text]");
  const scoreText = document.querySelector("[data-about-quiz-score]");
  const progress = document.querySelector("[data-about-quiz-progress]");
  const progressBar = document.querySelector("[data-about-quiz-progress-bar]");
  const questionText = document.querySelector("[data-about-quiz-question]");
  const optionsContainer = document.querySelector("[data-about-quiz-options]");
  const feedback = document.querySelector("[data-about-quiz-feedback]");
  const feedbackTitle = document.querySelector("[data-about-quiz-feedback-title]");
  const feedbackExplanation = document.querySelector("[data-about-quiz-feedback-explanation]");
  const finalScore = document.querySelector("[data-about-quiz-final-score]");
  const resultMessage = document.querySelector("[data-about-quiz-result-message]");
  const announcement = document.querySelector("[data-about-quiz-announcement]");

  if (!startScreen || !gameScreen || !resultsScreen || !startButton) {
    return;
  }

  let currentQuestionIndex = 0;
  let score = 0;
  let answerSelected = false;

  const showScreen = (screen) => {
    [startScreen, gameScreen, resultsScreen].forEach((item) => {
      item.hidden = item !== screen;
    });
  };

  const getResultMessage = () => {
    if (score === quizQuestions.length) {
      return "Excellent! You know Ismayil very well.";
    }
    if (score >= Math.ceil(quizQuestions.length * 0.67)) {
      return "Great job! You know quite a lot about Ismayil.";
    }
    if (score > 0) {
      return "Good try! A little more exploring and you will know him even better.";
    }
    return "Keep learning! You can play again and discover more about Ismayil.";
  };

  const renderQuestion = () => {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const questionNumber = currentQuestionIndex + 1;

    answerSelected = false;
    progressText.textContent = `Question ${questionNumber} of ${quizQuestions.length}`;
    scoreText.textContent = `Score: ${score}`;
    progress.setAttribute("aria-valuemax", String(quizQuestions.length));
    progress.setAttribute("aria-valuenow", String(questionNumber));
    progressBar.style.width = `${(questionNumber / quizQuestions.length) * 100}%`;
    questionText.textContent = currentQuestion.question;
    optionsContainer.replaceChildren();
    feedback.hidden = true;
    nextButton.hidden = true;
    announcement.textContent = `Question ${questionNumber} of ${quizQuestions.length}`;

    currentQuestion.answers.forEach((answer, answerIndex) => {
      const optionButton = document.createElement("button");
      optionButton.type = "button";
      optionButton.className = "about-quiz-option";
      optionButton.textContent = `${String.fromCharCode(65 + answerIndex)}. ${answer}`;
      optionButton.dataset.answerIndex = String(answerIndex);
      optionButton.addEventListener("click", selectAnswer);
      optionsContainer.appendChild(optionButton);
    });

    questionText.focus();
  };

  const selectAnswer = (event) => {
    if (answerSelected) {
      return;
    }

    answerSelected = true;
    const selectedButton = event.currentTarget;
    const selectedIndex = Number(selectedButton.dataset.answerIndex);
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.correctAnswer;
    const optionButtons = optionsContainer.querySelectorAll(".about-quiz-option");

    optionButtons.forEach((button) => {
      button.disabled = true;
      const buttonIndex = Number(button.dataset.answerIndex);
      if (buttonIndex === currentQuestion.correctAnswer) {
        button.classList.add("is-correct");
      }
    });

    if (isCorrect) {
      score += 1;
      feedbackTitle.textContent = "Correct!";
      selectedButton.classList.add("is-correct");
      announcement.textContent = "Correct answer.";
    } else {
      selectedButton.classList.add("is-incorrect");
      feedbackTitle.textContent = "Not quite.";
      announcement.textContent = "Incorrect answer.";
    }

    scoreText.textContent = `Score: ${score}`;
    feedbackExplanation.textContent = currentQuestion.explanation;
    feedback.hidden = false;
    nextButton.textContent =
      currentQuestionIndex === quizQuestions.length - 1 ? "Show Results" : "Next Question";
    nextButton.hidden = false;
    nextButton.focus();
  };

  const showResults = () => {
    showScreen(resultsScreen);
    finalScore.textContent = `${score} / ${quizQuestions.length}`;
    resultMessage.textContent = getResultMessage();
    announcement.textContent = `Quiz complete. You scored ${score} out of ${quizQuestions.length}.`;
  };

  const startQuiz = () => {
    currentQuestionIndex = 0;
    score = 0;
    showScreen(gameScreen);
    renderQuestion();
  };

  startButton.addEventListener("click", startQuiz);

  replayButton.addEventListener("click", () => {
    startQuiz();
  });

  nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      currentQuestionIndex += 1;
      renderQuestion();
      return;
    }
    showResults();
  });
})();
