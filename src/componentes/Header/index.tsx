import img from "../../assets/Shop.png"
import img1 from "../../assets/Profile.png"
import img2 from "../../assets/Logo (Stroke).png"
import styles from "./style.module.css"

export default function Header (){
    return(
        <header>
            <div className={styles.bigContainer}>
                <div className={styles.div1}>
                    <img className={styles.img} src={img2} alt="a" />
                </div>
                <div className={styles.div2}>
                    <img className={styles.img1} src={img1} alt="" />
                    <img className={styles.img2} src={img} alt="" />
                </div>
            </div>
        </header>
    )
}