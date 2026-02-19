import ShoppingItem from "./ShoppingItem";


function ShoppingList({ items }) {
  return (
    <section>
      <h2>Handleliste</h2>
      <ul>
        {items.map((item) => (
          <ShoppingItem key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}

export default ShoppingList;
