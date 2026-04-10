import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
function Login(props) {

const navigate=useNavigate()
  const [eusername,seteusername]=useState()
  const [epaasword,setepassword]=useState()
  const [ruser,setRuser]=useState(true)

  const users=props.users


  function handleUinput(evt)
  {
 seteusername(evt.target.value)
  }

  function handlePinput(evt)
  {
setepassword(evt.target.value)
  }

  function checkUser(){
    console.log(users)
    var userfound=false
    users.forEach(function(item)

  {
    
    if(item.username===eusername && item.password===epaasword)
    {
console.log("Success")
userfound=true
navigate("/landing" , {state:{user:eusername}})
    }
 
  })

  if(userfound)
  {
    console.log("Login Successfull")
  }
  else{
    setRuser(false)
    console.log("Login Fail")
  }
  }

  return (<div className="bg-black p-10">
    <div className="bg-[#EFEFEF] p-10 border rounded-md">
      <h1 className="text-3xl font-medium">Hey hi</h1>
      {ruser?<p>I help you to manage your activities after you login</p>:<p className="text-red-500">Please Signup before Login</p>}

      <div className="flex flex-col gap-2 my-2">
        <input onChange={handleUinput} type="text" className="w-52 border-black p-1 bg-transparent border rounded-md " placeholder="Username" />

        <input onChange={handlePinput} type="text" className="w-52 border-black p-1 bg-transparent border rounded-md " placeholder="Password" />

        <button onClick={checkUser} className="bg-[#8272DA] w-24 p-1 rounded-md"> Login</button>
        <p>Don't have an account ? <Link to={"/signup"} className="underline">Signup</Link> </p>
      </div>
    </div>



  </div>)
}
export default Login