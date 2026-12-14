import { Tabs } from 'expo-router';

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="index" options={{ title: 'Home' }} />
            <Tabs.Screen name="trackers" options={{ title: 'Trackers' }} />
            <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
            <Tabs.Screen name="rewards" options={{ title: 'Rewards' }} />
        </Tabs>
    );
}