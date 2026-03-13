function suggestActivities(){

    let time = document.getElementById("time").value;

    let activities = [
        {name:"Chinese Restaurant", time:1.5},
        {name:"Bowling Center", time:2},
        {name:"Coffee Cafe", time:1},
        {name:"Shopping Mall", time:2.5}
    ];

    let result = document.getElementById("result");
    result.innerHTML = "";

    activities.forEach(activity => {
        if(activity.time <= time){
            let li = document.createElement("li");
            li.innerText = activity.name;
            result.appendChild(li);
        }
    });
}