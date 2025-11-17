
import Header from "./Header"
import FoodOption from "./FoodOption"
import GroceryOption from "./GroceryOption"
import DineOption from "./DineOption"
import Footer from "./Footer"




export default function Home(){
    console.log("Home Componn");

    return(  
        <>
            <Header></Header>
            <FoodOption></FoodOption>
            <GroceryOption></GroceryOption>
            <DineOption></DineOption>
            <Footer></Footer>
        </>
    )

}