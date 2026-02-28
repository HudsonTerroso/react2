import BestSeller from "../../componentes/BestSeller";
import Classicos from "../../componentes/Classicos";
import Header from "../../componentes/Header";
import styles from "./index.module.css"

export default function Catalogo(){
    return(
        <>  
            <Header></Header>
            <div>
                <img className={styles.img} src="src\assets\Banner Area.png" alt="" />
            </div>
            <BestSeller></BestSeller>
            <Classicos></Classicos>
        </>
    )
}