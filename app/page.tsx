

export default function Home() {
  return (
    <nav className="flex justify-between p-4 bg-blue-300 items-center shadow-md ">
      <div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCcjFgjxYvaJvZFXM_vpG9lepQglP7RcgRjQ&s" alt="logo" className=" w-20 h-20 rounded-3xl"/>
      </div>
      <div >
        <ul className="flex space-x-8 p-5  font-semibold ">
          <li>
            <a href="/home" className="">Home</a>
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
