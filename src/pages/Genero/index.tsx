
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./index.module.css"
import Header from "../../componentes/Header";

export default function Genero() {
    const { genero } = useParams(); 
    const [livros, setLivros] = useState<Livro[]>([]);
    const [busca, setBusca] = useState("")

    interface Livro {
    id: number,
    titulo: string,
    autor: string,
    genero: string,
    preco: number,
    capa: string
} 

    console.log(genero)

    useEffect(() => {

    const config = {
        params: {
            genero: genero,
            titulo_like: busca
        }
    };

    axios.get('http://localhost:3000/livros', config)
        .then(response => {
            setLivros(response.data);
        })
        .catch(error => {
            console.error(`Algo deu errado: ${error}`);
        });
}, [genero, busca]); // permite a mudança de genero

    return (

        <div>
            <Header/>
            <div className={styles.barra}>
                <input className={styles.pesquisa} type="text" name="" placeholder="Pesquisar por título" value={busca} onChange={(e) => setBusca(e.target.value)} />
            </div>
            <Link to="/" className={styles.link}>&lt; {genero} </Link>
            <div className={styles.bigContainer}>
                {livros.map(livro => (
                    <Link className={styles.linkAll} to={`/individual/${livro.id}`}>
                        <div className={styles.cardGrip}>
                            <div className={styles.containerImg}>
                                <img className={styles.img1} src={livro.capa} alt="" />
                            </div>
                            <div className={styles.info}>
                                <div>
                                    <p className={styles.titulo}>{livro.titulo}</p>
                                    <p className={styles.autor}>{livro.autor}</p>
                                </div>
                                <div>
                                    <p className={styles.preco}>R${livro.preco}</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                        
                ))}
            </div>
        </div>
    );
}