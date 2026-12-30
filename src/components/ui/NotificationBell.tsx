import { Bell } from "lucide-react-native";
import { Pressable } from "react-native";

export default function NotificationBell() {
    return (
        <Pressable>
            <Bell
                size={20}
                accessibilityRole="button"
                accessibilityLabel="Notifications"
                accessibilityHint="Opens your notifications" />
        </Pressable>
    );
}