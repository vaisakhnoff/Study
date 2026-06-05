import React from 'react'
import { useSelector } from 'react-redux'

const Child = () => {
    const value = useSelector((state)=>state.counter.value)
  return (
    <div>
      <h1>{value}</h1>
    </div>
  )
}

export default Child
