import { useState } from 'react';
import styles from './LoginForm.module.scss';

export const LoginForm = ({onSwitchToRegister, onClose}) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [mode, setMode] = useState('login');
    const isLogin = mode =='login';

    const handleSubmit = (e) =>{
       e.preventDefault(); 
    }


    return (
        <>
            <div className={styles.loginFormContainer}>
                <button
                    type="button"
                    className={styles.closeBtn}
                    onClick={onClose}
                    aria-label='Cerrar'
                >
                    <i className="bi bi-x-lg"/>
                </button>

                <span className={styles.spantitle}>
                    <button type ='button' className={styles.logintitle}> Crear cuenta </button>
                    <button type ='button'  className={styles.logintitle}> Inicia Sesión </button>
                </span>

                <form className={styles.loginForm} onSubmit={handleSubmit}>

                    <label className={styles.label} htmlFor='email'>Correo electrónico</label>

                    <input className={styles.input}
                        id='email'
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} />



                    <label className={styles.label} htmlFor='password'>Contraseña</label>
                    <div className={styles.passwordWrapper}>
                        <input className={styles.input}
                            id='password'
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} />

                        <button
                            type="button"
                            className={styles.toggleBtn}
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        >
                            <i className={showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'} />
                        </button>

                    </div>

                    <div className={styles.recoverPassword}>¿Olvidaste tu contraseña?</div>

                    <button
                    type='submit'
                     className={styles.sendBtn}>Ingresar</button>
                </form>


            </div>
        </>
    )
}