
import { Link } from "react-router"


export default function Header(){

    return (

       <header className="bg-[#ff5200] font-serif">

            <div className="flex justify-between max-w-[80%] container mx-auto py-8">

                <img className="h-12 w-40" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>

                <div className="text-white text-base font-bold flex gap-10 items-center">
                    <a href="https://www.swiggy.com/corporate" target="blank">Swiggy Corporate</a>
                    <a href="https://partner.swiggy.com/login#/swiggy" target="blank">Partner with us</a>
                    <a className="border rounded-xl px-7 py-4" href="" target="blank">Get the App</a>
                    <a className="border-black rounded-xl bg-black px-10 py-4" href="" target="blank">Sign in</a>
                </div>
                
            </div>

            <div className="pt-16 pb-8 relative">
                <img className="h-110 w-60 object-cover absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
                <img className="h-110 w-60 object-cover absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>

                <div className="max-w-[60%] text-5xl text-white font-bold flex text-center container mx-auto">Order food & groceries. Discover best restaurants. Swiggy it!</div>

                <div className="max-w-[70%] container mx-auto flex gap-5 mt-5 justify-center pt-4">
                    <div className="bg-white w-[30%] text-xl rounded-2xl">
                        <i className="fa-solid fa-location-dot text-orange-500 text-2xl pl-4"></i>
                        <input className="bg-white w-[70%] text-xl px-6 py-4 rounded-2xl" placeholder="Dwarka, Delhi, India"></input>
                        <i className="fa-solid fa-chevron-down text-black-100 text-lg ml-2"></i>
                    </div>

                    <div className="relative w-[45%]">
                        <input className="bg-white w-full  text-xl px-6 py-4 rounded-2xl" placeholder="Search for restaurant and items for more"></input>
                        <i className="fa fa-search absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl"></i>
                    </div>
                </div>

                
            </div>

            <div className="max-w-[80%] container mx-auto flex">
                <Link to="/restaurant">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
                </Link>
                <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
                </a>
                <a href="https://www.swiggy.com/dineout">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img>
                </a>
            </div>
       </header>
    )

}