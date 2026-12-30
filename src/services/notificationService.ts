// Notification service
// Handles permissions and scheduling.
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const REMINDER_CHANNEL_ID = "skjol-reminders";
const REMINDER_TYPE = "daily-checkin-reminder";

export type NotificationPermissionResult =
    | { granted: true }
    | {
        granted: false;
        reason: "denied" | "unsupported";
    };

export type NotificationScheduleResult =
    | { scheduled: true }
    | {
        scheduled: false;
        reason: "denied" | "unsupported";
    };

// Request permission to send notifications.
export async function requestNotificationPermission():
    Promise<NotificationPermissionResult> {

    if (Platform.OS === "web") {
        return {
            granted: false,
            reason: "unsupported",
        };
    }

    // Android requires a notification channel.
    if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync(
            REMINDER_CHANNEL_ID,
            {
                name: "Daily check-in reminders",
                importance: Notifications.AndroidImportance.DEFAULT,
            }
        );
    }

    // Check existing permissions first.
    const currentPermission =
        await Notifications.getPermissionsAsync();

    const alreadyAllowed =
        currentPermission.granted ||
        currentPermission.ios?.status ===
        Notifications.IosAuthorizationStatus.PROVISIONAL;

    if (alreadyAllowed) {
        return { granted: true };
    }

    // Request permission if not already granted.
    const requestedPermission =
        await Notifications.requestPermissionsAsync();

    const permissionGranted =
        requestedPermission.granted ||
        requestedPermission.ios?.status ===
        Notifications.IosAuthorizationStatus.PROVISIONAL;

    if (!permissionGranted) {
        return {
            granted: false,
            reason: "denied",
        };
    }

    return { granted: true };
}

// Cancel previously scheduled check-in reminders.
export async function cancelDailyCheckinReminder():
    Promise<void> {

    const scheduledNotifications =
        await Notifications.getAllScheduledNotificationsAsync();

    const reminders = scheduledNotifications.filter(
        notification =>
            notification.content.data?.type === REMINDER_TYPE
    );

    await Promise.all(
        reminders.map(notification =>
            Notifications.cancelScheduledNotificationAsync(
                notification.identifier
            )
        )
    );
}

// Schedule a repeating daily reminder.
export async function scheduleDailyCheckinReminder(
    time: string
): Promise<NotificationScheduleResult> {

    const [hours, minutes] = time.split(":").map(Number);

    if (
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        hours < 0 ||
        hours > 23 ||
        minutes < 0 ||
        minutes > 59
    ) {
        throw new Error("Invalid reminder time");
    }

    const permission =
        await requestNotificationPermission();

    if (!permission.granted) {
        return {
            scheduled: false,
            reason: permission.reason,
        };
    }

    // Remove the previous reminder before scheduling another.
    await cancelDailyCheckinReminder();

    await Notifications.scheduleNotificationAsync({
        content: {
            title: "Hey, how are you feeling?",
            body: "Whenever you have time, take a moment for your daily check-in.",
            data: {
                type: REMINDER_TYPE,
            },
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: hours,
            minute: minutes,
            ...(Platform.OS === "android"
                ? { channelId: REMINDER_CHANNEL_ID }
                : {}),
        },
    });

    return { scheduled: true };
}
