
// Question.jsx
function Question({ question, options, handleAnswer }) {
  return (
    <div>
      <h2>{question}</h2>
      {options.map((option) => (
        <button key={option} onClick={() => handleAnswer(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

export default Question;
