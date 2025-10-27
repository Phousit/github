import Image from "next/image";

export default function Home() {
  return (
    <nav className="flex justify-between p-4 bg-gray-200">
      <div>
        <Image src="" alt="" />
        
        <h3>LOGO</h3>
      </div>
      <div >
        <ul>
          <li>
            <a href="/home">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
          <li>
            <a href="/setting">Setting</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
