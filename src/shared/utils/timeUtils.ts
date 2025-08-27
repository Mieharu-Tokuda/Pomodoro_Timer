import { TIME_CONSTANTS } from "../constants/timerConstants";

/**
 * 秒数を分:秒形式の文字列に変換
 * @param seconds 秒数
 * @returns "MM:SS"形式の文字列
 */
export const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / TIME_CONSTANTS.SECONDS_PER_MINUTE);
    const remainingSeconds = seconds % TIME_CONSTANTS.SECONDS_PER_MINUTE;

    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
};

/**
 * 分を秒に変換
 * @param minutes 分
 * @returns 秒数
 */
export const minutesToSeconds = (minutes: number): number => {
    return minutes * TIME_CONSTANTS.SECONDS_PER_MINUTE;
};

/**
 * 秒を分に変換
 * @param seconds 秒数
 * @returns 分
 */
export const secondsToMinutes = (seconds: number): number => {
    return seconds / TIME_CONSTANTS.SECONDS_PER_MINUTE;
};

/**
 * 残り時間の割合を計算
 * @param remainingTime 残り時間（秒）
 * @param totalTime 総時間（秒）
 * @returns 0-1の間の値
 */
export const calculateProgress = (
    remainingTime: number,
    totalTime: number
): number => {
    if (totalTime === 0) return 0;
    return Math.max(0, Math.min(1, (totalTime - remainingTime) / totalTime));
};

/**
 * 現在時刻から指定秒数後の時刻を取得
 * @param seconds 追加する秒数
 * @returns Dateオブジェクト
 */
export const getFutureTime = (seconds: number): Date => {
    return new Date(
        Date.now() + seconds * TIME_CONSTANTS.MILLISECONDS_PER_SECOND
    );
};

/**
 * 2つの時刻の差を秒数で取得
 * @param startTime 開始時刻
 * @param endTime 終了時刻
 * @returns 秒数
 */
export const getTimeDifferenceInSeconds = (
    startTime: Date,
    endTime: Date
): number => {
    return Math.floor(
        (endTime.getTime() - startTime.getTime()) /
            TIME_CONSTANTS.MILLISECONDS_PER_SECOND
    );
};
