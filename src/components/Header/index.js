import './index.css'
import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'

const Header = props => {
  const {history} = props
  const logout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }
  return (
    <div className="header">
      <img
        className="himg"
        src="https://res.cloudinary.com/dxkcdjyot/image/upload/v1770964611/Frame_8004_qhlzme.png"
        alt="website logo"
      />
      <button className="logout" type="button" onClick={logout}>
        Logout
      </button>
    </div>
  )
}

export default withRouter(Header)
