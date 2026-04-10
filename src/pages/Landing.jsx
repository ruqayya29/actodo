import { useState } from 'react'
import Header from "../components/Header"
import Cards from "../components/Cards"
import TodoContainer from "../components/TodoContainer"
import { useLocation } from "react-router-dom"

function Landing()
{
    const data=useLocation()
  return(
  <div className='bg-black p-16'>
      <div className='bg-[#EFEFEF] p-10 border rounded md'>
        {/*Header*/}
        <Header name={data.state.user}/>
        {/*Cards*/}
        <div className='flex justify-between gap-7 my-5 flex-wrap'>
          <Cards bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
          <Cards bgcolor={"#FD6663"} title={"December 19"} subtitle={"12:15:03"} />
          <Cards bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"} />
        </div>
        {/*TodoContainer*/}
        <TodoContainer />
      </div>
    </div>
  )
}
export default Landing