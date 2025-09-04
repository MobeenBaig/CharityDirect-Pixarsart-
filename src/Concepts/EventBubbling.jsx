import React from "react";
let a = 'global'
const EventBubbling = ()=> {
 
  const handleOuter = () => alert("Outer div clicked!");
  const handleInner = (e) => {
    alert("Inner div clicked!");
    e.stopPropagation(); // Try commenting this out to see bubbling
  };
  const thirdhandler = (e)=>{
    alert('i am third')
    e.stopPropagation()
    if(true){
      let c = 'block'
      var d = 'global' 
    }
    // console.log(c)
    console.log(d)
  }
 

  return (
    <div onClick={handleOuter} style={{ padding: "50px", background: "#eee" }}>
      Outer Div
      <div onClick={handleInner} style={{ padding: "30px", background: "#ccc" }}>
        Inner Div
      </div>
      <div onClick={thirdhandler} style={{ padding: "15px", background: "orange" }} >Third</div>
      <div style={{margin:'15px'}} > {a} </div>
    </div>
  );
}


export default EventBubbling;
