function Hello(){

let myName='vanshika';
let Messageno=10;

let fullName=() => {
    return "vanshika malik";
}

let nextName=(myName) => {    return myName;
}

    return (
        <h3>Message No: {Messageno} Hello World {myName} {fullName()} {nextName(myName)}</h3>
);

} 
export default Hello;