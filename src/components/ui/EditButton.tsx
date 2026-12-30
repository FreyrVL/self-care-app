import { colors } from "@/theme";
import { PenLine } from "lucide-react-native";
import { Pressable } from "react-native";

type EditButtonProps = {
    onPress: () => void
}

export default function EditButton({ onPress }: EditButtonProps) {
    return (
        <Pressable
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Edit item"
            onPress={onPress}>
            <PenLine
                size={20}
                color={colors.text}
                accessible={false} />
        </Pressable>
    );
}