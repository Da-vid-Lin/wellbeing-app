// Class that creates a logged sleep entry

import LogEntry from "./LogEntry";
import SleepGoal from "./SleepGoal";

export default class SleepEntry extends LogEntry {
    private date: Date;
    private sleepTime: Date;
    private wakeTime: Date;
    private comment: string;

    public constructor(id: number, date: Date, sleepTime: Date, wakeTime: Date, comment: string) {
        super(id);
        this.date = date;
        // needs input validation
        this.sleepTime = sleepTime;
        this.wakeTime = wakeTime;
        this.comment = comment; // should be allowed to be empty 
    }

    // Methods
    public edit(date: Date, sleepTime: Date, wakeTime: Date, comment: string): void {
        // Will need input validation - annie
        // sleep time != wake time, waketime > sleeptime
        this.date = date;
        this.sleepTime = sleepTime;
        this.wakeTime = wakeTime;
        this.comment = comment;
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
    
    /*
    public isGoalMet(): boolean { 
        // Need to finish - i think sleepgoal should be singleton w static methods (annie)
        // note: maybe ideal to set threshold that sleep/wake times are acceptable? eg. 15 mins before/after goal times

        // check if sleepgoal exists
        
        // 
        var goal = SleepGoal.getInstance();

        if (this.sleepTime <= SleepGoal.getSleepTimeGoal() && this.wakeTime >= SleepGoal.getWakeTimeGoal){
            return true
        }
        else{
            return false
        }
    }
    */
    
}