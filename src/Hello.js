import { useState, useEffect } from "react";

function Hello() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    console.log("start page");
  }, [items]);

  const newItem = () => {
    setItems([1, 3, 5, 7, 9]);
  };

  return (
    <>
      <div>useEffect example</div>
      <button onClick={newItem}>Add</button>
    </>
  );
}

export default Hello;
