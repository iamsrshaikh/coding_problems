import React from 'react'

const InputBar = ({ userName, setUserName }) => {
    const handleChange = (e) => {
        setUserName(e.target.value)
    }

    return (
        <div className='inputContainer'>
            <input placeholder='Search User...' value={userName} onChange={handleChange} />
        </div>
    )
}

export default InputBar