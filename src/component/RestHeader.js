import { useSelector } from "react-redux"
import { Link } from "react-router"

export default function RestHeader() {
  const counter = useSelector(state => state.cartslice.count);

  return (
    <div className="w-full container mx-auto py-5 px-40 bg-amber-50 text-4xl flex justify-between items-center
                    sticky top-0 z-50">
      <div className="flex">
        <p className="text-orange-600 font-bold">Swiggy</p>
        <div className="text-xl pt-3 pl-5 flex">
          <a className=" hover:text-orange-600 pr-2 underline" href="">Other</a>
          <div className="flex">
            <input placeholder="Dwarka, Delhi, India" />
          </div>
        </div>
      </div>

      <div className="flex">
        <ul className="flex text-lg gap-5">
            <li>
  <a className="hover:text-orange-600 flex items-center gap-2" href="">
    <svg width="20" height="15" viewBox="0 0 30 25" xmlns="http://www.w3.org/2000/svg">
      <rect 
        x="5" 
        y="0" 
        width="20" 
        height="5" 
        fill="none" 
        stroke="black" 
        strokeWidth="1" 
        strokeDasharray="4 2"
        rx="1"
      />
      <rect 
        x="0" 
        y="7" 
        width="30" 
        height="15" 
        fill="none" 
        stroke="black" 
        strokeWidth="2" 
        rx="2" 
      />
    </svg>
    Swiggy Corporate
  </a>
</li>

            <li>
                <a className="hover:text-orange-600 flex items-center gap-1" href="">
                <i className="fa-solid fa-magnifying-glass text-sm"></i>Search</a>
            </li>
            <li>
                <a className="hover:text-orange-600 flex items-center gap-1" href="">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">   
                    <path d="M3 7v10a2 2 0 0 0 2 2h10l6-6V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
                    <circle cx="8.5" cy="10.5" r="1.5" />
                    <circle cx="15.5" cy="15.5" r="1.5" />
                    <line x1="9" y1="15" x2="15" y2="9" />
                </svg>Offers</a>
            </li>
            <li>
                <a className="hover:text-orange-600 flex items-center gap-1" href="">
                <span className="relative w-5 h-5 inline-block border-2 border-current rounded-full">
                    <span className="absolute top-1/2 left-1/2 w-3 h-3 border-2 border-current rounded-full -translate-x-1/2 -translate-y-1/2"></span>
                        <span className="absolute top-1/2 left-1/2 w-3 border-t-2 border-current -translate-x-1/2 -translate-y-1/2"></span>
                    </span>Help</a>
            </li>
            <li>
                <a className="hover:text-orange-600 flex items-center gap-1" href="">
                <i className="fa-solid fa-user text-sm"></i>Sign in</a>
            </li>
        </ul>
      </div>

      <div>
        <Link to="/Checkout">
            <div className="flex">
                <div className="text-2xl font-bold">Cart</div>
                <div className="text-xl">{`(${counter})`}</div>
            </div>
        </Link>
      </div>
    </div>
  );
}
