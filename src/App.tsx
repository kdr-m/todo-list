import logo from './assets/images/logo.svg'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <img className={styles.logo} src={logo} alt="Todo" />
      </header>

      <main className={styles.main}>
        <h1 className={styles.title}>Все задачи</h1>

        <p className={styles.subtitle}>Планируй свой день в своём ритме</p>
      </main>
    </div>
  )
}

export default App
