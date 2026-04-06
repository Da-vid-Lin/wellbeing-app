class MoodEntry extends LogEntry{
    private mood: Mood;

    public constructor(givenMood: Mood, id:number){
        super(id);
        this.mood = givenMood;
    }

    public getMood(){
        return this.mood;
    }

    // replaces
    public editMood(newMood: Mood){
        this.mood = newMood;
    }
}