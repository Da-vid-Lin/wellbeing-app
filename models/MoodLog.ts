// Class that stores and manages all MoodEntry 

import Mood from "./Mood";
import MoodEntry from "./MoodEntry";

export default class MoodLog {
    private static instance: MoodLog;
    private static moods: MoodEntry[];

    private constructor() {
        MoodLog.moods = [];
    }

    // Methods
    static getInstance(): MoodLog { 
        return this.instance; 
    }

    static getEntries(): MoodEntry[] { 
        return this.moods; 
    }

    public selectEntry(id: number): MoodEntry { 
        // Need to finish
        return undefined!; 
    }

    public deleteEntry(id: number): void {
        // Need to finish
    }

    public createEntry(mood: string): MoodEntry { 
        // Need to finish
        return undefined!; 
    }

    public getMoods(): Mood[] { 
        // Need to finish
        return undefined!; 
    }

    public getMood(mood: string): Mood { 
        // Need to finish
        return undefined!; 
    }
}