// Class that creates a logged mood

import LogEntry from "./LogEntry";
import Mood from "./Mood";

export default class MoodEntry extends LogEntry {
    private mood: Mood;

    public constructor(id: number, mood: Mood) {
        super(id);
        this.mood = mood;
    }

    // Methods
    public getMood(): Mood { 
        return this.mood; 
    }

    public edit(mood: Mood): void {
        // Need to finish
    }
}

