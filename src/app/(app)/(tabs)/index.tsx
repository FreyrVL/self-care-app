// Home page/dashboard

import { useAuth } from '@/contexts/AuthContext';
import { globalStyles } from '@/styles/globalStyles';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    const { signOut } = useAuth();
    return (
        <View style={globalStyles.centeredContainer}>
            <Image
                style={globalStyles.image}
                source={
                    logo
                }
            />
            <Text style={globalStyles.title}>Skjól</Text>
            <Text style={globalStyles.subtitle}>
                A little space to take care of yourself.
            </Text>

            <Pressable onPress={signOut} style={StyleSheet.flatten([globalStyles.button, globalStyles.buttonPrimary, globalStyles.w50])}>
                <Text>Log out</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({

});
