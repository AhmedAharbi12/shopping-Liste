import { useState } from "react";
import AddForm from "./components/AddForm.jsx";
import ShoppingList from "./components/ShoppingList.jsx";



function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Melk", quantity: 2, bought: false },
    { id: 2, name: "Brød", quantity: 1, bought: true }
  ]);

  const addItem = (name, quantity) => {
    const newItem = {
      id: Date.now(),
      name,
      quantity,
      bought: false
    };

    setItems([newItem, ...items]);
  };

  return (
    <main>
      <h1>Handleliste</h1>
      <AddForm onAddItem={addItem} />
      <ShoppingList items={items} />
    </main>
  );
}

export default App;

