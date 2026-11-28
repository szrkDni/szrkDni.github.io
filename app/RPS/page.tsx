'use client';

import React, { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';

type Choice = 1 | 2 | 3; // 1: Rock, 2: Paper, 3: Scissors

export default function MyFirstPage() {
  const [playerPoint, setPlayerPoint] = useState<number>(0);
  const [computerPoint, setComputerPoint] = useState<number>(0);
  const [resultText, setResultText] = useState<string>('');

  const [playerPick, setPlayerPick] = useState<Choice | null>(null);
  const [computerPick, setComputerPick] = useState<Choice | null>(null);

  const [isCounting, setIsCounting] = useState<boolean>(false);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [roundKey, setRoundKey] = useState<number>(0);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const randomNumber = (): Choice => {
    return (Math.floor(Math.random() * 3) + 1) as Choice;
  };

  const handlePlay = (selected: Choice) => {
    // Ha már fut a visszaszámlálás vagy vége a körnek, ne induljon újra
    if (isCounting || isRevealed) return;

    const compChoice = randomNumber();

    setPlayerPick(selected);
    setComputerPick(compChoice);
    setIsCounting(true);
    setRoundKey((prev) => prev + 1);

    timerRef.current = setTimeout(() => {
      setIsCounting(false);
      setIsRevealed(true);

      if (selected === compChoice) {
        setResultText('Tie');
      } else if (
        (selected === 1 && compChoice === 3) ||
        (selected === 2 && compChoice === 1) ||
        (selected === 3 && compChoice === 2)
      ) {
        setPlayerPoint((prev) => prev + 1);
        setResultText('You Won');
      } else {
        setComputerPoint((prev) => prev + 1);
        setResultText('You lost');
      }
    }, 1700);
  };

  const nextOne = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setResultText('');
    setPlayerPick(null);
    setComputerPick(null);
    setIsCounting(false);
    setIsRevealed(false);
  };

  const counts = ['Rock', 'Paper', 'Scissors'];

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.result}>{resultText}</div>

      <div className={styles.textCont}>
        <b>Points:</b>
        <div className={styles.points}>
          <p className={styles.pointText}>Player: </p>
          <p className={styles.pointText}>{playerPoint}</p>
          <p className={styles.pointText}>|</p>
          <p className={styles.pointText}>Computer: </p>
          <p className={styles.pointText}>{computerPoint}</p>
        </div>
      </div>

      <div className={`${styles.cont} ${styles.noRepCover}`}>
        {/* Visszaszámláló animáció */}
        <div className={styles.countdown} key={roundKey}>
          {isCounting &&
            counts.map((word, index) => (
              <div
                key={word}
                className={styles.count}
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                {word}
              </div>
            ))}
        </div>

        {/* Játékos oldala */}
        <div className={styles.side}>
          <div
            className={`${styles.p1} ${styles.pic} ${styles.noRepCover} ${styles.mirror} ${
              isCounting || isRevealed ? styles.noClick : styles.other
            } ${isRevealed && playerPick !== 1 ? styles.dimmed : ''}`}
            onClick={() => handlePlay(1)}
          />
          <div
            className={`${styles.p2} ${styles.pic} ${styles.noRepCover} ${styles.mirror} ${
              isCounting || isRevealed ? styles.noClick : styles.other
            } ${isRevealed && playerPick !== 2 ? styles.dimmed : ''}`}
            onClick={() => handlePlay(2)}
          />
          <div
            className={`${styles.p3} ${styles.pic} ${styles.noRepCover} ${styles.mirror} ${
              isCounting || isRevealed ? styles.noClick : styles.other
            } ${isRevealed && playerPick !== 3 ? styles.dimmed : ''}`}
            onClick={() => handlePlay(3)}
          />
        </div>

        {/* Gép oldala */}
        <div className={styles.side}>
          <div
            className={`${styles.p1} ${styles.pic} ${styles.noRepCover} ${styles.noClick} ${
              isRevealed && computerPick !== 1 ? styles.dimmed : ''
            }`}
          />
          <div
            className={`${styles.p2} ${styles.pic} ${styles.noRepCover} ${styles.noClick} ${
              isRevealed && computerPick !== 2 ? styles.dimmed : ''
            }`}
          />
          <div
            className={`${styles.p3} ${styles.pic} ${styles.noRepCover} ${styles.noClick} ${
              isRevealed && computerPick !== 3 ? styles.dimmed : ''
            }`}
          />
        </div>
      </div>

      <div className={styles.buttonWrap}>
        <button
          className={`${styles.nextButton} ${
            isRevealed ? styles.visible : styles.hidden
          }`}
          onClick={nextOne}
        >
          Next Game
        </button>
      </div>
    </div>
  );
}
