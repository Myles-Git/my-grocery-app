import React from "react";
import { useEffect, useState, useContext} from "react";
import ProductCard from "../Card/ProductCard";
import ProductsHandlerBar from "../Layout/ProductsHandlerBar";
import { SortingContext } from "../Context/SortingContext";
import { SearcherContext } from "../Context/SearcherContext";
import CategoryMenu from "../Layout/CategoryMenu";
import { CategoryMenuContext } from "../Context/CategoryMenuContext";

function AllProductsPage() {

  const [productsData, setProductsData] = useState([]);
  const {isAZSortingActive, isPriceSortingActive} = useContext(SortingContext);
  const {isSearcherOn, productToSearch} = useContext(SearcherContext);
  const {isAllProductsOn, isMeatOn, isFishOn, isVegetablesOn, isFruitOn, isPastaOn} = useContext(CategoryMenuContext);

  useEffect(() => {

    let endpoint = "http://localhost:3000/products";
 
    if(isMeatOn){
      endpoint += "/meat"
    }
    else if(isFishOn){
      endpoint += "/fish"
    }
    else if(isVegetablesOn){
      endpoint += "/vegetables"
    }
    else if(isFruitOn){
      endpoint += "/fruit"
    }
    else if(isPastaOn){
      endpoint += "/pasta"
    }
      
    fetch(endpoint)
      .then(response => {
          if(!response.ok) throw new Error(`HTTP error. status: ${response.status}`)
          return response.json()
      })
      .then((data => setProductsData(data)))
      .catch(error => console.error("Error during fetch: ", error))
      }, [isAllProductsOn, isMeatOn, isFishOn, isVegetablesOn, isFruitOn, isPastaOn]);

  function sortedProducts(){
    if(isAZSortingActive === true){
      const sortedProductsArray = [...productsData].sort((a, b) => a.name.localeCompare(b.name))
      return sortedProductsArray;
    }
    else if(isPriceSortingActive === true){
      const sortedProductsArray = [...productsData].sort((a, b) => (a.price - b.price))
      return sortedProductsArray;
    }
    else return productsData;
  }

  function searchedProduct(){
    if(isSearcherOn && productToSearch != ""){
      const filteredProductsArray = [...productsData].filter(product => (product.name.toLowerCase() === productToSearch.toLowerCase()))
      return filteredProductsArray;
    }
    else return productsData;
  }

  return (
    <div className="products-page-container">
      <CategoryMenu />
      <div className="all-products-page">
          <div className="products-handler-bar-container-in-products-page">
            <ProductsHandlerBar />
          </div>
          <div className="products-cards-container">
            {isSearcherOn ? (
                searchedProduct().map((product) => (
                <ProductCard
                    key={product.id}
                    id={product.id}
                    image={product.product_image_url}
                    name={product.name}
                    price={product.price}
                />
                ))
                ) : (
                    sortedProducts().map((product) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      image={product.product_image_url}
                      name={product.name}
                      price={product.price}
                    />
                    ))
                    )
            }
          </div>
      </div> 
    </div>    
  )
}

export default AllProductsPage;
