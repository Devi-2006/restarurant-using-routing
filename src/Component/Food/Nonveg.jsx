import React from "react";
import nonvegs from "./nonvegs";

function Nonveg() {
  return (
    <div>
      <h2 className="title">Non-Veg Items</h2>
      <div className="card-container">
        {nonvegs.map((item, index) => (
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

export default Nonveg;
