import React from "react";
import "./TimerControls.css";

interface TimerControlsProps {
    isRunning: boolean;
    isPaused: boolean;
    isCompleted: boolean;
    isIdle: boolean;
    onStart: () => void;
    onPause: () => void;
    onReset: () => void;
    onNext: () => void;
}

export const TimerControls: React.FC<TimerControlsProps> = ({
    isRunning,
    isPaused,
    isCompleted,
    isIdle,
    onStart,
    onPause,
    onReset,
    onNext,
}) => {
    return (
        <div className="timer-controls">
            <div className="timer-controls__buttons">
                {/* 開始/一時停止ボタン */}
                {(isIdle || isPaused) && (
                    <button
                        className="timer-controls__button timer-controls__button--start"
                        onClick={onStart}
                        aria-label="タイマーを開始"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M8 5v14l11-7z" />
                        </svg>
                        開始
                    </button>
                )}

                {isRunning && (
                    <button
                        className="timer-controls__button timer-controls__button--pause"
                        onClick={onPause}
                        aria-label="タイマーを一時停止"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                        </svg>
                        一時停止
                    </button>
                )}

                {/* リセットボタン */}
                {(isRunning || isPaused) && (
                    <button
                        className="timer-controls__button timer-controls__button--reset"
                        onClick={onReset}
                        aria-label="タイマーをリセット"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
                        </svg>
                        リセット
                    </button>
                )}

                {/* 次のセッションボタン */}
                {isCompleted && (
                    <button
                        className="timer-controls__button timer-controls__button--next"
                        onClick={onNext}
                        aria-label="次のセッションに進む"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z" />
                        </svg>
                        次のセッション
                    </button>
                )}
            </div>
        </div>
    );
};
