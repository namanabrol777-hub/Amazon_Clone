import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { InfoIcon } from '../components/Icons.jsx'

function Signup() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { signup } = useAuth()
    const navigate = useNavigate()

    function handleInputChange(e) {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        // clear error for this field
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    function validateForm() {
        const errs = {}

        if (!form.name.trim()) {
            errs.name = 'Name is required'
        }

        if (!form.email.trim()) {
            errs.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(form.email)) {
            errs.email = 'Please enter a valid email'
        }

        if (!form.password) {
            errs.password = 'Password is required'
        } else if (form.password.length < 6) {
            errs.password = 'Password must be at least 6 characters'
        }

        if (form.password !== form.confirmPassword) {
            errs.confirmPassword = 'Passwords do not match'
        }

        setErrors(errs)
        return Object.keys(errs).length === 0
    }

    async function handleFormSubmit(e) {
        e.preventDefault()

        if (!validateForm()) return

        setIsSubmitting(true)
        const result = signup(form.name, form.email, form.password)
        setIsSubmitting(false)

        if (result.success) {
            navigate('/')
        } else {
            setErrors({ email: result.error })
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
                    <h1>Create account</h1>

                    <form onSubmit={handleFormSubmit}>
                        <div className="form-group">
                            <label className="form-label">Your name</label>
                            <input
                                type="text"
                                name="name"
                                className={`form-input ${errors.name ? 'error' : ''}`}
                                value={form.name}
                                onChange={handleInputChange}
                                placeholder="First and last name"
                            />
                            {errors.name && <span className="error-message">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className={`form-input ${errors.email ? 'error' : ''}`}
                                value={form.email}
                                onChange={handleInputChange}
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                name="password"
                                className={`form-input ${errors.password ? 'error' : ''}`}
                                value={form.password}
                                onChange={handleInputChange}
                                placeholder="At least 6 characters"
                            />
                            {errors.password && <span className="error-message">{errors.password}</span>}
                            <p className="form-hint">
                                <span className="info-icon">
                                    <InfoIcon size={14} />
                                </span>
                                Passwords must be at least 6 characters.
                            </p>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Re-enter password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                                value={form.confirmPassword}
                                onChange={handleInputChange}
                            />
                            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full btn-lg"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Creating account...' : 'Create your Amazon Clone account'}
                        </button>
                    </form>

                    <p className="auth-terms">
                        By creating an account, you agree to Amazon Clone's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.
                    </p>

                    <div className="auth-divider-line">
                        <span></span>
                    </div>

                    <p className="auth-signin-link">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </div>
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

export default Signup
