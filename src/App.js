import React, { useState, useEffect } from 'react';
import './App.css';
import Titre from './components/Titre';
import Calendrier from './components/Calendrier';
import InsertionTache from './components/InsertionTache';
import ListeTaches from './components/ListeTaches';

function App() {
  const [taches, setTaches] = useState([]);
  const [dateSelectionnee, setDateSelectionnee] = useState(new Date());

  // Charger les tâches depuis le localStorage au démarrage
  useEffect(() => {
    const tachesSauvegardees = localStorage.getItem('taches');
    if (tachesSauvegardees) {
      setTaches(JSON.parse(tachesSauvegardees));
    }
  }, []);

  // Sauvegarder les tâches dans le localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem('taches', JSON.stringify(taches));
  }, [taches]);

  // Ajouter une nouvelle tâche
  const ajouterTache = (texte) => {
    if (texte.trim() === '') return;
    
    const nouvelleTache = {
      id: Date.now(),
      texte: texte,
      date: new Date(dateSelectionnee),
      terminee: false
    };
    
    setTaches([...taches, nouvelleTache]);
  };

  // Basculer l'état d'une tâche (terminée/non terminée)
  const basculerTache = (id) => {
    setTaches(taches.map(tache => 
      tache.id === id ? { ...tache, terminee: !tache.terminee } : tache
    ));
  };

  // Supprimer une tâche
  const supprimerTache = (id) => {
    setTaches(taches.filter(tache => tache.id !== id));
  };

  // Filtrer les tâches pour la date sélectionnée
  const tachesFiltrees = taches.filter(tache => {
    const tacheDate = new Date(tache.date);
    const selectedDate = new Date(dateSelectionnee);
    
    return tacheDate.getDate() === selectedDate.getDate() &&
           tacheDate.getMonth() === selectedDate.getMonth() &&
           tacheDate.getFullYear() === selectedDate.getFullYear();
  });

  return (
    <div className="App">
      <div className="container">
        <Titre />
        <Calendrier 
          dateSelectionnee={dateSelectionnee}
          setDateSelectionnee={setDateSelectionnee}
        />
        <InsertionTache ajouterTache={ajouterTache} />
        <ListeTaches 
          taches={tachesFiltrees}
          basculerTache={basculerTache}
          supprimerTache={supprimerTache}
        />
      </div>
    </div>
  );
}

export default App;