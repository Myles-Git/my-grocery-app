import React, {useContext} from "react";
import { CategoryMenuContext } from "../Context/CategoryMenuContext";

function CategoryMenu(){

    const {setAllProducts, setMeat, setFish, setVegetables, setFruit, setPasta} = useContext(CategoryMenuContext);

    const handleClick = (selectCategoryFunction)=> {
        setAllProducts(false)
        setMeat(false)
        setFish(false)
        setVegetables(false)
        setFruit(false)
        setPasta(false)
        selectCategoryFunction(true);
    }

    return(
        <div className="category-menu-container">
            <button className="category-button" onClick={()=> handleClick(setAllProducts)}>All Products</button>
            <button className="category-button" onClick={()=> handleClick(setMeat)}>Meat</button>
            <button className="category-button" onClick={()=> handleClick(setFish)}>Fish</button> 
            <button className="category-button" onClick={()=> handleClick(setVegetables)}>Vegetables</button>
            <button className="category-button" onClick={()=> handleClick(setFruit)}>Fruit</button>
            <button className="category-button" onClick={()=> handleClick(setPasta)}>Pasta</button>
        </div>
    )
}

export default CategoryMenu;