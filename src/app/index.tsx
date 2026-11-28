
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Skjól</Text>
      <Text style={styles.subtitle}>
        A little space to take care of yourself.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F0E8',
  },
  title: {
    fontSize: 36,
    fontWeight: '600',
    color: '#55483F',
  },
  subtitle: {
    marginTop: 12,
    fontSize: 15,
    color: '#81756B',
  },
});
