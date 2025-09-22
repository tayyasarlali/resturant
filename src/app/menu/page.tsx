export default function Page() {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold text-center">Our Menu</h1>
      <ul className="mx-auto max-w-md space-y-4">
        <li className="p-4 bg-white shadow rounded">🍕 Margherita Pizza - $8</li>
        <li className="p-4 bg-white shadow rounded">🍔 Classic Beef Burger - $10</li>
        <li className="p-4 bg-white shadow rounded">🥗 Caesar Salad - $7</li>
      </ul>
    </div>
  );
}
