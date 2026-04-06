// Class that creates a logged sleep entry

import LogEntry from "./LogEntry";

export default class SleepEntry extends LogEntry {
    private date: Date;
    private sleepTime: Date;
    private wakeTime: Date;
    private comment: string;

    public constructor(id: number, date: Date, sleepTime: Date, wakeTime: Date, comment: string) {
        super(id);
        this.date = date;
        this.sleepTime = sleepTime;
        this.wakeTime = wakeTime;
        this.comment = comment;
    }

    // Methods
    public edit(date: Date, sleepTime: Date, wakeTime: Date, comment: string): void {
        // Need to finish
    }

    public delete(): void {
        // Need to finish
    }

    public getDate(): Date { 
        return this.date; 
    }

    public getSleepTime(): Date { 
        return this.sleepTime;
    }

    public getWakeTime(): Date { 
        return this.wakeTime;
    }

    public getComment(): string { 
        return this.comment;
    }

    public isGoalMet(): boolean { 
        // Need to finish
        return undefined!; 
    }
}