import { ArrowLeft } from "lucide-react-native";
import { Pressable } from "react-native";

export default function BackButton() {
    return (
        <Pressable>
            <ArrowLeft />
        </Pressable>
    );
}