import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from './App';
import './index.css'
// import StarRating from "./StarRating";

// function Test() {
//   const [movieRating, setMovieRating] = useState(0);
//   return (
//     <div>
//       <StarRating color="green" maxRating={8} onSetRating={setMovieRating} />
//       <p>You have {movieRating} ratings</p>
//     </div>
//   );
// }

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating
      maxRating={5}
      messages={["Terible", "Bad", "Ok", "Good", "Amazing"]}
    />
    <StarRating maxRating={5} color="red" />
    <StarRating maxRating={5} color="blue" size={12} />
    <Test /> */}
  </React.StrictMode>,
);
