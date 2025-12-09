import { useEffect, useState } from "react";
import "./Favorie.css"

function Favorie() {
    //récupération depuis la base de donnée
    const [favorites, setFavorites] = useState([]);

    // récupération de la liste des favorites
   useEffect(()=>{
        let data = JSON.parse(localStorage.getItem("favorites"));
        if (data) {
            setFavorites(data)

        }
   }, []);

    return ( 
        <div className="favorie">
            <h1>Liste des favoris</h1>
            <div className="favorie-liste">
                {
                    favorites?.map(favori =>{
                        return(
                            <div key={favori.id} className="favorie-item">
                                <h3>{favori.name}</h3>
                                <span>{favori.prix}</span>
                            </div>
                        )
                    })
                }
            </div>
        </div>
     );
}

export default Favorie;