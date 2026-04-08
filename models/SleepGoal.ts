// Class that stores the user's sleep and waking goals

export default class SleepGoal {
    private sleepTimeGoal: Date;
    private wakeTimeGoal: Date;

    public constructor(sleepTimeGoal: Date, wakeTimeGoal: Date) {
        this.sleepTimeGoal = sleepTimeGoal;
        this.wakeTimeGoal = wakeTimeGoal;
    }

    // Methods
    public edit(sleepTimeGoal: Date, wakeTimeGoal: Date): void {
        // Needs validation - annie
        // eg wake time > sleeptime, 
        // sleeptime != waketime
        this.sleepTimeGoal = sleepTimeGoal;
        this.wakeTimeGoal = wakeTimeGoal;
    }

    public getSleepTimeGoal(): Date { 
        return this.sleepTimeGoal; 
    }

    public getWakeTimeGoal(): Date { 
        return this.wakeTimeGoal; 
    }

}