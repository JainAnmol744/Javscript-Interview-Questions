function promiseAllWithLimit(tasks, limit) {
    return new Promise((resolve, reject)=>{
        const result = new Array(tasks.length);
        let inprogress = 0;
        let completed = 0;
        let index = 0;
        
        function runNext(){
            if(completed == tasks.length){
                resolve(result);
                return;
            }
            
            while(inprogress < limit && index < tasks.length){
                const currentindex = index;
                const currenttask = tasks[index];
                index++;
                inprogress++;
                
                Promise.resolve(currenttask())
                .then((res)=>{
                    result[currentindex] = res;
                    completed++;
                    inprogress--;
                    runNext();
                })
                .catch(reject)
            }
        }
        
        runNext();
    })
}

const delayTask = (time, value) => {
  return () =>
    new Promise((resolve) => {
      setTimeout(() => {
        console.log("Resolved:", value);
        resolve(value);
      }, time);
    });
};

const tasks = [
  delayTask(1000, 1),
  delayTask(2000, 2),
  delayTask(500, 3),
  delayTask(1500, 4),
  delayTask(700, 5)
];

promiseAllWithLimit(tasks, 2).then((res)=>console.log(res));