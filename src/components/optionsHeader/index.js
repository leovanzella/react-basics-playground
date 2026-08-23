import './style.css'
const textOptions = ["CATEGORIAS", "MINHA ESTANTE", "FAVORITOS"];

function OptionsHeader() {
  return (
    <ul className='opcoes'>
      {textOptions.map((option) => (
        <li className='opcao'><p>{option}</p></li>
      ))}
    </ul>
  );
}

export default OptionsHeader;
