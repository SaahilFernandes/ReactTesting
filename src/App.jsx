import Counter from './components/Counter';
import LoginForm from './components/LoginForm';
import TodoApp from './components/TodoApp';
import './App.css';

function App() {
  return (
    <div className="App">
      <section>
        <Counter />
      </section>
      <hr />
      <section>
        <LoginForm />
      </section>
      <hr />
      <section>
        <TodoApp />
      </section>
    </div>
  );
}

export default App;