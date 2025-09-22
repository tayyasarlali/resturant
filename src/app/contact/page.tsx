export default function Page() {
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-4 text-3xl font-bold text-center">Contact Us</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Name" className="p-2 w-full border rounded" />
        <input type="email" placeholder="Email" className="p-2 w-full border rounded" />
        <textarea placeholder="Message" className="p-2 w-full border rounded" rows={4}></textarea>
        <button className="p-2 w-full text-white bg-red-600 rounded">Send</button>
      </form>
    </div>
  );
}
