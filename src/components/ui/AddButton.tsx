import { CirclePlus } from "lucide-react-native";
import { Pressable } from "react-native";

export default function AddButton() {
    return (
        <Pressable>
            <CirclePlus size={20} />
        </Pressable>
    );
}