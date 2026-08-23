import './style.css';

import Logo from '../logo';
import OptionsHeader from '../optionsHeader';
import IconsHeader from '../iconsHeader';

function Header() {
  return (
    <header className='App-header'>
      <Logo />
      <OptionsHeader/>
      <IconsHeader/>
    </header>
  );
}

export default Header;
