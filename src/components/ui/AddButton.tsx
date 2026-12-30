import { CirclePlus } from "lucide-react-native";
import { Pressable } from "react-native";

type AddButtonProps = {
    onPress: () => void
}

export default function AddButton({ onPress }: AddButtonProps) {
    return (
        <Pressable
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Add new item"
            onPress={onPress}>
            <CirclePlus
                size={20}
                accessible={false} />
        </Pressable>
    );
}