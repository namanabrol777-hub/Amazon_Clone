import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Login() {
    // form state
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errMsg, setErrMsg] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const { login } = useAuth()
    const navigate = useNavigate()

    async function handleFormSubmit(e) {
        e.preventDefault()
        setErrMsg('')
        setIsLoading(true)

        // basic validation
        if (!email || !password) {
            setErrMsg('Please fill in all fields')
            setIsLoading(false)
            return
        }

        // try to log in
        const result = login(email, password)
        setIsLoading(false)

        if (result.success) {
            navigate('/') // redirect to home on success
        } else {
            setErrMsg(result.error)
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-container">
                <Link to="/" className="auth-logo">
                    <span className="logo-text">amazon</span>
                    <span className="logo-suffix">.clone</span>
                </Link>

                <div className="auth-card">
                    <h1>Sign in</h1>

                    {errMsg && (
                        <div className="alert alert-error">{errMsg}</div>
                    )}

                    <form onSubmit={handleFormSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-input"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full btn-lg"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>

                    <p className="auth-terms">
                        By continuing, you agree to Amazon Clone's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.
                    </p>
                </div>

                <div className="auth-divider">
                    <span>New to Amazon Clone?</span>
                </div>

                <Link to="/signup" className="btn btn-secondary btn-full">
                    Create your Amazon Clone account
                </Link>
            </div>

            <footer className="auth-footer">
                <div className="footer-links">
                    <a href="#">Conditions of Use</a>
                    <a href="#">Privacy Notice</a>
                    <a href="#">Help</a>
                </div>
                <p>© 2024 Amazon Clone. For educational purposes only.</p>
            </footer>
        </div>
    )
}

export default Login
