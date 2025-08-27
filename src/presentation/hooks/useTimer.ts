import { useState, useEffect, useCallback, useRef } from "react";
import { Timer } from "../../domain/entities/Timer";
import { TimerService } from "../../domain/services/TimerService";
import type { TimerSession, TimerStats } from "../../shared/types";
import { DEFAULT_TIMER_SETTINGS } from "../../shared/constants/timerConstants";
import { formatTime } from "../../shared/utils/timeUtils";

/**
 * タイマー機能を提供するカスタムフック
 */
export const useTimer = () => {
    const [timer, setTimer] = useState<Timer>(
        () => new Timer(DEFAULT_TIMER_SETTINGS)
    );
    const [timerService, setTimerService] = useState<TimerService>(
        () => new TimerService(timer)
    );
    const [currentSession, setCurrentSession] = useState<TimerSession>(
        timer.getCurrentSession()
    );
    const [stats, setStats] = useState<TimerStats>(timerService.getStats());
    const [formattedTime, setFormattedTime] = useState<string>(
        formatTime(timer.getRemainingTime())
    );

    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // タイマーサービスを更新
    useEffect(() => {
        setTimerService(new TimerService(timer));
    }, [timer]);

    // セッション情報を更新
    useEffect(() => {
        setCurrentSession(timer.getCurrentSession());
        setFormattedTime(formatTime(timer.getRemainingTime()));
        setStats(timerService.getStats());
    }, [timer, timerService]);

    // タイマーの更新処理
    const tick = useCallback(() => {
        timerService.tickTimer();
        setCurrentSession(timer.getCurrentSession());
        setFormattedTime(formatTime(timer.getRemainingTime()));
        setStats(timerService.getStats());
    }, [timerService, timer]);

    // タイマー開始
    const startTimer = useCallback(() => {
        timerService.startTimer();
        setCurrentSession(timer.getCurrentSession());

        // インターバルを開始
        if (!intervalRef.current) {
            intervalRef.current = setInterval(tick, 1000);
        }
    }, [timerService, timer, tick]);

    // タイマー一時停止
    const pauseTimer = useCallback(() => {
        timerService.pauseTimer();
        setCurrentSession(timer.getCurrentSession());

        // インターバルを停止
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, [timerService, timer]);

    // タイマーリセット
    const resetTimer = useCallback(() => {
        timerService.resetTimer();
        setCurrentSession(timer.getCurrentSession());
        setFormattedTime(formatTime(timer.getRemainingTime()));

        // インターバルを停止
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, [timerService, timer]);

    // 次のセッションに進む
    const nextSession = useCallback(() => {
        timerService.nextSession();
        setCurrentSession(timer.getCurrentSession());
        setFormattedTime(formatTime(timer.getRemainingTime()));

        // インターバルを停止
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, [timerService, timer]);

    // 設定を更新
    const updateSettings = useCallback(
        (settings: {
            workDuration: number;
            shortBreakDuration: number;
            longBreakDuration: number;
            longBreakInterval: number;
        }) => {
            const newTimer = new Timer(settings);
            setTimer(newTimer);
        },
        []
    );

    // コンポーネントのアンマウント時にインターバルをクリーンアップ
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    // セッション完了時の処理
    useEffect(() => {
        if (timerService.isSessionCompleted()) {
            // インターバルを停止
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }

            // 通知を送信（実装予定）
            // showNotification();
        }
    }, [timerService]);

    return {
        // 状態
        currentSession,
        stats,
        formattedTime,
        isRunning: timerService.isRunning(),
        isPaused: timerService.isPaused(),
        isIdle: timerService.isIdle(),
        isCompleted: timerService.isSessionCompleted(),

        // アクション
        startTimer,
        pauseTimer,
        resetTimer,
        nextSession,
        updateSettings,

        // ユーティリティ
        getRemainingTime: () => timer.getRemainingTime(),
        getSessionType: () => timer.getSessionType(),
        getTimerState: () => timer.getState(),
    };
};
