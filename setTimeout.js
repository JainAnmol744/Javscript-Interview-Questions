
function createTimeout(){
    var timerId = 1;
    var timerMap = {};

    function customSetTimeout(callback, delay, ...args){
        var id = timerId++;
        timerMap[id]= true;
        var start = Date.now();

        function check(){
            if(!timerMap[id])return
            else if(Date.now()-start >delay){
                callback(...args)
            }
            else{
                Promise.resolve().then(check);
            }
        }
        check()
        return id
    }

    function clearTimeoutPoly(id){
        delete timerMap[id]
    }

    return {customSetTimeout, clearTimeoutPoly}
}

var {customSetTimeout, clearTimeoutPoly} = createTimeout();
 
console.log(customSetTimeout((name)=>{
    console.log(name);
},1000,"Anmol"))