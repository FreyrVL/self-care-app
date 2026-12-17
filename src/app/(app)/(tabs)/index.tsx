// Home page/dashboard

import ScreenHeader from '@/components/layout/ScreenHeader';
import HomeActions from '@/components/ui/HomeActions';
import { useAuth } from '@/contexts/AuthContext';
import { globalStyles } from '@/styles/globalStyles';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { ScreenContainer } from 'react-native-screens';

export default function HomeScreen() {
    const { signOut } = useAuth();
    return (
        <>
            <ScreenContainer style={globalStyles.centeredContainer}>
                <ScreenHeader title='Skjól' variant='home' rightAction={<HomeActions />} />
                <Image
                    style={globalStyles.image}
                    source={logo}
                />
                <Text style={globalStyles.title}>Skjól</Text>
                <Text style={globalStyles.subtitle}>
                    A little space to take care of yourself.
                </Text>

                <Pressable onPress={signOut} style={StyleSheet.flatten([globalStyles.button, globalStyles.buttonPrimary, globalStyles.w50])}>
                    <Text>Log out</Text>
                </Pressable>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({

});
