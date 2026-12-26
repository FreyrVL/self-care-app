import { PenLine } from "lucide-react-native";
import { Pressable } from "react-native";

type EditButtonProps = {
    onPress: () => void
}

export default function EditButton({ onPress }: EditButtonProps) {
    return (
        <Pressable onPress={onPress}>
            <PenLine size={20} />
        </Pressable>
    );
}