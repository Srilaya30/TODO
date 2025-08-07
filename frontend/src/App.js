// import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [editid,seteditid] = useState(-1)
  const [edittitle,setedittitle] = useState('')
  const [editdescription, seteditdescription] = useState('')
  const [title,settitle]=useState("");
  const [description,setdescription]=useState("");
  const [todos,settodo]=useState([])
  const [error,seterror]=useState('')
  const [Message,setMessage]=useState('')
  // const Message="successfully..."
  // const error="error not saved"
  const funsubmit=()=>{
    seterror('')
    if(title.trim() !=='' && description.trim() !==''){
      fetch('http://localhost:3000/todo',{
        method:"POST",
        headers:{
          'Content-type':"application/json"
        },
        body:JSON.stringify({title,description})
      })
      .then((res)=>{
        if(res.ok){
          //settodo([...todos,{title,description}])
          settitle('')
          setdescription('')
          setMessage("successful")
          seterror('')
          setTimeout(()=>setMessage(''),2000)
          getitem()
        }
        else{
          seterror("item not created")
          setTimeout(()=>seterror(''),2000)
        }
        console.log(todos);
      })
      .catch((err)=>console.log(err))
      // settodo([...todos,{title,description}])
      
    }
  }
useEffect(()=>{
  getitem()
},[])
const getitem=()=>{
  fetch('http://localhost:3000/todo')
  .then((res)=>{
    return res.json()
  })
  .then((res)=>{
    settodo(res)
    // console.log(res)-->by refreshing the web page we get the total data in the web console
  })
}
const updatedata = ()=>{
    if ( edittitle.trim() !== "" && editdescription.trim() !== "" ){
        
        fetch('http://localhost:3000/todo/'+editid,{

          method:"PUT",
          headers :{
            'Content-type':"application/json"
          },
          body: JSON.stringify({title : edittitle,description : editdescription})

        }  )
        .then((res) => {
        if (res.ok) {
          settitle('')
          setdescription('')
          seteditid(-1)
          getitem()

        } else {
          seterror("Item not created")
          
        }
        console.log("hiii"+todos)
      })
      .catch((err) => {
        seterror("Item not created")
        console.error(err)
      });

        
        

     }
  }

  const Delete_item =(id)=>{
      if (window.confirm("confirm delete")){
          fetch('http://localhost:3000/todo/'+id, {
              method:"DELETE"
          }  )
          .then(() => {
             const update = todos.filter((item) => item._id!==id)
             settodo(update)
          })
      }
  }



  return (
    <>
      <div className="App">
        <h2>TODO Project</h2>
      </div>
      <div className='row container-sm p-4 '>
        <div className='form-group d-flex gap-3'>
          <input type='text' className='form-control' value={title} onChange={(e)=>settitle(e.target.value)} placeholder='title'></input>
          <input type='text' className='form-control' value={description} onChange={(e)=>setdescription(e.target.value)} placeholder='description'></input>
          <button className='btn btn-secondary' onClick={funsubmit}>submit</button>
          
        </div>
        {Message && <p>{Message}</p>}
        {error && <p>{error}</p>}
      </div>
      <div className='row mt-3'>
        <ul className='list-group'>
          { todos.map((items, index)=>
            <li  key ={index} className='list-group-item w-auto d-flex justify-content-between ms-4'>
            {
                  (editid == -1 || items._id !== editid )  ?
                  <div className='d-flex flex-column'>   
                  <span>{items.title}</span>
                  <span>{items.description}</span>
                  </div>
                  :
                  <div className='form-group d-flex gap-3 '>
                        <input className='form-control' value={edittitle}  onChange={(e)=>setedittitle(e.target.value)}   placeholder='title' type='text'></input>
                        <input className='form-control' value={editdescription} onChange={(e)=>seteditdescription(e.target.value)}  placeholder='description' type='text'></input>
                
                </div>
            }
                {    (editid == -1 || items._id !== editid )  ?
                  <div className='d-flex gap-2' >
                    <button className='btn btn-success' onClick={()=> {seteditid(items._id);   setedittitle(items.title);  seteditdescription(items.description)}}>edit</button>
                    <button className='btn btn-danger' onClick={ ()=> Delete_item(items._id)}>Delete</button>
                  </div>

                  :


                  <div className='d-flex gap-2' >
                    <button className='btn btn-warning' onClick={updatedata}>update</button>
                    <button className='btn btn-danger' onClick={()=>seteditid(-1) }>cancel</button>
                  </div>

                }
            </li>
          )}
          
        </ul>
      </div>
    </>
  
  );
}

export default App;