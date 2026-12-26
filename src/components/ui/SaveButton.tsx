import { colors } from "@/theme";
import { Save } from "lucide-react-native";
import { ActivityIndicator, Pressable, StyleSheet } from "react-native";

type SaveButtonProps = {
    isSubmitting: boolean,
    disabled: boolean,
    onPress: () => void;
}

export default function SaveButton({
    isSubmitting,
    disabled,
    onPress,
}: SaveButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || isSubmitting}
        >
            {isSubmitting ? (
                <ActivityIndicator size="small" color={colors.primary} />
            ) : (
                <Save size={20} color={colors.text} />
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({

});