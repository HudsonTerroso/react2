import styles from './styles.module.css'
import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom'

interface Livro {
    id: number,
    titulo: string,
    autor: string,
    genero: string,
    preco: number,
    capa: string
}    

export default function BestSeller(){

    const navigate = useNavigate();
    const [livros, setLivros] = useState<Livro[]>([])
    const config = {
        params: {
            _limit: 4,
            genero: "Best-sellers"
        }
    }

    useEffect(() =>{
        axios.get('http://localhost:3000/livros', config)
        .then(response => setLivros(response.data))
        .catch(error => console.error(`algo deu errado: ${error}`))
    }, [])

    const verMais = () => {
        navigate(`/genero/Best-sellers`)
    }

    return(
        <>
            <div className={styles.divTitulo}>
                <h1>Best Sellers</h1>
                <button className={styles.botao} onClick={verMais}>Ver mais</button>
            </div>
            <div className={styles.cardGrip}>
                {livros.map(livro => (
                    <div className={styles.bigContainer} key={livro.id}>
                        <div className={styles.container}>
                            <div>
                                <img className={styles.img} src={livro.capa} alt="" />
                            </div>
                            <div className={styles.divInfo}>
                                <p className={styles.titulo}>{livro.titulo}</p>
                                <p className={styles.autor}>{livro.autor}</p>
                                <p className={styles.preco}>R$ {livro.preco}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
        
    )
}