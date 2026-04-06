import './Mood.js';
import './logs.tsx/index.js';
import './Entry.tsx';
/**
 * for anyone doing the logs, I was wondering if you could use these basic components here that I've written
 * because we're doing the factory design pattern I thought it might be good if we re-use these components
 */

// Log class (parent class)
abstract class Log{
    PrevEntries: LogEntry[] = [];
    static instance: Log;

    //singleton - not sure how to implement since you can't make an instance of an abstract class
    // public static getInstance(){
    //     if (Log.instance == null){
    //         Log.instance = new Log();
    //     }
    //     return Log.instance;
    // }

    private constructor(){}

    //removes an entry given its id
    public DeleteEntry(id: number){
        var index = 0;
        // finds index of entry to remove
        for (var i=0; i < this.PrevEntries.length; i++){
            if (id == this.PrevEntries[i].id){
                index = i;
            }
        }
        //not found
        if (index == -1){
            alert("Entry doesn't exist");
        }
        //removes
        else{
            this.PrevEntries.splice(index, 1);
        }
    }

}

