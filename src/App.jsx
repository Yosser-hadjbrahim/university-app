import { useState } from "react";
import Counter from "./components/Counter.jsx";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import StudentCard from "./components/StudentCard.jsx";
import "./App.css";
import studentImage from "./assets/image.jpg";

function App() {

    // 1. État : liste des étudiants
    const [etudiants, setEtudiants] = useState([
        {
            id: 1,
            prenom: "Slim",
            nom: "Boubaker",
            email: "slim@gmail.com",
            telephone: "99999999",
            filiere: "GLSI",
            anneeEtude: "2ème année",
            groupe: "GLSI 2",
            ville: "Mahdia",
            image: studentImage
        },
        {
            id: 2,
            prenom: "Sarra",
            nom: "Trabelsi",
            email: "sarra@gmail.com",
            telephone: "22222222",
            filiere: "GLSI",
            anneeEtude: "2ème année",
            groupe: "GLSI 2",
            ville: "Monastir",
            image: studentImage
        },
        {
            id: 3,
            prenom: "Mariem",
            nom: "Khalfallah",
            email: "mariem@gmail.com",
            telephone: "55555555",
            filiere: "GLSI",
            anneeEtude: "2ème année",
            groupe: "GLSI 2",
            ville: "Mahdia",
            image: studentImage
        }
    ]);

    // 2. État : recherche par filière
    const [recherche, setRecherche] = useState("");

    // 3. Ajouter un étudiant
    function ajouterEtudiant() {

        const nouvelEtudiant = {
            id: Date.now(),
            prenom: "Ahmed",
            nom: "Ben Ali",
            email: "ahmed@gmail.com",
            telephone: "12345678",
            filiere: "GLSI",
            anneeEtude: "2ème année",
            groupe: "GLSI 2",
            ville: "Mahdia",
            image: studentImage
        };

        setEtudiants([...etudiants, nouvelEtudiant]);
    }

    // 4. Supprimer un étudiant
    function supprimerEtudiant(id) {

        setEtudiants(
            etudiants.filter(
                (etudiant) => etudiant.id !== id
            )
        );
    }

    // 5. Modifier le prénom d'un étudiant
    function modifierEtudiant(id) {

        const nouveauPrenom = prompt("Entrer le nouveau prénom :");

        if (nouveauPrenom === null) {
            return;
        }

        if (nouveauPrenom.trim() === "") {
            alert("Le prénom ne peut pas être vide !");
            return;
        }

        setEtudiants(
            etudiants.map((etudiant) =>
                etudiant.id === id
                    ? { ...etudiant, prenom: nouveauPrenom.trim() }
                    : etudiant
            )
        );
    }

    // 6. Filtrer les étudiants selon leur filière
    const etudiantsFiltres = etudiants.filter((etudiant) =>
        etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
    );

    return (
        <div className="app" id="accueil">

            <Header />

            <Navbar />

            

            <main id="etudiants" className="students-list">

                <h2>Liste des étudiants</h2>

                {/* Bouton pour ajouter un étudiant */}
                <button onClick={ajouterEtudiant}>
                    Ajouter un étudiant
                </button>

                {/* Recherche par filière */}
                <div className="recherche">
                    <input
                        type="text"
                        placeholder="Rechercher par filière..."
                        value={recherche}
                        onChange={(e) => setRecherche(e.target.value)}
                    />
                </div>

                {/* Affichage de la liste filtrée */}
                {etudiantsFiltres.map((etudiant) => (
                    <StudentCard
                        key={etudiant.id}
                        id={etudiant.id}
                        prenom={etudiant.prenom}
                        nom={etudiant.nom}
                        email={etudiant.email}
                        telephone={etudiant.telephone}
                        filiere={etudiant.filiere}
                        anneeEtude={etudiant.anneeEtude}
                        groupe={etudiant.groupe}
                        ville={etudiant.ville}
                        image={etudiant.image}
                        onSupprimer={supprimerEtudiant}
                        onModifier={modifierEtudiant}
                    />
                ))}

                {etudiantsFiltres.length === 0 && (
                    <p>Aucun étudiant trouvé.</p>
                )}

            </main>

            <Counter />

            <Footer />

        </div>
    );
}

export default App;
