import './style.css'
import perfil from "../../images/perfil.svg"
import sacola from "../../images/sacola.svg"

const icones = [perfil, sacola];

function IconsHeader() {
  return (
    <div>
      <ul className='icones'>
        {icones.map((icone) => (
          <li className='icone'><img src={icone} alt='icon' /></li>
        ))}
      </ul>
    </div>
  );
}

export default IconsHeader;
