// Journal entry overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import { FlatList } from "react-native";

export default function JournalScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Journal" variant="page" rightAction={<AddButton />} />
            <FlatList
                data={null}>

            </FlatList>
        </ScreenContainer>
    );
}