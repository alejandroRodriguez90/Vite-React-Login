// src/components/Login/index.tsx

import { useState } from "react";
import styles from "./Login.module.css";

const Login = () => {
  // Estado para saber si el panel de registro está activo
  const [isSignUp, setIsSignUp] = useState(false);

  // Clases dinámicas para el contenedor principal
  const containerClasses = `${styles.loginContainer} ${
    isSignUp ? styles.rightPanelActive : ""
  }`;

  return (
    <div className={styles.loginPageContainer}>
      <div className={containerClasses}>
        {/* --- FORMULARIO DE REGISTRO --- */}
        <div className={`${styles.formContainer} ${styles.signUpContainer}`}>
          <form>
            <h1>Crear Cuenta</h1>
            <div className={styles.socialContainer}>
              <a href="#" className={styles.social}>
                <i className="fab fa-google-plus-g"></i>
              </a>
              <a href="#" className={styles.social}>
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className={styles.social}>
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
            <span>o usa tu email para registrarte</span>

            {/* === CORRECCIÓN APLICADA AQUÍ === */}
            <input
              type="text"
              placeholder="Nombre"
              required
              className={styles.inputField}
            />
            <input
              type="email"
              placeholder="Email"
              required
              className={styles.inputField}
            />
            <input
              type="password"
              placeholder="Contraseña"
              required
              className={styles.inputField}
            />

            <button type="submit">Registrarse</button>
          </form>
        </div>

        {/* --- FORMULARIO DE INICIO DE SESIÓN --- */}
        <div className={`${styles.formContainer} ${styles.signInContainer}`}>
          <form>
            <h1>Iniciar Sesión</h1>
            <div className={styles.socialContainer}>
              <a href="#" className={styles.social}>
                <i className="fab fa-google-plus-g"></i>
              </a>
              <a href="#" className={styles.social}>
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className={styles.social}>
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
            <span>o usa tu cuenta</span>

            {/* === CORRECCIÓN APLICADA AQUÍ === */}
            <input
              type="email"
              placeholder="Email"
              required
              className={styles.inputField}
            />
            <input
              type="password"
              placeholder="Contraseña"
              required
              className={styles.inputField}
            />

            <a href="#">¿Olvidaste tu contraseña?</a>
            <button type="submit">Ingresar</button>
          </form>
        </div>

        {/* --- PANELES SUPERPUESTOS (OVERLAY) --- */}
        <div className={styles.overlayContainer}>
          <div className={styles.overlay}>
            <div className={`${styles.overlayPanel} ${styles.overlayLeft}`}>
              <h1>¡Bienvenido de vuelta!</h1>
              <p>
                Para mantenerte conectado, por favor inicia sesión con tu
                información personal.
              </p>
              <button
                className={styles.ghost}
                onClick={() => setIsSignUp(false)}
              >
                Iniciar Sesión
              </button>
            </div>
            <div className={`${styles.overlayPanel} ${styles.overlayRight}`}>
              <h1>¡Hola! Únete a nosotros.</h1>
              <p>Introduce tus datos y empieza tu viaje con nosotros.</p>
              <button
                className={styles.ghost}
                onClick={() => setIsSignUp(true)}
              >
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
