 import { useState } from "react";
 import "./StudentCard.css";
function StudentCard(props) {

    // État pour afficher ou masquer les coordonnées
    const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

    // Fonction pour inverser l'affichage
    function basculerInformations() {
        setCoordonneesVisibles(!coordonneesVisibles);
    }

    return (
        <>
            <div className="student-card-wrapper">

                <div className="card">

                    <img
                        src={props.image}
                        alt="Photo de l'étudiant"
                    />

                    <h1>Fiche étudiant</h1>

                    <p>
                        <strong>Nom & Prénom :</strong>
                        {" "}{props.prenom} {props.nom}
                    </p>

                    {/* Affichage conditionnel des coordonnées */}
                    {coordonneesVisibles && (
                        <div>
                            <p>Email : {props.email}</p>
                            <p>Téléphone : {props.telephone}</p>
                        </div>
                    )}

                    <p>Filière : {props.filiere}</p>

                    <p>Année : {props.anneeEtude}</p>

                    <p>Groupe : {props.groupe}</p>

                    <p>Ville : {props.ville}</p>

                    {/* Bouton afficher / masquer */}
                    <button onClick={basculerInformations}>
                        {coordonneesVisibles
                            ? "Masquer les informations"
                            : "Afficher les informations"}
                    </button>

                    {/* Bouton modifier */}
                    <button onClick={() => props.onModifier(props.id)}>
                        Modifier
                    </button>

                    {/* Bouton supprimer */}
                    <button onClick={() => props.onSupprimer(props.id)}>
                        Supprimer
                    </button>

                </div>

            </div>
        </>
    );
}

export default StudentCard;
