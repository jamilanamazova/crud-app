import React, { useState } from 'react'
import {data} from '../data'
import Modal from './Modal';

function Table() {
    const[state,setState]=useState(data)
    const[isModal, setIsModal] = useState(false)
    //olan datani yazdirmaq ucun(update hissesinde)
    const[selectedItem, setSelectedItem] = useState({})
    const deleteTicker=(param)=>{
        setState(state.filter(item=>item.ticker!==param))
    };
    const updateTicker=(param)=>{
        //update prosesi baslayan kimi true olsun
        setIsModal(true)
        setSelectedItem(param)
    }
    const formSubmit=(e)=>{
        e.preventDefault()
        console.log(selectedItem);
        console.log(state);

        const foundedItem=state.find(item=>item.ticker===selectedItem.ticker)
        foundedItem.name=selectedItem.name
        foundedItem.value=selectedItem.value
        foundedItem.change=selectedItem.change
        setIsModal(false);
        setState([...state])
    }
  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>name</th>
                    <th>ticker</th>
                    <th>value</th>
                    <th>change</th>
                    <th>actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    state.map(item=><tr key={item.ticker}>
                        <td >{item.name}</td>
                        <td>{item.ticker}</td>
                        <td>{item.value}</td>
                        <td style={item.change.slice(0,-1)>0 ?{"color":"green"} :{"color":"red"}}>{item.change}</td>
                        <td>
                            <button onClick={()=>deleteTicker(item.ticker)}>delete</button>
                            <button onClick={()=>updateTicker(item)}>update</button>
                        </td>
                    </tr>)
                }
            </tbody>
        </table>
        {/* props olaraq alib onsubmitine otururuk */}
        {isModal&&<Modal setIsModal={setIsModal} selectedItem={selectedItem} setSelectedItem={setSelectedItem} formSubmit={formSubmit}/>}
    </div>
  )
}

export default Table