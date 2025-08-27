// タイマーの状態
export type TimerState = "idle" | "running" | "paused" | "completed";

// セッションタイプ
export type SessionType = "work" | "shortBreak" | "longBreak";

// タイマー設定
export interface TimerSettings {
    workDuration: number; // 分
    shortBreakDuration: number; // 分
    longBreakDuration: number; // 分
    longBreakInterval: number; // 何セッション後に長い休憩を取るか
}

// タイマーセッション
export interface TimerSession {
    id: string;
    type: SessionType;
    duration: number; // 秒
    remainingTime: number; // 秒
    state: TimerState;
    startTime?: Date;
    endTime?: Date;
}

// タイマー統計
export interface TimerStats {
    totalWorkSessions: number;
    totalBreakSessions: number;
    totalWorkTime: number; // 秒
    totalBreakTime: number; // 秒
    currentStreak: number;
}

// 通知設定
export interface NotificationSettings {
    enabled: boolean;
    sound: boolean;
    desktop: boolean;
}
