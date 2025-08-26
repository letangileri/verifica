const navigation = [
    {
        "name": "Home",
        "order": 1,
    },
    {
        "name": "Contacts",
        "order": 5,
    },
    {
        "name": "Portfolio",
        "order": 3,
        "items": [
            {
                "name": "Project 1",
                "order": 5
            },
            {
                "name": "Project 3",
                "order": 1
            }
        ]
    },
    {
        "name": "About",
        "order": 2
    }
];


function getSum (){
    let orderSum = 0
    for(let i = 0; i < navigation.length; i++){
        const elemNavigation = navigation[i];
        console.log(orderSum);

        orderSum += elemNavigation.order;
        console.log(orderSum);
    }
}

// getSum();

function getSum2 (objArr){
    let orderSum = 0
    for(let i = 0; i < objArr.length; i++){
        const elemNavigation = objArr[i];
        console.log(orderSum);

        orderSum += elemNavigation.order;
        console.log(orderSum);
    }
}

// getSum(navigation);

function getSum3 (objArr){
    let orderSum = 0
    for(let i = 0; i < objArr.length; i++){
        const elemNavigation = objArr[i];
        orderSum += elemNavigation.order;
    }
    return orderSum;
}

let resultGetSum2 = getSum3(navigation);
console.log(resultGetSum2);


