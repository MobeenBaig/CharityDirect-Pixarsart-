const fruits = [
    { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Orange" }
];

const List = () => {
  return (
    <ul>
        <h2>Lists And Keys</h2>
      {fruits.map((fruit) => (
        <li key={fruit.id}>{fruit.id} : {fruit.name}</li>
      ))}
    </ul>
  );
};

export default List;
