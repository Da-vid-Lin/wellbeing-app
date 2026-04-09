import {View, Text, StyleSheet, TextInput} from 'react-native';
import AddButton from './TaskButton';
import {useSleepForm} from '../context/sleepContext';

export default function SleepDisplay(){
    const { state, dispatch } = useSleepForm();


    return(
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Sleep Goal</Text>
            </View>
            <View style={styles.row}>
                    <View>
                        <Text style={styles.label}>Sleep Time</Text>
                        <TextInput
                            style={styles.input}
                        ></TextInput>
                    </View>
                    <View>
                        <Text style={styles.label}>Wake Time</Text>
                        <TextInput
                            style={styles.input}
                        ></TextInput>
                    </View>
                    <Text style={styles.label}>Threshold</Text>
                        <TextInput
                            style={styles.input}
                        ></TextInput>
                </View>
            <AddButton label="+ New Sleep Log" route="/sleep/createSleepLog"></AddButton>
        </View>
        
    ) ;
}

const styles = StyleSheet.create({
    section: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1B5E8B',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E8EEF3',
    },
    // Labels and inputs
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A2B3C',
        marginBottom: 6,
        marginTop: 12,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1A2B3C',
        borderWidth: 1,
        borderColor: '#D0DDE8',
    },

})