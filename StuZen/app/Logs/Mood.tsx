
class Mood{
    mood: string;
    static presets: Mood[];

    constructor(mood: string){
        this.mood = mood;
    }

    public getMoodStr(){
        return this.mood;
    }

    //adds new mood to preset
    public addMood(mood: string){
        Mood.presets.push(new Mood(mood));
    }

    public static getAllMoods(){
        return Mood.presets;
    }
}