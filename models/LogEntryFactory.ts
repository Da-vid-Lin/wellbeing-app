// Class that is used to create all the logs

import JournalEntry from "./JournalEntry";
import Mood from "./Mood";
import MoodEntry from "./MoodEntry";
import SleepEntry from "./SleepEntry";

export default class LogEntryFactory {
    static ofMood(mood: Mood): MoodEntry { 
        // Need to finish
        return undefined!; 
    }

    static ofJournal(title: string, content: string): JournalEntry { 
        // Need to finish
        return undefined!; 
    }

    static ofSleep(date: Date, sleepTime: Date, wakeTime: Date, comment: string): SleepEntry { 
        // Need to finish
        return undefined!; 
    }
}

