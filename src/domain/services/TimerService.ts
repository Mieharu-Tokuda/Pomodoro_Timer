import { Timer } from "../entities/Timer";
import type { SessionType, TimerSession, TimerStats } from "../../shared/types";
import { SESSION_TYPES } from "../../shared/constants/timerConstants";

/**
 * タイマー関連のビジネスロジックを提供するドメインサービス
 */
export class TimerService {
    private timer: Timer;
    private completedSessions: TimerSession[] = [];
    private currentStreak: number = 0;

    constructor(timer: Timer) {
        this.timer = timer;
    }

    /**
     * タイマーを開始
     */
    public startTimer(): void {
        this.timer.start();
    }

    /**
     * タイマーを一時停止
     */
    public pauseTimer(): void {
        this.timer.pause();
    }

    /**
     * タイマーをリセット
     */
    public resetTimer(): void {
        this.timer.reset();
    }

    /**
     * タイマーを更新
     */
    public tickTimer(): void {
        this.timer.tick();

        // セッションが完了した場合の処理
        if (this.timer.getState() === "completed") {
            this.handleSessionCompletion();
        }
    }

    /**
     * 次のセッションに進む
     */
    public nextSession(): void {
        this.timer.nextSession();
    }

    /**
     * セッション完了時の処理
     */
    private handleSessionCompletion(): void {
        const completedSession = this.timer.getCurrentSession();
        this.completedSessions.push(completedSession);

        // ストリークの更新
        if (completedSession.type === SESSION_TYPES.WORK) {
            this.currentStreak++;
        } else {
            // 休憩セッションの場合はストリークをリセット
            this.currentStreak = 0;
        }
    }

    /**
     * 統計情報を取得
     */
    public getStats(): TimerStats {
        const workSessions = this.completedSessions.filter(
            (session) => session.type === SESSION_TYPES.WORK
        );
        const breakSessions = this.completedSessions.filter(
            (session) =>
                session.type === SESSION_TYPES.SHORT_BREAK ||
                session.type === SESSION_TYPES.LONG_BREAK
        );

        const totalWorkTime = workSessions.reduce(
            (total, session) => total + session.duration,
            0
        );
        const totalBreakTime = breakSessions.reduce(
            (total, session) => total + session.duration,
            0
        );

        return {
            totalWorkSessions: workSessions.length,
            totalBreakSessions: breakSessions.length,
            totalWorkTime,
            totalBreakTime,
            currentStreak: this.currentStreak,
        };
    }

    /**
     * 完了したセッション数を取得
     */
    public getCompletedSessionCount(): number {
        return this.completedSessions.length;
    }

    /**
     * 現在のセッション情報を取得
     */
    public getCurrentSession(): TimerSession {
        return this.timer.getCurrentSession();
    }

    /**
     * タイマーの状態を取得
     */
    public getTimerState(): string {
        return this.timer.getState();
    }

    /**
     * 残り時間を取得
     */
    public getRemainingTime(): number {
        return this.timer.getRemainingTime();
    }

    /**
     * セッションタイプを取得
     */
    public getSessionType(): SessionType {
        return this.timer.getSessionType();
    }

    /**
     * 次のセッションタイプを予測
     */
    public predictNextSessionType(): SessionType {
        const currentType = this.timer.getSessionType();

        if (currentType === SESSION_TYPES.WORK) {
            // 作業セッションの後は休憩
            // 長い休憩の条件をチェック（簡易実装）
            const workSessionCount = this.completedSessions.filter(
                (session) => session.type === SESSION_TYPES.WORK
            ).length;

            // 4セッションごとに長い休憩（実際のアプリケーションでは設定から取得）
            if (workSessionCount > 0 && workSessionCount % 4 === 0) {
                return SESSION_TYPES.LONG_BREAK;
            }
            return SESSION_TYPES.SHORT_BREAK;
        } else {
            // 休憩セッションの後は作業
            return SESSION_TYPES.WORK;
        }
    }

    /**
     * セッションが完了しているかどうかを判定
     */
    public isSessionCompleted(): boolean {
        return this.timer.getState() === "completed";
    }

    /**
     * タイマーが実行中かどうかを判定
     */
    public isRunning(): boolean {
        return this.timer.getState() === "running";
    }

    /**
     * タイマーが一時停止中かどうかを判定
     */
    public isPaused(): boolean {
        return this.timer.getState() === "paused";
    }

    /**
     * タイマーがアイドル状態かどうかを判定
     */
    public isIdle(): boolean {
        return this.timer.getState() === "idle";
    }
}
