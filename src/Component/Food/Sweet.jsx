import React from "react";
import sweets from "./sweets";

function Sweet() {
  return (
    <div>
      <h2 className="title">Sweets</h2>
      <div className="card-container">
        {sweets.map((item, index) => (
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

export default Sweet;
