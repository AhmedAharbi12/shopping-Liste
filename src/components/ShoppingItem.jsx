function ShoppingItem({ item }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={item.bought} readOnly />
        {item.name}
      </label>

      <input
        type="number"
        value={item.quantity}
        min="1"
        readOnly
      />
    </li>
  );
}

export default ShoppingItem;
