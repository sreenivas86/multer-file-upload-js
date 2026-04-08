
import {useState} from 'react';
import './App.css';

function App() {
  const [img,setImg]= useState();
  const formData=new FormData();
  formData.append("image",img)
  const handleClick=()=>{
    fetch('http://127.0.0.1:5655/single',{
      method:"POST",
      body:formData
    }).then((res)=>{
      console.log(res)
    }).catch((err)=>{
      console.log(err)
    })
  }
  return (
    <div className="App">
      <h1>Upload Image</h1>
      <input type="file" onChange={(e)=>{setImg(e.target.files[0])}} />
      <br/>
      <button onClick={handleClick}>submit</button>
    </div>
  );
}

export default App;
