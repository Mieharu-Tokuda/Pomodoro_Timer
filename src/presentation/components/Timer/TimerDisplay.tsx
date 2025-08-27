import React from "react";
import { SessionType } from "../../../shared/types";
import { SESSION_TYPES } from "../../../shared/constants/timerConstants";
import "./TimerDisplay.css";

interface TimerDisplayProps {
    formattedTime: string;
    sessionType: SessionType;
    isRunning: boolean;
    isCompleted: boolean;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
    formattedTime,
    sessionType,
    isRunning,
    isCompleted,
}) => {
    const getSessionTypeLabel = (type: SessionType): string => {
        switch (type) {
            case SESSION_TYPES.WORK:
                return "作業時間";
            case SESSION_TYPES.SHORT_BREAK:
                return "短い休憩";
            case SESSION_TYPES.LONG_BREAK:
                return "長い休憩";
            default:
                return "タイマー";
        }
    };

    const getSessionTypeClass = (type: SessionType): string => {
        switch (type) {
            case SESSION_TYPES.WORK:
                return "timer-display--work";
            case SESSION_TYPES.SHORT_BREAK:
                return "timer-display--short-break";
            case SESSION_TYPES.LONG_BREAK:
                return "timer-display--long-break";
            default:
                return "";
        }
    };

    const getStatusClass = (): string => {
        if (isCompleted) return "timer-display--completed";
        if (isRunning) return "timer-display--running";
        return "timer-display--idle";
    };

    return (
        <div
            className={`timer-display ${getSessionTypeClass(
                sessionType
            )} ${getStatusClass()}`}
        >
            <div className="timer-display__session-type">
                {getSessionTypeLabel(sessionType)}
            </div>
            <div className="timer-display__time">{formattedTime}</div>
            <div className="timer-display__status">
                {isCompleted && "完了！"}
                {isRunning && "実行中..."}
                {!isRunning && !isCompleted && "待機中"}
            </div>
        </div>
    );
};
