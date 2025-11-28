import React, { useContext} from 'react';
import { getAuth, signOut } from "firebase/auth";
import './Header.css';
import OlxLogo from '../../assets/OlxLogo';
import Search from '../../assets/Search';
import Arrow from '../../assets/Arrow';
import SellButton from '../../assets/SellButton';
import SellButtonPlus from '../../assets/SellButtonPlus';
import { AuthContext } from '../../store/Context';
import { useNavigate,Link } from 'react-router-dom';
function Header() {
  const { user } = useContext(AuthContext)
  const auth = getAuth();
  const navigate=useNavigate()
  return (
    <div className="headerParentDiv">
      <div className="headerChildDiv">
        <div className="brandName">
          <OlxLogo></OlxLogo>
        </div>
        <div className="placeSearch">
          <Search></Search>
          <input type="text" />
          <Arrow></Arrow>
        </div>
        <div className="productSearch">
          <div className="input">
            <input
              type="text"
              placeholder="Find car,mobile phone and more..."
            />
          </div>
          <div className="searchAction">
            <Search color="#ffffff"></Search>
          </div>
        </div>
        <div className="language">
          <span> ENGLISH </span>
          <Arrow></Arrow>
        </div>
        {user ? (
  <div className="loginPage">
    <span className="linkText">
      {`welcome ${user.displayName}`}
    </span>
    <hr />
  </div>
) : (
  <Link to="/login" className="linkWithoutDecoration">
    <div className="loginPage">
      <span className="linkText">Login</span>
      <hr />
    </div>
  </Link>
)}
        {user && <span onClick={()=>{signOut(auth).then(() => {
         navigate('/login')
        }).catch((error) => {
          
        })}}>Logout</span>}

        <div className="sellMenu">
          <SellButton></SellButton>
          <Link to="/sell"><div className="sellMenuContent">
           <SellButtonPlus></SellButtonPlus>
            <span>SELL</span>

          </div></Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
