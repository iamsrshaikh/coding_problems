import React from 'react';

import styles from './SearchResults.module.css';

const SearchResults = ({ suggestionResult, handleSelect }) => {
    return (
        <div className={styles.resultContainer}>
            {suggestionResult?.length > 0 && <ul className={styles.suggestionList}>

                {suggestionResult.map((product) => (
                    <li
                        key={product.id}
                        onClick={() => handleSelect(product)}
                        className={styles.suggestionItem}
                    >
                        {product.title}
                    </li>
                ))}

            </ul>}

        </div>
    )
}

export default SearchResults;