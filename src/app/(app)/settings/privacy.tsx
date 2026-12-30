import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BiometricSettings from "@/components/security/BiometricSettings";
import BackButton from "@/components/ui/BackButton";

export default function PrivacySettings() {
    return (
        <ScreenContainer>
            <ScreenHeader
                title="Privacy & security"
                variant="page"
                leftAction={<BackButton />}
            />
            <BiometricSettings />
        </ScreenContainer>
    );
}