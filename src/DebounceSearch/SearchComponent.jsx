import React, { useEffect, useState } from 'react'
import InputBar from './InputBar';
import { fetchUserData, searchUserData } from './service';
import TableData from './TableData';
import { useDebounce } from '../commonHooks/useDebounce';

const SearchComponent = () => {
    const [userName, setUserName] = useState('');
    const [userData, setUserData] = useState([]);


    const debounceSearch = useDebounce(userName, 300)

    useEffect(() => {
        async function getData() {
            const data = await fetchUserData();
            setUserData(data)
        }

        getData();

    }, []);

    useEffect(() => {
        async function searchData() {
            const data = await searchUserData(debounceSearch);
            setUserData(data);
        }

        searchData();
    }, [debounceSearch])

    return (
        <div className='searchContainer'>
            <InputBar userName={userName} setUserName={setUserName} />
            <TableData userData={userData}/>
        </div>
    )
}

export default SearchComponent