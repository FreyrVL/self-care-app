import { spacing } from "@/theme";
import { StyleSheet, View } from "react-native";
import HamburgerMenu from "./HamburgerMenu";

export default function HomeActions() {
    return (
        <View style={styles.actionContainer}>
            {/* Notification center to be implemented in next version */}
            {/* <NotificationBell /> */}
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
