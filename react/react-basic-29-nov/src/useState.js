

// Build your own basic version of usestate in js



// store the state and pending updates

let state = 0;

const updatedQueue = [];


//Implement a state setter

function setState(update){
    updatedQueue.push(update)
}

// process the queue

function processUpdates(){
    //loop thru the queue

    for(const update of updatedQueue){

        if(typeof update === 'function'){
            state = update(state)

        }else{
            state = update;
        }

    }
    updatedQueue.length = 0;

    render();
    return state;
}

function render(){
    console.log('Rendered', state)
}

render();

setState(5);
setState(prev => prev + 1)
setState(prev => prev * 2)

processUpdates()

// console.log(updatedQueue)
// console.log(state)