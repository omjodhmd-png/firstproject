import React from "react";
import ReactDom from "react-dom/client";
import "./index.css"

function Eghousni() {
    return(
        <section className="contenir" >
           <Product1/>
          
        </section>
    )
};
function Product1(){
    return(
      <article className="articl" >
        <img src="Argan-min.jpg" />
         <p>زيت اركان  </p>
         <p>100dh</p>
      </article>)
}


const root=ReactDom.createRoot(document.getElementById("root"));
root.render(<Eghousni/>);