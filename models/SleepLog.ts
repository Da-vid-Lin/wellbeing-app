// Class that stores and manages all SleepEntry 

import SleepEntry from "./SleepEntry";

export default class SleepLog {
    private static instance: SleepLog;
    private static sleeps: SleepEntry[];
    private static nextId: number;

    private constructor() {
        SleepLog.sleeps = [];
        SleepLog.nextId = 0;
    }

    // Methods
    static getInstance(): SleepLog { 
        return this.instance; 
    }

    static getEntries(): SleepEntry[] { 
        return this.sleeps; 
    }

    public selectEntry(id: number): SleepEntry { 
        for (var i = 0; i < SleepLog.sleeps.length; i++){
            if (SleepLog.sleeps[i].getId() == id){
                return SleepLog.sleeps[i];
            }
        }
        return undefined!; 
    }

    public deleteEntry(id: number): void {
        var index = -1; 
        for (var i = 0; i < SleepLog.sleeps.length; i++){
            if (SleepLog.sleeps[i].getId() == id){
                index = i;
            }
        }
        if (index == -1){
            alert("sleep entry not found");
        }
        else{
            SleepLog.sleeps.splice(index, 1);
        }
    }

    public createEntry(sleepTime: Date, wakeTime: Date, comment: string): SleepEntry { 
        if (sleepTime >= wakeTime){
            alert("sleep time cannot be later than or equal to wake time");
        }
        else{
            // get current date using new Date() - this includes timezones 
            var entry = new SleepEntry(SleepLog.nextId, new Date(), sleepTime, wakeTime, comment);

            // increment next id
            SleepLog.nextId += 1;

            // add to array
            SleepLog.sleeps.push(entry);
        }
        return undefined!; 
    }

}

