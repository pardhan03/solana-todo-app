// import './App.css'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import styles from '../styles/Home.module.css'

function App() {
  return (
    <div>
      <div className={styles.actionsContainer}>
        {false ? (
          <div className={styles.todoInput}>
            <div className={`${styles.todoCheckbox} ${styles.checked}`} />
            <div className={styles.inputContainer}>
              <form >
                <input id={styles.inputField} type="text" placeholder='Create a new todo...' />
              </form>
            </div>
            <div className={styles.iconContainer}>

            </div>
          </div>
        ) : (
          <button type="button" className={styles.button}>
            Initialize
          </button>
        )}
        <WalletMultiButton />
      </div>

      <div className={styles.mainContainer}>
        {/* <Loading loading={loading}>
          <TodoSection title="Tasks" todos={incompleteTodos} action={markTodo} />

          <TodoSection title="Completed" todos={completedTodos} action={removeTodo} />
        </Loading> */}
      </div>
    </div>
  )
}

export default App
