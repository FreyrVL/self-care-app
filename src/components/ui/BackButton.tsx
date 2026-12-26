import { Href, router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable } from "react-native";

type BackButtonProps = {
    fallBackRoute?: Href
}

export default function BackButton({ fallBackRoute }: BackButtonProps) {
    return (
        <Pressable
            onPress={() => {
                if (fallBackRoute) {
                    router.dismissTo(fallBackRoute);
                }
                else {
                    router.back();
                }
            }}>
            <ArrowLeft />
        </Pressable>
    );
}