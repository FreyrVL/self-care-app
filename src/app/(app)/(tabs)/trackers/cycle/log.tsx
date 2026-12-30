import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import SaveButton from "@/components/ui/SaveButton";
import { useAuth } from "@/contexts/AuthContext";
import { saveCycleLog } from "@/services/cycleService";
import { colors, radii, spacing, typography } from "@/theme";
import { CreateCycleLog, CycleFlow } from "@/types/cycle";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Platform, Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";

const flowOptions: { value: CycleFlow; label: string }[] = [
    { value: "spotting", label: "Spotting" },
    { value: "light", label: "Light" },
    { value: "medium", label: "Medium" },
    { value: "heavy", label: "Heavy" }
];

const symptomOptions = ["Cramps", "Headache", "Bloating", "Fatigue", "Back pain", "Tender breasts", "Nausea", "Mood changes"];

function dateToString(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export default function CycleLogScreen() {
    const { userId } = useAuth();
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [bleeding, setBleeding] = useState(true);
    const [flow, setFlow] = useState<CycleFlow | null>("medium");
    const [symptoms, setSymptoms] = useState<string[]>([]);
    const [notes, setNotes] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function toggleSymptom(symptom: string) {
        setSymptoms(current => current.includes(symptom)
            ? current.filter(item => item !== symptom)
            : [...current, symptom]);
    }

    async function handleSave() {
        if (!userId || isSubmitting) return;
        if (bleeding && !flow) {
            setError("Please select a flow level.");
            return;
        }

        const entry: CreateCycleLog = {
            log_date: dateToString(date),
            bleeding,
            flow: bleeding ? flow : null,
            symptoms,
            notes
        };

        try {
            setIsSubmitting(true);
            setError(null);
            await saveCycleLog(userId, entry);
            router.dismissTo("/(app)/(tabs)/trackers/cycle");
        } catch (error) {
            console.error("Could not save cycle log:", error);
            setError("Couldn't save this cycle log. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Log cycle" variant="detail" leftAction={<BackButton fallBackRoute="/(app)/(tabs)/trackers/cycle" />} rightAction={<SaveButton onPress={handleSave} isSubmitting={isSubmitting} disabled={isSubmitting} />} />

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Log date</Text>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Log date, ${date.toLocaleDateString()}`}
                    accessibilityHint="Opens the date picker. Choose a date, or dismiss it to keep the current date."
                    onPress={() => setShowDatePicker(true)}
                    style={styles.dateButton}
                >
                    <Text style={styles.optionText}>{date.toLocaleDateString()}</Text>
                </Pressable>
                {showDatePicker && Platform.OS !== "web" && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        maximumDate={new Date()}
                        onChange={(event, selectedDate) => {
                            setShowDatePicker(false);
                            if (event.type === "set" && selectedDate) {
                                setDate(selectedDate);
                            }
                        }}
                    />
                )}
            </View>

            <View style={styles.section}>
                <View style={styles.row}>
                    <View style={styles.labelGroup}>
                        <Text style={styles.sectionTitle}>Bleeding</Text>
                        <Text style={styles.helper}>Were you bleeding on this day?</Text>
                    </View>
                    <Switch
                        value={bleeding}
                        onValueChange={setBleeding}
                        accessibilityRole="switch"
                        accessibilityLabel="Bleeding"
                        accessibilityHint="Turn on if you were bleeding on the selected date."
                        accessibilityState={{ checked: bleeding }}
                    />
                </View>
            </View>

            {bleeding && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Flow</Text>
                    <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel="Flow level">
                        {flowOptions.map(option => (
                            <Pressable
                                key={option.value}
                                onPress={() => setFlow(option.value)}
                                accessibilityRole="radio"
                                accessibilityLabel={`${option.label} flow`}
                                accessibilityState={{ selected: flow === option.value }}
                                style={[styles.option, flow === option.value && styles.optionSelected]}
                            >
                                <Text style={[styles.optionText, flow === option.value && styles.optionTextSelected]}>{option.label}</Text>
                            </Pressable>
                        ))}
                    </View>
                </View>
            )}

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Symptoms</Text>
                <Text style={styles.helper}>Choose any that apply. You can leave this blank.</Text>
                <View style={styles.options}>
                    {symptomOptions.map(symptom => {
                        const selected = symptoms.includes(symptom);
                        return (
                            <Pressable
                                key={symptom}
                                onPress={() => toggleSymptom(symptom)}
                                accessibilityRole="checkbox"
                                accessibilityLabel={symptom}
                                accessibilityState={{ checked: selected }}
                                style={[styles.option, selected && styles.optionSelected]}
                            >
                                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{symptom}</Text>
                            </Pressable>
                        );
                    })}
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Notes (optional)</Text>
                <TextInput accessibilityLabel="Notes, optional" accessibilityHint="Add any additional details about this day." value={notes} onChangeText={setNotes} multiline
                    placeholder="Anything else you'd like to note..."
                    placeholderTextColor={colors.textSecondary}
                    style={styles.notes} textAlignVertical="top" />
            </View>

            {error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
            {isSubmitting && <ActivityIndicator color={colors.primary} accessibilityLabel="Saving cycle log" />}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    section: { gap: spacing.sm, marginBottom: spacing.lg },
    sectionTitle: { ...typography.heading3, color: colors.text },
    helper: { ...typography.bodySmall, color: colors.textSecondary },
    row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    labelGroup: { flex: 1, gap: spacing.xs },
    options: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
    dateButton: { alignSelf: "flex-start", minHeight: 44, justifyContent: "center", borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, paddingHorizontal: spacing.md, backgroundColor: colors.backgroundAlt },
    option: { minHeight: 44, justifyContent: "center", borderWidth: 1, borderColor: colors.border, borderRadius: radii.full, paddingVertical: spacing.sm, paddingHorizontal: spacing.md, backgroundColor: colors.backgroundAlt },
    optionSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
    optionText: { ...typography.bodySmall, color: colors.text },
    optionTextSelected: { color: colors.backgroundAlt },
    notes: { minHeight: 100, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.md, color: colors.text, backgroundColor: colors.backgroundAlt, ...typography.bodySmall },
    error: { ...typography.bodySmall, color: colors.error },
});
