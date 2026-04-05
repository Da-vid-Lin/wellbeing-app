import './Mood.js';
import './logs.css';
/**
 * for anyone doing the logs, I was wondering if you could use these basic components here that I've written
 * because we're doing the factory design pattern I thought it might be good if we re-use these components
 */


// idk if we need to implement a factory design or not bc its in our class diagram
function LogFactory({type}){
    if (type=="Mood"){
        return <MoodLog/>
    }
    else if (type=="Sleep"){
        return <SleepLog/>
    }
    else{
        return <Journal/>
    }
}

/**  common component because for all of the types of logs:
*    -  to select a previous entry:
*          - you select one from a scrollable list 
                - they can therefore have a similar format
                - this is why I wrote out components for these that we all can use
*    - to make a new entry:
*          - you select a date from the calendar - they can also share this
*          - this is where the unique part comes in
                - this is why I haven't written out any components for that here
                - this will therefore be written in seperate files (not this one)
*    - to delete an entry;
*          - delete from a scrollable list which is very similar
**/

/** gets a list of entries and formats them in into a scrollable list thing
* @param {list} entries: list of entries
* @param {function} func: depending on each log, a page/pop up might appear when a log entry is selected so thats why I decided to pass this in so it can be anything
**/
export function PreviousEntries({entries, func}){
    // for each entry in entries, creates a component for them (I think this is how you do it? might need to check)
    const entryBlock = entries.map(entry => <PreviousEntry key={entry} data={entry} func={func}/>)
    return(
        <div className="ScrollableContainer"> //common css class for consistency
            {entryBlock}
        </div>
    )
}

/** gets a list of entries and formats them in the same way
* @param {String} data: this can be unique to whatever the log is
* @param {function} func: function for whatever needs to be done if a previous entry is clicked on
**/
export function PreviousEntry({data, func}){
    // when clicked, does whatever it needs to do depending on what function you decide to pass in
    return(
        <button className = "EntryContainer" onClick={func(data)}> // up to you if it opens a new page, or pop up etc
            <p className="EntryText">{data}</p>
        </button>
    )
}




