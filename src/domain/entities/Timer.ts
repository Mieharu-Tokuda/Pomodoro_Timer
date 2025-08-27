import type { TimerState, SessionType, TimerSession } from "../../shared/types";
import {
    TIMER_STATES,
    SESSION_TYPES,
} from "../../shared/constants/timerConstants";
import { minutesToSeconds } from "../../shared/utils/timeUtils";

export class Timer {
    private session: TimerSession;
    private settings: {
        workDuration: number;
        shortBreakDuration: number;
        longBreakDuration: number;
        longBreakInterval: number;
    };

    constructor(settings: {
        workDuration: number;
        shortBreakDuration: number;
        longBreakDuration: number;
        longBreakInterval: number;
    }) {
        this.settings = settings;
        this.session = this.createNewSession(SESSION_TYPES.WORK);
    }

    /**
     * 新しいセッションを作成
     */
    private createNewSession(type: SessionType): TimerSession {
        const duration = this.getDurationForSessionType(type);
        return {
            id: this.generateSessionId(),
            type,
            duration,
            remainingTime: duration,
            state: TIMER_STATES.IDLE,
        };
    }

    /**
     * セッションタイプに応じた時間を取得
     */
    private getDurationForSessionType(type: SessionType): number {
        switch (type) {
            case SESSION_TYPES.WORK:
                return minutesToSeconds(this.settings.workDuration);
            case SESSION_TYPES.SHORT_BREAK:
                return minutesToSeconds(this.settings.shortBreakDuration);
            case SESSION_TYPES.LONG_BREAK:
                return minutesToSeconds(this.settings.longBreakDuration);
            default:
                return minutesToSeconds(this.settings.workDuration);
        }
    }

    /**
     * セッションIDを生成
     */
    private generateSessionId(): string {
        return `session_${Date.now()}_${Math.random()
            .toString(36)
            .substr(2, 9)}`;
    }

    /**
     * タイマーを開始
     */
    public start(): void {
        if (
            this.session.state === TIMER_STATES.IDLE ||
            this.session.state === TIMER_STATES.PAUSED
        ) {
            this.session.state = TIMER_STATES.RUNNING;
            this.session.startTime = new Date();
        }
    }

    /**
     * タイマーを一時停止
     */
    public pause(): void {
        if (this.session.state === TIMER_STATES.RUNNING) {
            this.session.state = TIMER_STATES.PAUSED;
        }
    }

    /**
     * タイマーをリセット
     */
    public reset(): void {
        this.session.remainingTime = this.session.duration;
        this.session.state = TIMER_STATES.IDLE;
        this.session.startTime = undefined;
        this.session.endTime = undefined;
    }

    /**
     * タイマーを更新（1秒進める）
     */
    public tick(): void {
        if (
            this.session.state === TIMER_STATES.RUNNING &&
            this.session.remainingTime > 0
        ) {
            this.session.remainingTime--;

            if (this.session.remainingTime === 0) {
                this.session.state = TIMER_STATES.COMPLETED;
                this.session.endTime = new Date();
            }
        }
    }

    /**
     * 次のセッションに進む
     */
    public nextSession(): void {
        const nextType = this.getNextSessionType();
        this.session = this.createNewSession(nextType);
    }

    /**
     * 次のセッションタイプを決定
     */
    private getNextSessionType(): SessionType {
        // 現在のセッションが作業セッションの場合
        if (this.session.type === SESSION_TYPES.WORK) {
            // 長い休憩の条件をチェック（簡易実装）
            // 実際のアプリケーションでは、完了したセッション数を追跡する必要があります
            return SESSION_TYPES.SHORT_BREAK;
        }

        // 現在のセッションが休憩セッションの場合
        return SESSION_TYPES.WORK;
    }

    /**
     * 現在のセッション情報を取得
     */
    public getCurrentSession(): TimerSession {
        return { ...this.session };
    }

    /**
     * タイマーの状態を取得
     */
    public getState(): TimerState {
        return this.session.state;
    }

    /**
     * 残り時間を取得
     */
    public getRemainingTime(): number {
        return this.session.remainingTime;
    }

    /**
     * セッションタイプを取得
     */
    public getSessionType(): SessionType {
        return this.session.type;
    }

    /**
     * 設定を更新
     */
    public updateSettings(settings: {
        workDuration: number;
        shortBreakDuration: number;
        longBreakDuration: number;
        longBreakInterval: number;
    }): void {
        this.settings = settings;
        // 現在のセッションがアイドル状態の場合、新しい設定でリセット
        if (this.session.state === TIMER_STATES.IDLE) {
            this.session = this.createNewSession(this.session.type);
        }
    }
}
