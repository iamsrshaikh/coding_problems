import React from "react";
import { FaSearch } from "react-icons/fa";
import { MdCancel } from "react-icons/md";

import styles from "./InputBar.module.css";

const InputBar = ({ query, handleQueryChange, handleClearQuery }) => {
    return (
        <div className={styles.inputBar}>
            <FaSearch />
            <input
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search......"
            />
            {query && <div onClick={handleClearQuery}>
                <MdCancel />
            </div>}
        </div>
    );
};

export default InputBar;
