import React from 'react';
import './Calendrier.css';

function Calendrier({ dateSelectionnee, setDateSelectionnee }) {
  const aujourdhui = new Date();
  
  const formaterDate = (date) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('fr-FR', options);
  };

  const allerADatePrecedente = () => {
    const nouvelleDate = new Date(dateSelectionnee);
    nouvelleDate.setDate(nouvelleDate.getDate() - 1);
    setDateSelectionnee(nouvelleDate);
  };

  const allerADateSuivante = () => {
    const nouvelleDate = new Date(dateSelectionnee);
    nouvelleDate.setDate(nouvelleDate.getDate() + 1);
    setDateSelectionnee(nouvelleDate);
  };

  const revenirAAujourdhui = () => {
    setDateSelectionnee(new Date());
  };

  const estAujourdhui = dateSelectionnee.toDateString() === aujourdhui.toDateString();

  return (
    <div className="calendrier-container">
      <div className="calendrier-header">
        <h2>📅 Calendrier</h2>
      </div>
      
      <div className="calendrier-date">
        <div className="date-display">
          <button 
            className="btn-date-nav" 
            onClick={allerADatePrecedente}
            title="Jour précédent"
          >
            ◀
          </button>
          
          <div className="date-info">
            <div className="date-text">{formaterDate(dateSelectionnee)}</div>
            {estAujourdhui && <span className="badge-aujourdhui">Aujourd'hui</span>}
          </div>
          
          <button 
            className="btn-date-nav" 
            onClick={allerADateSuivante}
            title="Jour suivant"
          >
            ▶
          </button>
        </div>
        
        <button 
          className="btn-aujourdhui"
          onClick={revenirAAujourdhui}
        >
          Revenir à aujourd'hui
        </button>
      </div>
    </div>
  );
}

export default Calendrier;