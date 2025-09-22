import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-4 text-white bg-red-600">
      <div className="container flex justify-between mx-auto">
        <h1 className="font-bold">Foodie's Hub</h1>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/menu">Menu</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
