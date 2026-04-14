import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import UnlockJournal from "@/app/journal/UnlockJournal";
import JournalEntryList from "@/components/journal/JournalEntryList";
import { setIsAuth, useJournalContext } from "@/context/JournalContext";

function JournalScreenBody() {
    const { state, dispatch } = useJournalContext();

    useEffect(() => {
        const hasPassword = typeof state.password === "string" && state.password.trim().length > 0;
        // if no password is set, skip unlock and show journal list.
        if (!hasPassword && !state.isAuth) 
            setIsAuth(dispatch, true);
        
    }, [dispatch, state.isAuth, state.password]);

    return (
        <View style={styles.container}>
            {state.isAuth ? <JournalEntryList /> : <UnlockJournal />}
        </View>
    );
}

export default function JournalScreen() {
    return (
        <JournalScreenBody />
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F0F4F8",
        paddingHorizontal: 16,
        paddingTop: 16,
    },
});
