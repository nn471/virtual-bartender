import "../assets/main.css";

function addBlock() {
  const newElement = document.createElement("div");
  newElement.innerText = "jjs";
  newElement.className = "element";
  document
    .getElementsByClassName("cocktail-diagram")[0]
    .appendChild(newElement);
  console.log("done");
  adjustElementHeight();
}

function adjustElementHeight() {
  const Elements = document.getElementsByClassName("element");
  const Height = 100 / Elements.length;
  for (let i = 0; i < Elements.length; i++) {
    Elements[i].style.height = `${Height}%`;
  }
}

function CocktailMaker() {
  return (
    <>
      <div className="cocktail-container">
        <button onClick={addBlock}>ADD</button>
        <div className="cocktail-diagram"></div>
      </div>
    </>
  );
}
export default CocktailMaker;
