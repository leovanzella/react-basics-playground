import logo from '../../images/logo.svg';
import './style.css';

function Logo() {
  return (
    <div className='logo'>
      <img src={logo} alt='logo' />
      <p> <strong>Alura</strong> books</p>
    </div>
  );
}

export default Logo;
