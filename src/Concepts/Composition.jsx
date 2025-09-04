const Button = ({ children }) => {
  return <button style={{backgroundColor:'orange',color:'white',width:"100px",margin:'20px'}} >{children}</button>;
};

const Composition = () => {
  return (
    <div>
      <Button children={"Next"} ></Button>
      <Button>Submit</Button>
    </div>
  );
};

export default Composition
