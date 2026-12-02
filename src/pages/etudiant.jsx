import { useState, useContext } from "react";
import StudentCard from "../components/studentcard.jsx";
import StudentForm from "../components/studentform.jsx";
import { StudentContext } from "../context/studentcontext";

function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [recherche, setRecherche] = useState("");

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = { ...nouvelEtudiant, id: Date.now() };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Entrez le nouveau prénom :");
    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
      setEtudiants((anciens) =>
        anciens.map((e) =>
          e.id === id ? { ...e, prenom: nouveauPrenom.trim() } : e
        )
      );
    }
  }

  const texte = recherche.toLowerCase();
  const etudiantsFiltres = etudiants.filter(
    (e) =>
      e.nom.toLowerCase().includes(texte) ||
      e.prenom.toLowerCase().includes(texte) ||
      e.filiere.toLowerCase().includes(texte)
  );

  return (
    <main className="main">
      <StudentForm onAjouter={ajouterEtudiant} />

      <input
        className="search-bar"
        type="text"
        placeholder="Rechercher par nom, prénom ou filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="cards">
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
      </div>

      {etudiantsFiltres.length === 0 && (
        <p className="empty">Aucun étudiant trouvé.</p>
      )}
    </main>
  );
}

export default Etudiants;