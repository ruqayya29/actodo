import { Link, Navigate } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
function Signup(props) {
const navigate=useNavigate()
  const users = props.users
  const setusers = props.setusers


  const [eusername, seteusername] = useState()
  const [epaasword, setepassword] = useState()

    function handleUinput(evt)
  {
 seteusername(evt.target.value)
  }

  function handlePinput(evt)
  {
setepassword(evt.target.value)
  }

  function addUser()
  {
setusers([...users,{username:eusername,password:epaasword}])
navigate("/")
  }

  return (
    <div className="bg-black p-10">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        <h1 className="text-3xl font-medium">Hey hi</h1>
        <p>Sign Up here</p>

        <div className="flex flex-col gap-2 my-2">
          <input onChange={handleUinput} type="text" className="w-52 border-black p-1 bg-transparent border rounded-md " placeholder="Username" />

          <input onChange={handlePinput} type="text" className="w-52 border-black p-1 bg-transparent border rounded-md " placeholder="Password" />
          <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md " placeholder="Confirm Password" />

          <button onClick={addUser} className="bg-[#FCA201] w-24 p-1 rounded-md"> SignUp</button>
          <p>Already have an account ? <Link to={"/"} className="underline">Login</Link> </p>
        </div>
      </div>



    </div>

  )
}
export default Signup