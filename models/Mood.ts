// Class that stores all the different mood options e.g. Happy or Sad

export default class Mood {
    private id: number;
    private mood: string;
    private static presets: Mood[];

    public constructor(id: number, mood: string) {
        this.id = id;
        this.mood = mood;
        Mood.presets = [];
    }

    // Methods
    public getMoodStr(): string { 
        return this.mood; 
    }

    static addMood(mood: string): Mood { 
        // Need to finish
        return undefined!; 
    }

    static getAllMoods(): Mood[] { 
        return this.presets; 
    }

    static getMood(mood: string): Mood { 
        // Need to finish
        return undefined!;
    }
}