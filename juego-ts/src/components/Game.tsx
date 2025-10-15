import { useState, useEffect } from 'react';
import Balloon from './Balloon';

type BalloonType = {
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
};

function Game() {
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isPlaying, setIsPlaying] = useState(false);
    const [balloons, setBalloons] = useState<BalloonType[]>([]);

    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'];

    const createBalloon = (): BalloonType => ({
        id: Date.now() + Math.random(),
        x: Math.random() * (window.innerWidth - 50),
        y: Math.random() * (window.innerHeight - 150),
        size: Math.floor(Math.random() * 50) + 25,
        color: colors[Math.floor(Math.random() * colors.length)],
    });

    const startGame = () => {
        setScore(0);
        setTimeLeft(30);
        setIsPlaying(true);
        setBalloons([createBalloon(), createBalloon()]);
    };

    const popBalloon = (id: number) => {
        if (!isPlaying) return;
        setBalloons((current) => [
            ...current.filter((b) => b.id !== id),
            createBalloon(),
        ]);
        setScore((s) => s + 1);
    };

    useEffect(() => {
        if (!isPlaying) return;
        
        const timer = setInterval(() => {
            setTimeLeft((time) => {
                if (time <= 1) {
                    setIsPlaying(false);
                    setBalloons([]);
                    return 0;
                }
                return time - 1;
            });
        }, 1000);

        const balloonInterval = setInterval(() => {
            setBalloons((current) => {
                const newBalloons = current.filter((b) =>
                    current.some((balloon) => balloon.id === b.id)
                );
                return [...newBalloons, createBalloon()];
            });
        }, 3000);

        return () => {
            clearInterval(timer);
            clearInterval(balloonInterval);
        };
    }, [isPlaying]);

    return (
        <div className="game-container">
            <div className="game-info">
                <div className="score">Puntos: {score}</div>
                <div className="timer">Tiempo: {timeLeft}</div>
                {!isPlaying && (
                    <button className="start-button" onClick={startGame}>
                        {timeLeft === 30 ? 'Comenzar' : 'Jugar de Nuevo'}
                    </button>
                )}
            </div>

            {balloons.map((balloon) => (
                <Balloon
                    key={balloon.id}
                    id={balloon.id}
                    x={balloon.x}
                    y={balloon.y}
                    size={balloon.size}
                    color={balloon.color}
                    onPop={popBalloon}
                />
            ))}

            {!isPlaying && timeLeft === 0 && (
                <div className="game-over">
                    <h2>¡Fin del juego!</h2>
                    <p>Puntaje: {score}</p>
                </div>
            )}
        </div>
    );
}

export default Game;