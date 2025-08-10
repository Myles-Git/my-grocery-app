import React, { createContext, useState } from "react";

export const CategoryMenuContext = createContext();

export function CategoryMenuProvider({children}){

    const [isAllProductsOn, setAllProducts] = useState(true);
    const [isMeatOn, setMeat] = useState(false);
    const [isFishOn, setFish] = useState(false);
    const [isVegetablesOn, setVegetables] = useState(false);
    const [isFruitOn, setFruit] = useState(false);
    const [isPastaOn, setPasta] = useState(false);

    return(
        <CategoryMenuContext.Provider value={{isAllProductsOn, isMeatOn, isFishOn, isVegetablesOn, isFruitOn, isPastaOn, setAllProducts, setMeat, setFish, setVegetables, setFruit, setPasta}}>
            {children}
        </CategoryMenuContext.Provider>
    )
}