import './App.css';
import Logo from './components/logo';

const textOptions = ["CATEGORIAS", "MINHA ESTANTE", "FAVORITOS"];

function App() {
  return (
    <div className='App'>
      <header className='App-header'>
        <Logo />
        <ul className='opcoes'>
          {textOptions.map((option) => (
            <li className='opcao'><p>{option}</p></li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
