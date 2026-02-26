let todo=[];
let request=prompt("please enter the request");
console.log(request);
while(true){
    if(req=="quit"){
        console.log("quiting the app");
        break;
    }
    if(req=="list"){
        console.log("----------------");
        for(task of todo){
            console.log(task);
        }
        console.log("---------------");
    }
}