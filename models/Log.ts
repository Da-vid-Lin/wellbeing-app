
import LogEntry from "./LogEntry";
// Class that provides basic view/delete for all other log classes
export default class Log {
    private static instance: Log;
    PrevEntries: LogEntry [] = [];

    private constructor() {
        Log.instance = new Log()
    }

    // Methods
    static getInstance(): Log { 
        return this.instance; 
    }

//removes an entry given its id
    public DeleteEntry(id: number){
        var index = 0;
        // finds index of entry to remove
        for (var i=0; i < this.PrevEntries.length; i++){
            if (id == this.PrevEntries[i].getId()){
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

    public view(): void {
        // Need to finish
    }
}