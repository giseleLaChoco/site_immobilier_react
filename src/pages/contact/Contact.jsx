
import { useState } from "react";
import Swal from 'sweetalert2';
import "./Contact.css"

function Contact() {

    const [subjet, setsubjet] = useState("");
    const [email, setemail] = useState("");
    const [message, setmessage] =useState("");
    const [errors, seterrors] = useState([]);

    const handSubmit = (e)=>{
        e.preventDefault();
        seterrors([]);

        // control des ereurs
        if(subjet === ""){
            let message = "Veuillez préciser l'objet de votre message"
            seterrors(oldValue => [...oldValue,message])
        }

        if(email === ""){
            let message = "Veuillez entrer votre email"
            seterrors(oldValue => [...oldValue,message])
        }

        if(message === ""){
            let message = "Veuillez entrer votre  message"
            seterrors(oldValue => [...oldValue,message])
        }
        if(errors?.length === 0){
            const info = {
                subjet,
                email,
                message
            }
            // console.log(info);
            Swal.fire({
                title: "Oups!",
                text: "Désolé veuillez rempli tout les champs!",
                icon: "error"
            });
        }else {
            const info = {
                subjet,
                email,
                message
            }
            Swal.fire({
                title: "Félicitation!",
                text: "Formulaire envoyé avec succès!",
                icon: "success"
            });
        }
      
    }
    
    return ( 
        <div className="contact">
            <h1>Formulaire de contact</h1>
            <form action="">
                {
                    (errors?.length > 0) && errors?.map((error,index) => <p key={index} style={{color: 'red'}}>{error}</p>)
                }
                <div className="form-group">
                    <label htmlFor="">Sujet:</label>
                    <input value={subjet} onChange={(e)=> setsubjet(e.target.value)} type="text" name="subjet" id="" placeholder="Sujet" />
                </div>
                <div className="form-group">
                    <label htmlFor="">Email:</label>
                    <input value={email} onChange={(e)=> setemail(e.target.value)} type="email" name="email" id="" placeholder="Email" />
                </div>
                <div className="form-group">
                    <textarea value={message} onChange={(e)=> setmessage(e.target.value)} name="message" id="" cols="30" rows="10" placeholder="Message"></textarea>
                </div>
                <button type="submit" onClick={handSubmit}>Soumettre</button>
            </form>
        </div>
     );
}

export default Contact;