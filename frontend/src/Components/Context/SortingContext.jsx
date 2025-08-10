import React from "react";
import { createContext, useState } from "react";

export const SortingContext = createContext();

export function SortingProvider({children}){

    const[isAZSortingActive, setAZSorting] = useState(false);
    const[isPriceSortingActive, setPriceSorting] = useState(false);
    

    const toggleAZSorting = ()=> {
        if(isPriceSortingActive) setPriceSorting(false)
        setAZSorting(prev => !prev);
    }

    const togglePriceSorting = ()=> {
        if(isAZSortingActive) setAZSorting(false)
        setPriceSorting(prev => !prev);
    }

    return(
        <SortingContext.Provider value={{isAZSortingActive, isPriceSortingActive, toggleAZSorting, togglePriceSorting}}>
            {children}
        </SortingContext.Provider>
    )

}

