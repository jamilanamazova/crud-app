import React, { useRef } from 'react'

function Modal({setIsModal,selectedItem,setSelectedItem,formSubmit}) {
  const modalRef=useRef(null);
    //hara klik ediremse onu mene targer kimi verecek
  const myFunc=(e)=>{
    //klikinde domla bagli isler gorur
    // console.log(modalRef.current.style.background="blue")
    //klik etdiyim yer menim modal kontainerime beraberdise
    if(e.target===modalRef.current){
        setIsModal(false)
    }
  }
  return (
    <div className='modal-container' onClick={myFunc} ref={modalRef}>
        <form className="modal-elem" onSubmit={formSubmit}>
            {/* bu elemente klik edende modal-elem ve containerede click etmis oluram */}
            <input type="text"id="name" value={selectedItem.name} onChange={(e)=>setSelectedItem({
                ...selectedItem,
                name:e.target.value
            })}/>
            <input type="text" id="value" value={selectedItem.value} onChange={(e)=>setSelectedItem({
                ...selectedItem,
                value:e.target.value
            })}/>
            <input type="text" id="change" value={selectedItem.change} onChange={(e)=>setSelectedItem({
                ...selectedItem,
                change:e.target.value
            })}/>
            <button>Edit</button>
        </form>
    </div>
  )
}

export default Modal