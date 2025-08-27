import React from "react";
import { TimerDisplay } from "../components/Timer/TimerDisplay";
import { TimerControls } from "../components/Timer/TimerControls";
import { useTimer } from "../hooks/useTimer";
import "./TimerPage.css";

export const TimerPage: React.FC = () => {
    const {
        currentSession,
        stats,
        formattedTime,
        isRunning,
        isPaused,
        isIdle,
        isCompleted,
        startTimer,
        pauseTimer,
        resetTimer,
        nextSession,
    } = useTimer();

    return (
        <div className="timer-page">
            <div className="timer-page__container">
                <header className="timer-page__header">
                    <h1 className="timer-page__title">ポモドーロタイマー</h1>
                    <p className="timer-page__subtitle">
                        集中力を高める時間管理ツール
                    </p>
                </header>

                <main className="timer-page__main">
                    <TimerDisplay
                        formattedTime={formattedTime}
                        sessionType={currentSession.type}
                        isRunning={isRunning}
                        isCompleted={isCompleted}
                    />

                    <TimerControls
                        isRunning={isRunning}
                        isPaused={isPaused}
                        isCompleted={isCompleted}
                        isIdle={isIdle}
                        onStart={startTimer}
                        onPause={pauseTimer}
                        onReset={resetTimer}
                        onNext={nextSession}
                    />
                </main>

                <footer className="timer-page__footer">
                    <div className="timer-page__stats">
                        <div className="timer-page__stat">
                            <span className="timer-page__stat-label">
                                完了セッション
                            </span>
                            <span className="timer-page__stat-value">
                                {stats.totalWorkSessions}
                            </span>
                        </div>
                        <div className="timer-page__stat">
                            <span className="timer-page__stat-label">
                                作業時間
                            </span>
                            <span className="timer-page__stat-value">
                                {Math.floor(stats.totalWorkTime / 60)}分
                            </span>
                        </div>
                        <div className="timer-page__stat">
                            <span className="timer-page__stat-label">
                                現在のストリーク
                            </span>
                            <span className="timer-page__stat-value">
                                {stats.currentStreak}
                            </span>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};
