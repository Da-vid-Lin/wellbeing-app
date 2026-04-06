// Class that stores and manages all SleepEntry 

import SleepEntry from "./SleepEntry";

export default class SleepLog {
    private static instance: SleepLog;
    private static sleeps: SleepEntry[];

    private constructor() {
        SleepLog.sleeps = [];
    }

    // Methods
    static getInstance(): SleepLog { 
        return this.instance; 
    }

    static getEntries(): SleepEntry[] { 
        return this.sleeps; 
    }

    public selectEntry(id: number): SleepEntry { 
        // Need to finish
        return undefined!; 
    }

    public deleteEntry(id: number): void {
        // Need to finish
    }

    public createEntry(sleepTime: Date, wakeTime: Date): SleepEntry { 
        // Need to finish
        return undefined!; 
    }

}

