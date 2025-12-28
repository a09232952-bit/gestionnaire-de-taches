import React from 'react';
import './ListeTaches.css';

function ListeTaches({ taches, basculerTache, supprimerTache }) {
  const tachesTerminees = taches.filter(tache => tache.terminee);
  const tachesEnCours = taches.filter(tache => !tache.terminee);

  return (
    <div className="liste-container">
      <h2>📋 Liste des tâches</h2>
      
      {taches.length === 0 ? (
        <div className="aucune-tache">
          <p>Aucune tâche pour cette date. Ajoutez-en une !</p>
        </div>
      ) : (
        <>
          {/* Tâches en cours */}
          {tachesEnCours.length > 0 && (
            <div className="section-taches">
              <h3 className="section-titre">En cours ({tachesEnCours.length})</h3>
              <div className="taches-list">
                {tachesEnCours.map(tache => (
                  <div key={tache.id} className="tache-item">
                    <div className="tache-content">
                      <input
                        type="checkbox"
                        checked={tache.terminee}
                        onChange={() => basculerTache(tache.id)}
                        className="checkbox-tache"
                      />
                      <span className="texte-tache">{tache.texte}</span>
                    </div>
                    <button 
                      onClick={() => supprimerTache(tache.id)}
                      className="btn-supprimer"
                      title="Supprimer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Tâches terminées */}
          {tachesTerminees.length > 0 && (
            <div className="section-taches">
              <h3 className="section-titre termine">Terminées ({tachesTerminees.length})</h3>
              <div className="taches-list termine">
                {tachesTerminees.map(tache => (
                  <div key={tache.id} className="tache-item termine">
                    <div className="tache-content">
                      <input
                        type="checkbox"
                        checked={tache.terminee}
                        onChange={() => basculerTache(tache.id)}
                        className="checkbox-tache"
                      />
                      <span className="texte-tache">{tache.texte}</span>
                    </div>
                    <button 
                      onClick={() => supprimerTache(tache.id)}
                      className="btn-supprimer"
                      title="Supprimer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      
      <div className="stats-taches">
        <div className="stat">
          <span className="stat-label">Total:</span>
          <span className="stat-valeur">{taches.length}</span>
        </div>
        <div className="stat">
          <span className="stat-label">En cours:</span>
          <span className="stat-valeur">{tachesEnCours.length}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Terminées:</span>
          <span className="stat-valeur">{tachesTerminees.length}</span>
        </div>
      </div>
    </div>
  );
}

export default ListeTaches;