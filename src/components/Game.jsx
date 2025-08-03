import React, { useState } from 'react';

function Game({ submissions }) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const handleNextCard = () => {
    setIsRevealed(false);
    setCurrentCardIndex((prevIndex) => (prevIndex + 1) % submissions.length);
  };

  const handlePrevCard = () => {
    setIsRevealed(false);
    setCurrentCardIndex((prevIndex) => (prevIndex - 1 + submissions.length) % submissions.length);
  };

  const currentSubmission = submissions[currentCardIndex];

  return (
    <div className="bg-pastel-bg min-h-screen p-8 text-pastel-text font-mono flex flex-col items-center">
      <div className="w-full max-w-sm md:max-w-xl text-center mb-8 mt-12 md:mt-20">
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wider text-pastel-pink drop-shadow-md">
          Guess The Person
        </h1>
      </div>

      {submissions.length === 0 && (
        <p className="text-center mt-20 text-2xl text-pastel-text">
          No submissions found yet. Tell your friends to hurry up!
        </p>
      )}

      {submissions.length > 0 && (
        <div className="w-full max-w-sm md:max-w-xl p-6 bg-pastel-card rounded-xl shadow-lg border-2 border-pastel-border flex flex-col items-center space-y-4">
          <div className="w-full min-h-[320px] p-4 flex flex-col justify-center items-center text-center bg-soft-gray rounded-lg border border-pastel-border transition-opacity duration-300">
            {isRevealed ? (
              <>
                <img
                  src={currentSubmission.imageUrl}
                  alt={currentSubmission.name}
                  className="w-32 h-32 object-cover rounded-full border-2 border-pastel-border mb-4"
                />
                <h3 className="text-2xl font-bold text-pastel-pink uppercase">{currentSubmission.name}</h3>
              </>
            ) : (
              <>
                <p className="text-xl mb-4 text-pastel-pink">This person met Pooja... "{currentSubmission.howTheyMet}"</p>
                <p className="text-xl">This person likes... "{currentSubmission.whatTheyLike}"</p>
                <p className="mt-8 text-sm text-pastel-text">Guess the person!</p>
              </>
            )}
          </div>

          <div className="flex space-x-4 mt-6">
            <button
              onClick={handlePrevCard}
              className="py-2 px-4 bg-pastel-pink text-pastel-card font-bold rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider"
            >
              Previous
            </button>
            <button
              onClick={() => setIsRevealed(!isRevealed)}
              className="py-2 px-4 bg-pastel-pink text-pastel-card font-bold rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider"
            >
              {isRevealed ? 'Guess again' : 'Reveal'}
            </button>
            <button
              onClick={handleNextCard}
              className="py-2 px-4 bg-pastel-pink text-pastel-card font-bold rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Game;