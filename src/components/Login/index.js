import './index.css'
import Cookies from 'js-cookie'
import {Component} from 'react'
import {Redirect} from 'react-router-dom'

class Login extends Component {
  state = {un: '', pw: '', onSubmitError: false, errorMsg: '', sp: false}

  onSubmitSuccess = jwt => {
    const {history} = this.props
    Cookies.set('jwt_token', jwt, {expires: 30})
    history.replace('/')
  }

  oun = event => this.setState({un: event.target.value})

  opw = event => this.setState({pw: event.target.value})

  osp = () => this.setState(ps => ({sp: !ps.sp}))

  os = async event => {
    event.preventDefault()
    const {un, pw} = this.state
    const username = un.trim()
    const password = pw.trim()
    const credentials = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(credentials),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.setState({
        un: '',
        pw: '',
        onSubmitError: true,
        errorMsg: data.error_msg,
      })
    }
  }

  render() {
    if (Cookies.get('jwt_token') !== undefined) {
      return <Redirect to="/" />
    }
    const {un, pw, onSubmitError, errorMsg, sp} = this.state
    const pwt = sp ? 'text' : 'password'
    return (
      <div className="lgcon">
        <form className="form" onSubmit={this.os}>
          <img
            className="lgimg"
            src="https://res.cloudinary.com/dxkcdjyot/image/upload/v1770964611/Frame_8004_qhlzme.png"
            alt="login website logo"
          />
          <div className="incon">
            <label className="label" htmlFor="un">
              USERNAME
            </label>
            <input
              className="un"
              id="un"
              type="text"
              value={un}
              placeholder="Enter Username here"
              onChange={this.oun}
            />
          </div>
          <div className="incon">
            <label className="label" htmlFor="pw">
              PASSWORD
            </label>
            <input
              className="pw"
              id="pw"
              type={pwt}
              value={pw}
              placeholder="Enter Password here"
              onChange={this.opw}
            />
          </div>
          <div className="spc">
            <input type="checkbox" className="cb" id="cb" onChange={this.osp} />
            <label htmlFor="cb" className="spl">
              Show Password
            </label>
          </div>
          {onSubmitError && <p className="err">{errorMsg}</p>}
          <button className="login" type="submit">
            Login
          </button>
        </form>
      </div>
    )
  }
}

export default Login
