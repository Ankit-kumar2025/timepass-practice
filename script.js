// function car(a,b){
//     this.a=a,
//     this.b=b
// }
// const mycar= new car("ankit","kumar")



class Car{
    constructor(make,model){
        this.make=make,
        this.model=model
    }
    start(){console.log("car started")}
}
const mycar=new Car("bmw","X3")
const mycar2=new Car("audi","a4")