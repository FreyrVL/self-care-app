import { CirclePlus } from "lucide-react-native";
import { Pressable } from "react-native";

type AddButtonProps = {
    onPress: () => void
}

export default function AddButton({ onPress }: AddButtonProps) {
    return (
        <Pressable onPress={onPress}>
            <CirclePlus size={20} />
        </Pressable>
    );
}