// Class that stores and manages all MoodEntry 

import Mood from "./Mood";
import Log from "./Log";
import MoodEntry from "./MoodEntry";

export default class MoodLog{ //should inherit from Log
    private static instance: MoodLog;
    private static moods: MoodEntry[];
    private static nextId: number;

    private constructor() {
        MoodLog.moods = [];
        MoodLog.nextId = 0;
    }

    // Methods
    static getInstance(): MoodLog { 
        return this.instance; 
    }

    static getEntries(): MoodEntry[] { 
        return this.moods; 
    }

    public selectEntry(id: number): MoodEntry { 
        for (var i=0; i<MoodLog.moods.length; i++){
            var entry = MoodLog.moods[i]
            if (entry.getId() == id){
                return entry;
            }
        }
        return undefined!; //needs something else to return
    }

    public deleteEntry(id: number): void {
        var index = -1;
        for (var i=0; i<MoodLog.moods.length; i++){
            var entry = MoodLog.moods[i]
            if (entry.getId() == id){
                index = i;
            }
        }
        if (index == -1){
            alert("Mood entry not found");
        }
        else{
            MoodLog.moods.splice(index, 1);
        }
    }

    // will work on this - Aqeela
    // public createEntry(mood: string): MoodEntry { 
    //     MoodEntry entry = new MoodEntry(Mood.nextId, mood)
    //     return undefined!; 
    // }

    // returns list of Moods
    public getMoods(): Mood[] { 
        // Need to finish
        return undefined!; 
    }

    public getMood(mood: string): Mood { 
        // Need to finish
        return undefined!; 
    }
}