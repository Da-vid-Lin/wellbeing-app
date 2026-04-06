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

    //adds new mood to preset
    public addMood(mood: string){
        var id = 0; // need a way to get next id
        Mood.presets.push(new Mood(id, mood));
    }


    static getAllMoods(): Mood[] { 
        return this.presets; 
    }
}