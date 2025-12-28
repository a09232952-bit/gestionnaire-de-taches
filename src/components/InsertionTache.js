import React, { useState } from 'react';
import './InsertionTache.css';

function InsertionTache({ ajouterTache }) {
  const [texteTache, setTexteTache] = useState('');

  const gererSoumission = (e) => {
    e.preventDefault();
    if (texteTache.trim() !== '') {
      ajouterTache(texteTache);
      setTexteTache('');
    }
  };

  return (
    <div className="insertion-container">
      <h2>➕ Ajouter une nouvelle tâche</h2>
      <form onSubmit={gererSoumission} className="form-insertion">
        <div className="input-group">
          <input
            type="text"
            value={texteTache}
            onChange={(e) => setTexteTache(e.target.value)}
            placeholder="Entrez votre tâche ici..."
            className="input-tache"
            maxLength="100"
          />
          <button type="submit" className="btn-ajouter">
            Ajouter
          </button>
        </div>
        <div className="caracteres-restants">
          {texteTache.length}/100 caractères
        </div>
      </form>
    </div>
  );
}

export default InsertionTache;