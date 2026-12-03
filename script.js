// this will trigger every time the HTML finishes loading into the browser
document.addEventListener('DOMContentLoaded', ()=>{
    // lets check if there is a date in local storage
    const savedDate = localStorage.getItem('eventDate');

    if(savedDate){
        updateCounter(savedDate);
        // hide the form
        document.querySelector('.form').style.display = 'none';
    } else {
        // show the form
        document.querySelector('.form').style.display = 'flex';
        document.querySelector('#event-title').focus();
    }
 

}); // end of DOM Loaded

// grab the start button
const startBtn = document.getElementById('start-btn');

startBtn.addEventListener('click', ()=>{
    const eventInput = document.getElementById('event');

    // check to make sure the user entered an event name
    if(eventInput.value.trim()){
        // add the name to local storage
        localStorage.setItem('eventName', eventInput.value.trim());
    } else {
        alert('Please enter an event name.');
        eventInput.focus();
        return; // don't do anything else
    }

    // get the date time from the input
    const dateInput = document.getElementById('target-date');
    
    // now check to see if the user entered a date
    if(dateInput.value){
        const targetDate = Temporal.PlainDateTime.from(dateInput.value);
        localStorage.setItem('eventDate', targetDate);
        updateCounter(targetDate);
        // hide the form so the user can only set one countdown at a time
        document.querySelector('.form').style.display = 'none';
    } else {
        alert('Please enter a full date and time.');
        dateInput.focus();
        return; //don't do anything else;
    }

}); //end of startBtn event listener


// this will fix our time values and padd the 0 in front of small numbers
const padZero = (num) => num < 10 ? `0${num}` : num;

// this will update the counter based on a given target Date
function updateCounter(targetDate) {
    // set the event name from local storage
    document.getElementById('event-title').textContent = localStorage.getItem('eventName');
    // convert the targetDate into a Temporal date time
    const eventDate = Temporal.PlainDateTime.from(targetDate);

    // start our timer
    const timer = setInterval(() => {
        // get the current date time
        const rightNow = Temporal.Now.plainDateTimeISO();
        const duration = eventDate.since(rightNow);

        // now check to see if the event has passed
        if(duration.seconds < 0){
            // stop the timer that is in local storage
            clearInterval(localStorage.getItem('timerId'));
            // clear out local storage
            localStorage.clear();
        } else {
            document.getElementById('days').textContent = padZero(duration.days);
            document.getElementById('hours').textContent = padZero(duration.hours);
            document.getElementById('minutes').textContent = padZero(duration.minutes);
            document.getElementById('seconds').textContent = padZero(duration.seconds);
            document.querySelector('.small').textContent = 'Until ' + eventDate.toLocaleString("en-US", {dateStyle: 'long', timeStyle: 'long'});
        }
    }, 1000);
    
    // add the timer to the local storage
    localStorage.setItem('timerId', timer);

} // end of updateCounter



// the reset button
const resetBtn = document.getElementById('reset-btn');

resetBtn.addEventListener('click', ()=>{
    // stop the timer
    clearInterval(localStorage.getItem('timerId'));
    // clear out localStorage
    localStorage.clear();
    // reload or refresh the page
    window.location.reload();
}); // end of reset listener