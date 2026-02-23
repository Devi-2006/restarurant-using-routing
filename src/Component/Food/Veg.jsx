import React from "react";
import vegs from "./vegs";

function Veg() {
  return (
    <div>
      <h2 className="title">Veg Items</h2>
      <div className="card-container">
        {vegs.map((item, index) => (
          <div key={index} className="card">
            <img src={item.url} alt={item.name} />
            <p>{item.name}</p>
            <p>{item.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Veg;
