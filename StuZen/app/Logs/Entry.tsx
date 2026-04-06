class LogEntry{
    id: number;

    public constructor(num: number){
        this.id = num;
    }

    // public deleteEntry(){ shouldnt the Log delete entries?

    // }
    
    //returns Id
    public getId(){
        return this.id;
    }

}