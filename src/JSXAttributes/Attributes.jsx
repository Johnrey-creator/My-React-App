function Car() {
  return (
    <h1 className="myclass">Hello World</h1>
  );
}

function Car() {
  const x = "myclass";
  return (
    <h1 className={x}>Hello World</h1>
  );
}

 export default Car;


// function Car() {
//   const myfunc = () => {
//     alert('Hello World');
//   };
//   return (
//     <button onClick={myfunc}>Click me</button>
//   );
// }
