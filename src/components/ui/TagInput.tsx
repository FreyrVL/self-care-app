import { colors, radii, spacing, typography } from "@/theme";
import { X } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View, } from "react-native";

export default function TagInput() {
    const [tags, setTags] = useState<string[]>([]);
    const [inputText, setInputText] = useState("");

    function addTag() {
        const newTag = inputText.trim();

        // don't add tag if no new text was added
        if (!newTag) return;

        // don't allow duplicate tags (case-insensitive)
        const tagExists = tags.some(
            tag => tag.toLowerCase() === newTag.toLowerCase()
        );

        // clear the input text if the tag already exists
        if (tagExists) {
            setInputText("");
            return;
        }

        // add the new tag to the existing tags & clear input field
        setTags(currentTags => [...currentTags, newTag]);
        setInputText("");
    }

    function removeTag(tagToRemove: string) {
        // if tag is found, filter it out to remove it
        setTags(currentTags =>
            currentTags.filter(tag => tag !== tagToRemove)
        );
    }

    function handleTextChange(text: string) {
        // if a space is entered, try adding the last typed word as a new tag
        if (text.endsWith(" ")) {
            const newTag = text.trim();

            if (newTag) {
                const alreadyExists = tags.some(
                    tag => tag.toLowerCase() === newTag.toLowerCase()
                );

                if (!alreadyExists) {
                    setTags(currentTags => [...currentTags, newTag]);
                }
            }

            setInputText("");
            return;
        }

        setInputText(text);
    }

    return (
        <View style={styles.container}>
            <View style={styles.tagContainer}>
                {tags.map(tag => (
                    <View key={tag} style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                        <Pressable
                            onPress={() => removeTag(tag)}
                            accessibilityLabel={`Remove ${tag}`}
                            hitSlop={8}
                        >
                            <Text>
                                <X size={10} color={colors.text} />
                            </Text>
                        </Pressable>
                    </View>
                ))}
            </View>

            <TextInput
                style={styles.input}
                value={inputText}
                onChangeText={handleTextChange}
                placeholder="Type an emotion..."
                placeholderTextColor={colors.textSecondary}
                onSubmitEditing={addTag}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: spacing.sm,
    },
    tagContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.xs,
    },
    tag: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xs,
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.sm,
        borderRadius: radii.full,
        backgroundColor: colors.secondary,
    },
    tagText: {
        ...typography.bodySmall,
        color: colors.text,
    },
    input: {
        ...typography.bodySmall,
        padding: spacing.sm,
        borderWidth: 2,
        borderColor: colors.border,
        borderRadius: radii.md,
        color: colors.text,
    },
});