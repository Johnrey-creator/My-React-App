const numbers = [1, 2, 3, 4];
const doubled = numbers.map(x => x * 2);

const fruitlist = ['apple', 'banana', 'cherry'];

function MyList() {
  return (
    <ul>
      {fruitlist.map(fruit => 
        <li key={fruit}>{fruit}</li>
      )}
    </ul>
  );
}

export default MyList;




