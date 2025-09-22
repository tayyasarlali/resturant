export default function Page() {
  return (
    <div className="text-center">
      <h1 className="mb-4 text-4xl font-bold">Welcome to Foodie's Hub</h1>
      <p className="mb-6 text-lg">
        Taste the best dishes in town made with love and fresh ingredients.
      </p>
      <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-3">
        <div className="p-4 bg-white shadow rounded">🍕 Pizza</div>
        <div className="p-4 bg-white shadow rounded">🍔 Burgers</div>
        <div className="p-4 bg-white shadow rounded">🥗 Salads</div>
      </div>
    </div>
  );
}
