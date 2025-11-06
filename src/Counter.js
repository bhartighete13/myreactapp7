import React, { useState } from 'react'
import { useMemo } from 'react';
export const Counter = () => {
    const [counterOne,setCounterOne]=useState(0);
    const [counterTwo,setCounterTwo]=useState(0);
    const incrementOne =()=>
        {
            setCounterOne(counterOne+1)
        }
        const incrementTwo =()=>
            {
                setCounterTwo(counterTwo+1)
            }
            // const isEven=()=>{
            //     return counterOne%2===0
            // }

            const isEven=useMemo(()=>{
                let i=0;
                while(i<200000000)
                    i++;
                     return counterOne%2===0
                 },[counterOne])


  return (
    <div>
        
        <div><button onClick={incrementOne}>Count One-{counterOne}</button></div>
        <span>{isEven?'Even':'Odd'}</span>
        <div><button onClick={incrementTwo}>Count Two-{counterTwo}</button></div>
    </div>
  )
}
