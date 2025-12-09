import "./Home.css";
import { products } from "../../data/products";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {

  const [search, setSearch] = useState("")
  const [listProducts, setListproducts] = useState([])

  function handleSearch() {
    // console.log("serch!  ", search);
   const result =  products.filter(item=> item.name.toLowerCase().includes(search.toLowerCase()))
  //  console.log(result); 
   setListproducts(result);
  }

  useEffect(function () {
    setListproducts(products) 
  },[])

  return (
    <div>
      <section className="banner">
        <div className="banner-iner">
          <h1>Site immobolier</h1>
          <h3>Le luxe à un prix insignifiant.</h3>
        </div>
      </section>
      <div className="container">
        <section className="search-container">
          <p>Rechercher par nom</p>
          <div className="search-bar">
            {/* On récupère au fur et à mesure la valeur de input qu'on tape */}
            <input onChange={(e) => setSearch(e.target.value)} value={search} type="search" placeholder="Rechercher..." />
            <button onClick={handleSearch}>Envoyer</button>
          </div>
        </section>
        <section className="product_list">
          <h2>Liste des produits</h2>
          <div className="product_list-cards">
            {
              listProducts.length > 0 ?
              listProducts.map((produit) => (     // l'affichage des produits avec la méthode map dynamiquement
              <div key={produit.id} className="card">
                <img src={produit.image} alt="" />
                <h3>{produit.name}</h3>
                <span>${produit.prix}</span>
                <p>{produit.description.substring(0, 50)}...</p>
                <div className="button">
                  <Link to={`/details/${produit.id}`}> Voir les détails</Link>
                </div>
              </div>
            ))
            :
                <h3 style={{color: "#333"}}>Aucun produit disponible</h3>
            }
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
