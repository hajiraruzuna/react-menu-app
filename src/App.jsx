import MenuItem from "./components/MenuItem";
import "./App.css";

function App() {
  const mainCourses = [
    { id: 1, name: "Paneer Butter Masala", category: "Main Course", price: "₹180", description: "Rich and creamy paneer curry.", isVegetarian: true },
    { id: 2, name: "Grilled Chicken", category: "Main Course", price: "₹250", description: "Juicy grilled chicken with spices.", isVegetarian: false },
    { id: 3, name: "Veg Biryani", category: "Main Course", price: "₹160", description: "Aromatic rice cooked with vegetables.", isVegetarian: true },
    { id: 4, name: "Chicken Tikka", category: "Main Course", price: "₹210", description: "Smoky, flavorful chicken tikka.", isVegetarian: false }
  ];

  const desserts = [
    { id: 5, name: "Chocolate Lava Cake", category: "Dessert", price: "₹150", description: "Warm chocolate cake with molten center.", isVegetarian: true },
    { id: 6, name: "Gulab Jamun", category: "Dessert", price: "₹120", description: "Soft milk dumplings soaked in sugar syrup.", isVegetarian: true },
    { id: 7, name: "Ice Cream Sundae", category: "Dessert", price: "₹130", description: "Creamy vanilla ice cream topped with nuts.", isVegetarian: true }
  ];

  const drinks = [
    { id: 8, name: "Cold Coffee", category: "Drink", price: "₹110", description: "Refreshing iced coffee with cream.", isVegetarian: true },
    { id: 9, name: "Mango Lassi", category: "Drink", price: "₹90", description: "Sweet mango yogurt drink.", isVegetarian: true }
  ];

  const totalItems = mainCourses.length + desserts.length + drinks.length;
  const currentYear = new Date().getFullYear();

  return (
    <div className="container">
      <h1 className="title">Royal Spice</h1>
      <p className="tagline">Delicious Food, Made Fresh Daily</p>

      <h2>🍽 Main Courses</h2>
      <div className="menu-grid">
        {mainCourses.map(item => (
          <MenuItem key={item.id} {...item} />
        ))}
      </div>

      <h2>🍰 Desserts</h2>
      <div className="menu-grid">
        {desserts.map(item => (
          <MenuItem key={item.id} {...item} />
        ))}
      </div>

      <h2>🥤 Drinks</h2>
      <div className="menu-grid">
        {drinks.map(item => (
          <MenuItem key={item.id} {...item} />
        ))}
      </div>

      <div className="info-box">
        <p>Total Menu Items: <strong>{totalItems}</strong></p>
        <p>Open Daily: <strong>11 AM – 10 PM</strong></p>
        <p>Contact: <strong>+91 98765 43210</strong></p>
      </div>

      <footer>© {currentYear} Royal Spice • Contact: info@royalspice.com</footer>
    </div>
  );
}

export default App;
