import { Menu } from "lucide-react-native";
import { Pressable } from "react-native";

export default function HamburgerMenu() {
    return (
        <Pressable>
            <Menu size={20} />
        </Pressable>
    );
}