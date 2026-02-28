import BestSeller from "../../componentes/BestSeller";
import Classicos from "../../componentes/Classicos";
import Distopia from "../../componentes/Distopia";
import Fantasia from "../../componentes/Fantasia";
import Ficcao from "../../componentes/Ficcao";
import Header from "../../componentes/Header";
import Infantil from "../../componentes/Infantil";
import Suspense from "../../componentes/Suspense";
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
            <Infantil></Infantil>
            <Suspense></Suspense>
            <Distopia></Distopia>
            <Ficcao></Ficcao>
            <Fantasia></Fantasia>
        </>
    )
}