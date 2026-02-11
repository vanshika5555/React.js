function Random() {
  let number = Math.random()*10;  
  return (
    <>
      <h1 style ={{backgroundColor: 'lightblue'}}>random no. {Math.round(number)}</h1>
      <h2 style={{color: 'red', backgroundColor:'black'}}>random no. {number}</h2>
    </>
  );
}
export default Random;