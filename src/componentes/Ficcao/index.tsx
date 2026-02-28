import styles from './styles.module.css'
import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate } from 'react-router-dom'

interface Livro {
    id: number,
    titulo: string,
    autor: string,
    genero: string,
    preco: number,
    capa: string
}    

export default function Ficcao(){

    const navigate = useNavigate();
    const [livros, setLivros] = useState<Livro[]>([])
    const config = {
        params: {
            _limit: 4,
            genero: "Ficção Científica"
        }
    }

    useEffect(() =>{
        axios.get('http://localhost:3000/livros', config)
        .then(response => setLivros(response.data))
        .catch(error => console.error(`algo deu errado: ${error}`))
    }, [])

    const verMais = () => {
        navigate(`/genero/Ficção Científica`)
    }

    return(
        <>
            <div className={styles.divTitulo}>
                <h1>Ficção Científica</h1>
                <button className={styles.botao} onClick={verMais}>Ver mais</button>
            </div>
            <div className={styles.cardGrip}>
                {livros.map(livro => (
                    <Link className={styles.linkAll} to={`/individual/${livro.id}`} key={livro.id}>
                        <div className={styles.bigContainer}>
                            <div className={styles.container}>
                                <div>
                                    <img className={styles.img} src={livro.capa} alt="" />
                                </div>
                                <div className={styles.divInfo}>
                                    <p className={styles.titulo}>{livro.titulo}</p>
                                    <p className={styles.autor}>{livro.autor}</p>
                                </div>
                                    <p className={styles.preco}>R$ {livro.preco}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </>
        
    )
}