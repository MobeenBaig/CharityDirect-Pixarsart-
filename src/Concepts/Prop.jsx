
// Child component receives props
const Child = ({ name }) => {
  return <p>OPERATION, {name}!</p>;
};

// Parent component passes a prop to Child
const Parent = () => {
    const sum = (a,b,c)=>{
             if(c ==='+')
                return a+b
             else if(c ==='-') 
                return a-b
            else if(c ==='*')
                return a*b
            else if(c ==='/')
                return a/b
            return 'not allowed'
    }
  return (
    <div>
      <h2> Prop:</h2>
      <Child name={sum(3,2,'+')} />
    </div>
  );
};

// Main App component
const Prop = () => {
  return (
    <div>
      <Parent />
    </div>
  );
};

export default Prop;
