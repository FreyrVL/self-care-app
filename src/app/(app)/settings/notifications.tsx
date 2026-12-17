// Notification settings & permissions

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function NotificationsSettings() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Notifications" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}