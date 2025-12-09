import { Link, useParams } from "react-router-dom";
import "./Detail.css";
import { products } from "../../data/products";
import { useEffect, useState } from "react";

function Detail() {
  const id = parseInt(useParams().id); // useParams() permet de récupérer tout les pramètres

  const [detail, setDetail] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [isFavorite, setisFavorite] = useState(true);

  // const toggleFavorite = ()=>{     //Cette fonction permet d'ajouter et de retirer
    // setisFavorite(!isFavorite)   
  // }

  function toggleFavorite() {
    setisFavorite(!isFavorite)
    //Récupération de la liste des favoris (local storage ici va récupérer la base de donnée pour nous)
    let data = JSON.parse(localStorage.getItem("favorites"));
    if (data) {
      const theProduct = data.find(produit=>{
        return produit.id === id;
      });
      if (theProduct) {
        data = data.filter(produit=>{
          return produit.id !==id;
        });
      } else {
        data.push(detail)
      }

    } else {
      data = [detail];
    }
    localStorage.setItem("favorites", JSON.stringify(data));
  };

  useEffect( function () {
    let data = JSON.parse(localStorage.getItem("favorites"));
    if (data) {
      const theProduct = data.find(produit =>{
        return produit.id === id;
      });
      
      if (theProduct) {
        setisFavorite(!isFavorite);
      }
    }
  }, []);

  useEffect(() => {
    const product = products.find((produit) => {
      // console.log(produit);
      return produit.id === id;
    });
    setDetail(product);

    // recuperons tous les meubles similaires à notre meuble

    const datas = products.filter((item) =>
      item.categorie.includes(product.categorie)
    );
    setSimilar(datas);
    // console.log(datas);
  }, [id]);

  return (
    <section className="details">
      <div className="detail">
        <div className="image">
          <img src={`${detail?.image}`} alt="" />
        </div>
        {/* ? permet de vérifier si ça existe */}
        <div className="container">
          <div className="info">
            <h3>{detail?.name}</h3>
            <span style={{paddingTop: '10px'}}>
              ${detail?.prix} - <button onClick={toggleFavorite} style={{backgroundColor: isFavorite ? "#ffa500":"#1877f2"}} >{
              isFavorite ? 'retirer de favoris': 'ajouter au favoris'}</button>
            {/* // si la condition est vraie, elle exécute le code qui est avant ? si non elle exécute le code qui est après : */}
            </span>
          </div>
          <p>{detail?.description}</p>
        </div>
      </div>
      <div className="similar-list">
        <h3>Les meubles similaire</h3>
        <div className="similar-container">
            {
              similar.map(item => 
              <Link key={item.id} className="item" to={`/details/${item.id}`} >
                <p>{item.name}</p>
              </Link>)
            }
        </div>
      </div>
    </section>
  );
}

export default Detail;
