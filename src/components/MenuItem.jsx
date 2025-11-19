import "../App.css";

function MenuItem({ name, price, description, category, isVegetarian }) {
  return (
    <div className="card">
      <h3>{name}</h3>

      <p className="price">{price}</p>

      <p className="desc">{description}</p>

      <p className="category">
        Category: <strong>{category}</strong>
      </p>

      {isVegetarian ? (
        <p className="veg-badge">🌿 Vegetarian</p>
      ) : (
        <p className="nonveg-badge">🍗 Non-Vegetarian</p>
      )}
    </div>
  );
}

export default MenuItem;
