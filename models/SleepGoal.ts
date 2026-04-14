// Class that stores the user's sleep and waking goals

export default class SleepGoal {
    private static instance: SleepGoal;
    private static sleepTimeGoal: Date;
    private static wakeTimeGoal: Date;

    private constructor(sleepTimeGoal: Date, wakeTimeGoal: Date) {
        // if instance already exists
        if (Boolean(SleepGoal.instance)){
            return SleepGoal.instance;
        }

        SleepGoal.instance = this;
        SleepGoal.sleepTimeGoal = sleepTimeGoal;
        SleepGoal.wakeTimeGoal = wakeTimeGoal;
    }

    public static getInstance (sleepTimeGoal: Date, wakeTimeGoal: Date) : SleepGoal {
        if (Boolean(SleepGoal.instance)){
            return SleepGoal.instance;
        }
        return new SleepGoal(sleepTimeGoal, wakeTimeGoal);
    }

    // Methods
    public edit(sleepTimeGoal: Date, wakeTimeGoal: Date): void {
        // Needs validation - annie
        // eg wake time > sleeptime, 
        // sleeptime != waketime
        SleepGoal.sleepTimeGoal = sleepTimeGoal;
        SleepGoal.wakeTimeGoal = wakeTimeGoal;
    }

    public getSleepTimeGoal(): Date { 
        return SleepGoal.sleepTimeGoal; 
    }

    public getWakeTimeGoal(): Date { 
        return SleepGoal.wakeTimeGoal; 
    }

}