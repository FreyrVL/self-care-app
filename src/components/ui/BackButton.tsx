import { colors } from "@/theme";
import { Href, router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable } from "react-native";

type BackButtonProps = {
    fallBackRoute?: Href
}

export default function BackButton({ fallBackRoute }: BackButtonProps) {
    return (
        <Pressable
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => {
                if (fallBackRoute) {
                    router.dismissTo(fallBackRoute);
                }
                else {
                    router.back();
                }
            }}>
            <ArrowLeft
                size={24}
                color={colors.text}
                accessible={false} />
        </Pressable>
    );
}