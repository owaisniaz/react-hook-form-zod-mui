type Laptop = {
    type:"laptop";
    screenSize:number;
    graphics:string;
}
type Headphone = {
    type:"headphone";
    ANC:boolean;
}

type Product = {
    name:string;
    price:number
} &(Laptop | Headphone);



const airPodsPro:Product={

    name:"Zero",
    price:10,
    screenSize:10,
    type:"laptop",
    
    
}