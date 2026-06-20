// import { Link } from "react-router-dom"
import Header from "../layout/Header"
import ProductCard from "../Product/ProductCard"

import { useState, useContext } from "react";
import Footer from "../layout/Footer";
import ThemeContext from "../../store/ThemeContext";
import SEO from "../SEO";

const Home = () => {
    const {products, loding, category, allProducts} = useContext(ThemeContext);
    const [currentPage, setCurrentPage] = useState(1);
    let categoryFilteredProducts ;
    {category === "" ? (
        categoryFilteredProducts = products 
    ):(
        categoryFilteredProducts = allProducts.filter((product)=>
        category === "" ? true : product.category === category 
        )
    )}
     
    const productsPerPage = 8;

    const lastIndex = currentPage * productsPerPage;
    const firstIndex = lastIndex - productsPerPage;
    const currentProducts = categoryFilteredProducts.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(categoryFilteredProducts.length / productsPerPage);

    const pageButton = [];
    for(let i=0; i<totalPages; i++){
        pageButton.push(
            <button key={i+1} onClick={()=>setCurrentPage(i+1)} className={currentPage === i + 1 ? "active" : ""} >{i+1}</button>

        ) 
       
    };

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SmallBazaar",
    url: "https://rcsmallbazaar.netlify.app/",
  };

  return (
  <>
    <SEO
      title="SmallBazaar - Online Shopping for Fashion, Electronics, Beauty & More"
      description="Shop fashion, beauty, groceries, furniture, electronics and more on SmallBazaar. Explore trending products and everyday deals."
      keywords="SmallBazaar, online shopping, ecommerce, fashion, electronics, beauty, groceries, furniture"
      url="https://rcsmallbazaar.netlify.app/"
      schema={homeSchema}
    />
    <Header />
    {loding ? (
             <span>Loading...</span>       
    ):(<>
            <div className="productContainer">
                {currentProducts.map((item)=>(<ProductCard key={item.id} id={item.id} image={item.images}  rating={item.rating} brand={item.brand} product={item.title} price={item.price}  />))}
            </div>
            <div className="pagination">
                <button onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage === 1} >Prev</button>
                {pageButton}
                
                <button onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage === totalPages } >Next</button>
            </div>
        </>
    )}
    <Footer />


   
</>
  )
}

export default Home