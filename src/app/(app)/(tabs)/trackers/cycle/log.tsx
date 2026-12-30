// Page for recording a cycle entry (events, symptoms, details,...)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { colors, radii, spacing, typography } from "@/theme";
import DateTimePicker from "@expo/ui/community/datetime-picker";
import { Droplet } from "lucide-react-native";
import { useState } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

export default function CycleLog() {
    const [startDate, setStartDate] = useState<Date>(new Date(15, 2, 2026));
    const [endDate, setEndDate] = useState<Date>(new Date());

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isSaving, setIsSaving] = useState<boolean>(false);

    function handleDateChange(datePicked: Date, startOrEnd: string) {

    }

    function handleWebDateChange() {

    }

    function getDateString(startOrEnd: string) {
        let day = "";
        let month = "";
        let year = "";
        if (startOrEnd === "start") {
            day = startDate.getDay().toString();
            month = startDate.getMonth().toString();
            year = startDate.getFullYear().toString();
        }
    }

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Log cycle" variant="detail" leftAction={<BackButton />} />
            <View style={styles.category}>
                <View style={styles.categoryHeader}>
                    <Droplet size={25} color={colors.secondary} />
                    <Text style={styles.categoryTitle}>Period</Text>
                </View>
                <View style={styles.horizontal}>
                    <View style={styles.inputDate}>
                        <Text>Start date</Text>
                        {Platform.OS === "web" ? (
                            <input
                                type="date"
                                value={startDate.toLocaleDateString()}
                                onChange={handleWebDateChange}
                                disabled={isLoading || isSaving}
                            />
                        ) : (
                            <DateTimePicker
                                disabled={isLoading || isSaving}
                                value={startDate}
                                onValueChange={(event, datePicked) => {
                                    handleDateChange(datePicked, "start")
                                }}
                                mode="time"
                            />
                        )}
                    </View>
                    <View style={styles.inputDate}>
                        <Text>End date</Text>
                        <DateTimePicker value={endDate} />
                    </View>
                </View>
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md
    },
    categoryTitle: {
        ...typography.heading2,
        color: colors.text
    },
    category: {
        borderWidth: 2,
        borderColor: colors.border,
        padding: spacing.sm,
        borderRadius: radii.md,
    },
    inputDate: {
        maxWidth: '40%',
        borderWidth: 1
    },
    horizontal: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    }
});