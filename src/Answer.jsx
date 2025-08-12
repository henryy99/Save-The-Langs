function Answer({ answerWord }) {
  const letterElements = answerWord.toUpperCase().split("");
  return (
    <div className="flex justify-center mt-[36px] gap-1 mb-[3rem]">
      {letterElements.map((letter, index) => (
        <span
          key={index}
          className=" bg-[#323232] h-[2.5rem] w-[2.5rem] border-b-2 border-[#F4F9DA] flex items-center justify-center"
        >
          {letter}
        </span>
      ))}
    </div>
  );
}

export default Answer;
