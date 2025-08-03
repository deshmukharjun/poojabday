import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from "firebase/firestore";
import Confetti from 'react-confetti';
import Game from './Game';

const POOJA_PASSWORD = "meow123";
const POOJA_IMAGE_URL = '/pooja.png'; // Updated to use the local image

function PoojaView() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [password, setPassword] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      const fetchSubmissions = async () => {
        try {
          const querySnapshot = await getDocs(collection(db, "pooja_submissions"));
          const submissionsData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));

          const shuffledSubmissions = submissionsData.sort(() => Math.random() - 0.5);

          setSubmissions(shuffledSubmissions);
        } catch (err) {
          setError('Failed to fetch submissions.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchSubmissions();
    }
  }, [isLoggedIn]);

  const startConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 10000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === POOJA_PASSWORD) {
      setIsLoggedIn(true);
      startConfetti();
    } else {
      alert('Incorrect password!');
    }
  };

  const handleStartGame = () => {
    setGameStarted(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="bg-pastel-bg min-h-screen flex items-center justify-center font-mono text-pastel-text">
        <div className="w-full max-w-sm p-6 space-y-6 bg-pastel-card rounded-xl shadow-lg border-2 border-pastel-border text-center">
          <h2 className="text-3xl font-bold uppercase tracking-wider text-pastel-pink drop-shadow-md">
            Enter Password
          </h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-soft-gray p-2 rounded border border-pastel-border focus:outline-none focus:ring-2 focus:ring-pastel-pink text-pastel-text"
              placeholder="Password"
            />
            <button
              type="submit"
              className="w-full py-2 px-4 bg-pastel-pink text-pastel-card font-bold rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider"
            >
              Enter
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (isLoggedIn && !gameStarted) {
    return (
      <div className="bg-pastel-bg min-h-screen p-8 text-pastel-text font-mono flex flex-col items-center justify-center text-center">
        {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} />}
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wider text-pastel-pink drop-shadow-md animate-pulse">
          Happy Bday Pooja!
        </h1>
        <img
          src={POOJA_IMAGE_URL}
          alt="Pooja Pixel Art"
          className="mt-8 mb-8 mx-auto w-54 h-54 md:w-64 md:h-64 object-cover rounded-xl border-4 border-pastel-border animate-fade-in"
        />
        {loading ? (
            <p className="mt-4 text-xl text-pastel-text">Loading submissions...</p>
        ) : (
            <button
              onClick={handleStartGame}
              className="py-3 px-8 mt-6 bg-pastel-pink text-pastel-card font-bold text-lg rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider animate-bounce"
            >
              Play Game!
            </button>
        )}
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-soft-red">{error}</div>;
  }

  return <Game submissions={submissions} />;
}

export default PoojaView;