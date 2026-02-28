import { useForm } from 'react-hook-form'
import styles from './styles.module.css'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'

const userSchema = z.object({
  email: z.string().nonempty('O email não pode ser vazio').email(),
  senha: z.string().nonempty('Senha não pode ser vazia').min(6, "Senha deve ter no mínimo 6 caracteres")
})

type User = z.infer<typeof userSchema>

export default function Login() {

  const navigate = useNavigate()

  const { register, handleSubmit, reset, formState: {errors} } = useForm<User>({
    resolver: zodResolver(userSchema)
  })

  function createUser(data: User) {
    console.log(data)
    reset()
    navigate('/catalogo')
  }

  return (
    <div className={styles.bigContainer}>
      <div className={styles.div1}>
        <img className={styles.imgCapa} src="src/assets/inicial.jpg" alt="Capa" />
      </div>

      <div className={styles.div2}>
        <img className={styles.logo} src="src/assets/Logo (Stroke).png" alt="Logo" />
        
        <form onSubmit={handleSubmit(createUser)} className={styles.loginForm}>
          <div className={styles.headerText}>
            <p>Bem vindo(a)!</p>
            <h2>Entre na sua conta</h2>
          </div>

          <div className={styles.formGroup}>
            <label>E-mail</label>
            <input type="email" placeholder="Digite aqui seu email" {...register('email')}/>
            {errors.email && <span className={styles.span}>{errors.email.message}</span>}
            
            <label>Senha</label>
            <input type="password" placeholder="Digite aqui sua senha" {...register('senha')}/>
            {errors.senha && <span className={styles.span}>{errors.senha.message}</span>}
          </div>

          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.btnPrimary}>Entrar</button>
            <button type="button" className={styles.btnSecondary}>Cadastre-se</button>
          </div>
        </form>
      </div>
    </div>
  )
}