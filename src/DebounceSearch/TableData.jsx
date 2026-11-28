import React from 'react'

const TableData = ({ userData }) => {
    return (
        <div className='table-container'>
            <table className='styled-table'>
                <thead>
                    <tr>
                        <th>UserId</th>
                        <th>FirstName</th>
                        <th>LastName</th>
                        <th>EmailID</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {userData?.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.firstName}</td>
                            <td>{user.lastName}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TableData