import { useState, useEffect } from "react";
import "./App.css";

const quizData = {
  categories: [
    {
      id: "html", title: "HTML", icon: "/img/icon-html.png", bgColor: "#FFF4F0",
      questions: [
        { question: "What does HTML stand for?", options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Links and Text Markup Language", "Home Tool Markup Language"], answer: "Hyper Text Markup Language" },
        { question: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<html>", "<url>"], answer: "<a>" },
        { question: "Which HTML element is used for the largest heading?", options: ["<head>", "<h6>", "<h1>", "<heading>"], answer: "<h1>" },
        { question: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<lb>", "<br>", "<next>"], answer: "<br>" },
        { question: "Which character is used to indicate an end tag?", options: ["*", "<", "/", "^"], answer: "/" },
        { question: "How can you make a numbered list?", options: ["<ul>", "<list>", "<ol>", "<dl>"], answer: "<ol>" },
        { question: "How can you make a bulleted list?", options: ["<ul>", "<ol>", "<list>", "<dl>"], answer: "<ul>" },
        { question: "What is the correct HTML for inserting an image?", options: ["<img alt='MyImage'>image.gif</img>", "<image src='image.gif' alt='MyImage'>", "<img src='image.gif' alt='MyImage'>", "<img href='image.gif'>"], answer: "<img src='image.gif' alt='MyImage'>" },
        { question: "Which HTML element is used to specify a footer for a document or section?", options: ["<bottom>", "<section>", "<footer>", "<aside>"], answer: "<footer>" },
        { question: "In HTML, which attribute is used to specify an alternate text for an image?", options: ["title", "alt", "src", "longdesc"], answer: "alt" }
      ]
    },
    {
      id: "css", title: "CSS", icon: "/img/icon-css.png", bgColor: "#F0FFFA",
      questions: [
        { question: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "section-color"], answer: "background-color" },
        { question: "How do you make text bold in CSS?", options: ["font-weight: bold", "text-style: bold", "font: bold", "font-bold: yes"], answer: "font-weight: bold" },
        { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Colorful Style Sheets", "Creative Style Sheets", "Computer Style Sheets"], answer: "Cascading Style Sheets" },
        { question: "Which HTML tag is used to define an internal style sheet?", options: ["<script>", "<css>", "<style>", "<html>"], answer: "<style>" },
        { question: "Which CSS property is used to change the text color of an element?", options: ["text-color", "color", "fgcolor", "font-color"], answer: "color" },
        { question: "Which CSS property controls the text size?", options: ["font-size", "text-size", "font-style", "text-style"], answer: "font-size" },
        { question: "How do you select an element with id 'demo'?", options: ["demo", ".demo", "#demo", "*demo"], answer: "#demo" },
        { question: "How do you select elements with class name 'test'?", options: ["test", "#test", "*test", ".test"], answer: ".test" },
        { question: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], answer: "static" },
        { question: "Which property is used to change the left margin of an element?", options: ["padding-left", "indent", "margin-left", "margin"], answer: "margin-left" }
      ]
    },
    {
      id: "js", title: "Javascript", icon: "/img/icon-js.png", bgColor: "#EBF0FF",
      questions: [
        { question: "Which symbol is used for comments in Javascript?", options: ["//", "/* */", "#", ""], answer: "//" },
        { question: "How do you declare a variable in JS?", options: ["v", "var/let/const", "variable", "set"], answer: "var/let/const" },
        { question: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], answer: "=" },
        { question: "What is the correct way to write a JavaScript array?", options: ["var colors = 1=('red'), 2=('green')", "var colors = ['red', 'green', 'blue']", "var colors = (1:'red', 2:'green')", "var colors = 'red', 'green', 'blue'"], answer: "var colors = ['red', 'green', 'blue']" },
        { question: "How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "def myFunction()"], answer: "function myFunction()" },
        { question: "How do you call a function named 'myFunction'?", options: ["call myFunction()", "myFunction()", "call function myFunction()", "execute myFunction()"], answer: "myFunction()" },
        { question: "How to write an IF statement in JavaScript?", options: ["if i = 5 then", "if i == 5 then", "if (i == 5)", "if i = 5"], answer: "if (i == 5)" },
        { question: "How does a FOR loop start?", options: ["for (i <= 5; i++)", "for (i = 0; i <= 5; i++)", "for i = 1 to 5", "for (i = 0; i <= 5)"], answer: "for (i = 0; i <= 5; i++)" },
        { question: "How can you add a comment in a JavaScript?", options: ["'This is a comment", "", "//This is a comment", "*This is a comment*"], answer: "//This is a comment" },
        { question: "Which event occurs when the user clicks on an HTML element?", options: ["onmouseclick", "onchange", "onclick", "onmouseover"], answer: "onclick" }
      ]
    },
    {
      id: "accessibility", title: "Accessibility", icon: "/img/icon-accessibility.png", bgColor: "#F6F0FF",
      questions: [
        { question: "Which of these color contrast ratios defines the minimum WCAG 2.1 Level AA requirement for normal text?", options: ["4.5 : 1", "3 : 1", "2.5 : 1", "5 : 1"], answer: "4.5 : 1" },
        { question: "What is the primary purpose of 'alt' text for images?", options: ["To speed up page loading", "To provide a text alternative for screen readers", "To improve image resolution", "To create a tooltip on hover"], answer: "To provide a text alternative for screen readers" },
        { question: "What does WCAG stand for?", options: ["Web Content Accessibility Guidelines", "Web Color Accessibility Guide", "Web Compliance Accessibility Group", "World Content Accessibility Guide"], answer: "Web Content Accessibility Guidelines" },
        { question: "Which HTML attribute is used to define the language of a page?", options: ["lang", "xml:lang", "language", "meta-lang"], answer: "lang" },
        { question: "What is the purpose of ARIA in web development?", options: ["To make web content more accessible to people with disabilities", "To speed up website performance", "To provide better SEO", "To style HTML elements"], answer: "To make web content more accessible to people with disabilities" },
        { question: "Which element should be used for main navigation links?", options: ["<div>", "<nav>", "<section>", "<aside>"], answer: "<nav>" },
        { question: "Screen readers usually announce the ______ of an image.", options: ["File size", "Dimensions", "Alt text", "File name"], answer: "Alt text" },
        { question: "Interactive elements (like buttons) should be reachable via ______.", options: ["Mouse only", "Keyboard (Tab key)", "Touch only", "Voice only"], answer: "Keyboard (Tab key)" },
        { question: "What is the best way to indicate a required form field accessibly?", options: ["Use color only", "Use an asterisk (*) and the 'required' attribute", "Use italic text", "Leave it to the user to guess"], answer: "Use an asterisk (*) and the 'required' attribute" },
        { question: "Captions are primarily used for which type of content?", options: ["Images", "Audio and Video", "Paragraphs", "Tables"], answer: "Audio and Video" }
      ]
    }
  ]
};

function App() {
  const [isDark, setIsDark] = useState(false);
  const [step, setStep] = useState("start");
  const [activeCategory, setActiveCategory] = useState(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.className = isDark ? "dark-theme" : "";
  }, [isDark]);

  const goHome = () => {
    setStep("start");
    setActiveCategory(null);
    setCurrentQuestionIdx(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setError("");
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0 && !submitted) {
      setCurrentQuestionIdx(prev => prev - 1);
      setSelected(null);
      setError("");
    }
  };

  const handleStart = (cat) => {
    setActiveCategory(cat);
    setStep("quiz");
  };

  const handleAction = () => {
    const currentQuestion = activeCategory.questions[currentQuestionIdx];
    if (!submitted) {
      if (!selected) return setError("Please select an answer");
      setError("");
      setSubmitted(true);
      if (selected === currentQuestion.answer) setScore(prev => prev + 1);
    } else {
      if (currentQuestionIdx + 1 < activeCategory.questions.length) {
        setCurrentQuestionIdx(prev => prev + 1);
        setSelected(null);
        setSubmitted(false);
      } else {
        setStep("result");
      }
    }
  };

  return (
    <div className="app-container">
      <div className="container">
        <header className="main-header">
            <div className="header-left">
                {step !== "start" && (
                    <button className="home-btn" onClick={goHome} title="Go to Home">🏠</button>
                )}
                {activeCategory && (
                    <div className="current-cat">
                        <span className="icon-box-small" style={{ backgroundColor: activeCategory.bgColor }}>
                          <img src={activeCategory.icon} alt="" style={{width: '30px'}} />
                        </span>
                        <h3 className="dynamic-text">{activeCategory.title}</h3>
                    </div>
                )}
            </div>
            <div className="theme-toggle" onClick={() => setIsDark(!isDark)}>
                <span>☀️</span>
                <div className={`toggle-bg ${isDark ? "active" : ""}`}><div className="toggle-circle"></div></div>
                <span>🌙</span>
            </div>
        </header>

        {step === "start" && (
          <div className="start-grid">
            <div className="text-section">
              <h1 className="main-title dynamic-text">Welcome to the <span>Frontend Quiz!</span></h1>
              <p className="subtitle">Pick a subject to get started.</p>
            </div>
            <div className="options-list">
              {quizData.categories.map((cat) => (
                <div key={cat.id} className="option-card" onClick={() => handleStart(cat)}>
                  <span className="icon-box" style={{ backgroundColor: cat.bgColor }}>
                    <img src={cat.icon} alt={cat.title} style={{width: '35px'}} />
                  </span>
                  <span className="cat-title dynamic-text">{cat.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === "quiz" && (
          <div className="quiz-grid">
            <div className="question-section">
              <p className="q-count">Question {currentQuestionIdx + 1} of {activeCategory.questions.length}</p>
              <h2 className="question-text dynamic-text">{activeCategory.questions[currentQuestionIdx].question}</h2>
              <div className="progress-bg"><div className="progress-fill" style={{ width: `${((currentQuestionIdx + 1) / activeCategory.questions.length) * 100}%` }}></div></div>
            </div>
            <div className="answers-section">
              {activeCategory.questions[currentQuestionIdx].options.map((opt, index) => {
                const letter = ["A", "B", "C", "D"][index];
                let status = "";
                if (selected === opt) status = "active";
                if (submitted && opt === activeCategory.questions[currentQuestionIdx].answer) status = "correct";
                if (submitted && selected === opt && opt !== activeCategory.questions[currentQuestionIdx].answer) status = "wrong";
                return (
                  <div key={index} className={`option-card quiz-opt ${status}`} onClick={() => !submitted && setSelected(opt)}>
                    <span className="letter-box">{letter}</span>
                    <p className="opt-text dynamic-text">{opt}</p>
                  </div>
                );
              })}
              {error && <p className="error-msg">⚠️ {error}</p>}
              
              <div className="quiz-controls">
                {currentQuestionIdx > 0 && !submitted && (
                  <button className="btn-secondary" onClick={handlePrevQuestion}>Back to Previous</button>
                )}
                <button className="btn-primary" onClick={handleAction}>
                  {submitted ? "Next Question" : "Submit Answer"}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === "result" && (
          <div className="result-grid">
            <h1 className="main-title dynamic-text">Quiz completed <span>You scored...</span></h1>
            <div className="score-container">
              <div className="score-card">
                <div className="score-header">
                  <span className="icon-box-small" style={{ backgroundColor: activeCategory.bgColor }}>
                    <img src={activeCategory.icon} alt="" style={{width: '30px'}} />
                  </span>
                  <h3 className="dynamic-text">{activeCategory.title}</h3>
                </div>
                <h2 className="big-score dynamic-text">{score}</h2>
                <p className="out-of">out of {activeCategory.questions.length}</p>
              </div>
              <button className="btn-primary" onClick={goHome}>Play Again</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default App;