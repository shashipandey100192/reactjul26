import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import { increment,addressfunc } from './Myactions.js';

function Reduxpage() {
const xyz = useDispatch();
const studentage = useSelector((state)=>state.counter.age);
const useraddress = useSelector((state)=>state.counter.newaddress);

  return (
    <div>Reduxpage {studentage}
     <button onClick={() => xyz(increment())}
        > click to change state </button>

        <button onClick={() => xyz(addressfunc())}
        > updateaddress </button>
    
    {useraddress}

    </div>



  )
}

export default Reduxpage