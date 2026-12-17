import { Ellipsis } from "lucide-react-native";
import { Pressable } from "react-native";

export default function MoreMenu() {
    return (
        <Pressable>
            <Ellipsis size={20} />
        </Pressable>
    );
}