import { TIME_CONSTANTS } from "../../shared/constants/timerConstants";

/**
 * 時間を表現する値オブジェクト
 */
export class Duration {
    private readonly seconds: number;

    constructor(seconds: number) {
        if (seconds < 0) {
            throw new Error("Duration cannot be negative");
        }
        this.seconds = Math.floor(seconds);
    }

    /**
     * 分からDurationを作成
     */
    static fromMinutes(minutes: number): Duration {
        return new Duration(minutes * TIME_CONSTANTS.SECONDS_PER_MINUTE);
    }

    /**
     * 秒からDurationを作成
     */
    static fromSeconds(seconds: number): Duration {
        return new Duration(seconds);
    }

    /**
     * 秒数を取得
     */
    getSeconds(): number {
        return this.seconds;
    }

    /**
     * 分数を取得
     */
    getMinutes(): number {
        return Math.floor(this.seconds / TIME_CONSTANTS.SECONDS_PER_MINUTE);
    }

    /**
     * 残り秒数を取得
     */
    getRemainingSeconds(): number {
        return this.seconds % TIME_CONSTANTS.SECONDS_PER_MINUTE;
    }

    /**
     * 時間を文字列形式で取得（MM:SS）
     */
    toString(): string {
        const minutes = this.getMinutes();
        const seconds = this.getRemainingSeconds();
        return `${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;
    }

    /**
     * 時間を減算
     */
    subtract(other: Duration): Duration {
        return new Duration(Math.max(0, this.seconds - other.seconds));
    }

    /**
     * 時間を加算
     */
    add(other: Duration): Duration {
        return new Duration(this.seconds + other.seconds);
    }

    /**
     * ゼロかどうかを判定
     */
    isZero(): boolean {
        return this.seconds === 0;
    }

    /**
     * 等価性を判定
     */
    equals(other: Duration): boolean {
        return this.seconds === other.seconds;
    }

    /**
     * より小さいかどうかを判定
     */
    isLessThan(other: Duration): boolean {
        return this.seconds < other.seconds;
    }

    /**
     * より大きいかどうかを判定
     */
    isGreaterThan(other: Duration): boolean {
        return this.seconds > other.seconds;
    }
}
