import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable } from "react-native";

export default function BackButton() {
    return (
        <Pressable
            onPress={() => {
                router.back();
            }}>
            <ArrowLeft />
        </Pressable>
    );
}