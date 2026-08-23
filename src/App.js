import './App.css';
import Logo from './components/logo';
import perfil from "./images/perfil.svg"
import sacola from "./images/sacola.svg"


const textOptions = ["CATEGORIAS", "MINHA ESTANTE", "FAVORITOS"];
const icones = [perfil, sacola];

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
        <ul className='icones'>
          {icones.map((icone) => (
            <li className='icone'><img src={icone} alt='icon' /></li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
