import { useEffect, useState } from "react";
import styles from "./index.module.css" 
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import Header from "../../componentes/Header";

export default function Individual(){
    const {livrosId} = useParams()
    const [livro, setLivro] = useState<Livro | null>(null);

    interface Livro {
    id: number,
    titulo: string,
    autor: string,
    genero: string,
    preco: number,
    capa: string,
    sinopse: string
} 

    useEffect(() => {



    axios.get(`http://localhost:3000/livros/${livrosId}`)
        .then(response => {
            setLivro(response.data);
        })
        .catch(error => {
            console.error(`Algo deu errado: ${error}`);
        });
}, [livrosId]);

    return(
        <div>
            <Header></Header>
            <div className={styles.divLink}>
                <Link to="/" className={styles.link}>&lt; Detalhes do livro</Link>
            </div>
        <div className={styles.bigContainer}>
            <div className={styles.containerImg}>
                <img className={styles.img} src={livro?.capa} alt="" />
            </div>
            <div className={styles.info}>
                <div className={styles.divTitulo}>
                    <p className={styles.titulo}>{livro?.titulo}</p>
                    <p className={styles.autor}>{livro?.autor}</p>
                </div>
                <div className={styles.divSinopse}>
                    <p className={styles.p}>Sinopse</p>
                    <p className={styles.sinopse}>{livro?.sinopse}</p>
                </div>
            </div>
        </div>
        </div>
    )
}