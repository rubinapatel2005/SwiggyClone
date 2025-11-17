
export default function Footer(){

    return (
        <div className="w-full mb-10">
          <div>
            <div>
                <img className="mb-20" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png"></img>
            </div>

            <div className="relative w-[80%] container mx-auto my-8">
                <p className="text-2xl font-bold mb-4">Cities with food delivery</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    {["Bangalore","Gurgaon","Hyderabad","Delhi",
                    "Mumbai","Pune","Kolkata","Chennai",
                    "Ahmedabad","Chandigarh","Jaipur"
                    ].map((city) => (
                    <a key={city} href="#" className="border border-gray-300 px-4 py-2 rounded-xl hover:bg-gray-200 transition">
                    Order food online in {city}</a>
                    ))}
                </div>
            </div>

            <div className="relative w-[80%] container mx-auto my-8">
                <p className="text-2xl font-bold mb-4">Cities with grocery delivery</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    {["Bangalore","Gurgaon","Hyderabad","Delhi",
                    "Mumbai","Pune","Kolkata","Chennai",
                    "Ahmedabad","Chandigarh","Jaipur"
                    ].map((city) => (
                    <a key={city} href="#" className="border border-gray-300 px-4 py-2 rounded-xl hover:bg-gray-200 transition">
                    Order grocery delivery in {city}</a>
                    ))}
                </div>
            </div>

            <div className="relative w-[80%] container mx-auto my-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {/* Logo & copyright */}
            <div className="flex flex-col items-start space-y-2">
              <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg" alt="Swiggy Logo" className="w-24 h-auto" />
              <div className="text-sm text-gray-600">© 2025 Swiggy Limited</div>
            </div>

            {/* Company */}
            <div>
              <p className="font-bold mb-2">Company</p>
              <ul className="space-y-1">
                {["About Us", "Swiggy Corporate", "Careers", "Teams", "Swiggy One", "Swiggy Instamart", "Swiggy Dineout", "Minis", "Pyng"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-700">{item}</a>
                </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <p className="font-bold mb-2">Contact Us</p>
              <ul className="space-y-1">
                {["Help & Support", "Partner With Us", "Ride With Us"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-700">{item}</a>
                </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="font-bold mb-2">Legal</p>
              <ul className="space-y-1">
                {["Terms & Conditions", "Cookie & Policy", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-700">{item}</a>
                </li>
                ))}
              </ul>
            </div>

            {/* Available in */}
            <div>
              <p className="font-bold mb-2">Available in:</p>
              <ul className="space-y-1">
                {["Bangalore", "Gurgaon", "Hyderabad", "Delhi", "Mumbai", "Pune", "Swiggy Instamart"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-700">{item}</a>
                </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div className="flex flex-col">
              <p className="font-bold mb-2">Social Links</p>
              <div className="flex space-x-3">
                {[
                { href: "https://www.linkedin.com/company/swiggy-in/", src: "https://media-assets.swiggy.com/portal/testing/seo-home/Linkedin.svg", alt: "LinkedIn" },
                { href: "https://www.instagram.com/swiggyindia/?hl=en", src: "https://media-assets.swiggy.com/portal/testing/seo-home/icon-instagram.svg", alt: "Instagram" },
                { href: "https://www.facebook.com/swiggy.in/", src: "https://media-assets.swiggy.com/portal/testing/seo-home/icon-facebook.svg", alt: "Facebook" },
                { href: "https://in.pinterest.com/swiggyindia/", src: "https://media-assets.swiggy.com/portal/testing/seo-home/icon-pinterest.svg", alt: "Pinterest" },
                { href: "https://x.com/Swiggy?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor", src: "https://media-assets.swiggy.com/portal/testing/seo-home/Twitter.svg", alt: "Twitter" }
                ].map(({ href, src, alt }) => (
                <a key={alt} href={href} target="_blank" rel="noopener noreferrer">
                  <img src={src} alt={alt} className="w-6 h-6 hover:opacity-80 transition" />
                </a>
                ))}
            </div>
          </div>
        </div>
        </div>


        <hr className="w-[80%] container mx-auto border-t border-gray-500" />


        <div className="flex justify-between w-[80%] container mx-auto pl-30 pr-30 mt-10">
          <div>For better experience, download the Swiggy app now</div>
          <div className="flex">
            <a href="https://apps.apple.com/in/app/swiggy-food-instamart-dineout/id989540920">
              <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"></img>
            </a>
            <a href="https://play.google.com/store/apps/details?id=in.swiggy.android&referrer=utm_source%3Dswiggy%26utm_medium%3Dheader">
              <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"></img>
            </a>
          </div>
        </div>

      </div>        
    )

}