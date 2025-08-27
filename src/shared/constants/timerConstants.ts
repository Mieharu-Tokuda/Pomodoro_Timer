import type { TimerSettings } from "../types";

// デフォルトのタイマー設定
export const DEFAULT_TIMER_SETTINGS: TimerSettings = {
    workDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4,
} as const;

// タイマーの状態
export const TIMER_STATES = {
    IDLE: "idle",
    RUNNING: "running",
    PAUSED: "paused",
    COMPLETED: "completed",
} as const;

// セッションタイプ
export const SESSION_TYPES = {
    WORK: "work",
    SHORT_BREAK: "shortBreak",
    LONG_BREAK: "longBreak",
} as const;

// ローカルストレージのキー
export const STORAGE_KEYS = {
    TIMER_SETTINGS: "pomodoro_timer_settings",
    TIMER_STATS: "pomodoro_timer_stats",
    NOTIFICATION_SETTINGS: "pomodoro_notification_settings",
} as const;

// 通知メッセージ
export const NOTIFICATION_MESSAGES = {
    WORK_COMPLETE: "作業時間が終了しました！休憩を取りましょう。",
    BREAK_COMPLETE: "休憩時間が終了しました！作業を再開しましょう。",
    SESSION_COMPLETE: "セッションが完了しました！",
} as const;

// 時間関連の定数
export const TIME_CONSTANTS = {
    SECONDS_PER_MINUTE: 60,
    MILLISECONDS_PER_SECOND: 1000,
    UPDATE_INTERVAL: 1000, // 1秒ごとに更新
} as const;
