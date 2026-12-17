import { spacing } from "@/theme";
import { StyleSheet, View } from "react-native";
import HamburgerMenu from "./HamburgerMenu";
import NotificationBell from "./NotificationBell";

export default function HomeActions() {
    return (
        <View style={styles.actionContainer}>
            <NotificationBell />
            <HamburgerMenu />
        </View>
    );
}

const styles = StyleSheet.create({
    actionContainer: {
        flexDirection: 'row',
        gap: spacing.sm
    }
});
