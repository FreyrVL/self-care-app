// Custom switch component to allow for extra styling
import { colors } from "@/theme";
import { Pressable, StyleSheet, View } from "react-native";

type CustomSwitchProps = {
    value: boolean;
    onValueChange: (value: boolean) => void;
    label: string;
    hint: string;
    disabled?: boolean;
};

export default function CustomSwitch({
    value,
    onValueChange,
    label,
    hint,
    disabled = false
}: CustomSwitchProps) {
    return (
        <Pressable
            onPress={() => onValueChange(!value)}
            disabled={disabled}
            accessibilityRole="switch"
            accessibilityLabel={label}
            accessibilityHint={hint}
            accessibilityState={{
                checked: value,
                disabled
            }}
            hitSlop={8}
            style={[
                styles.track,
                value && styles.trackEnabled,
                disabled && styles.disabled
            ]}
        >
            <View
                style={[
                    styles.thumb,
                    value && styles.thumbEnabled
                ]}
            />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    track: {
        width: 52,
        height: 32,
        borderRadius: 16,
        padding: 4,
        justifyContent: "center",
        alignItems: "flex-start",
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border
    },
    trackEnabled: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
        alignItems: "flex-end"
    },
    thumb: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: colors.backgroundAlt,
        elevation: 2,
        shadowColor: colors.text,
        shadowOffset: {
            width: 0,
            height: 1
        },
        shadowOpacity: 0.18,
        shadowRadius: 2
    },
    thumbEnabled: {
        backgroundColor: colors.backgroundAlt
    },
    disabled: {
        opacity: 0.45
    }
});
