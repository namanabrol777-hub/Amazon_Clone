import { Link } from 'react-router-dom'

function Footer() {
    // smooth scroll back to top of page
    function scrollUp() {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="footer">
            <button className="footer-back-to-top" onClick={scrollUp}>
                Back to top
            </button>

            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <Link to="/" className="footer-logo">
                        <span className="logo-text">amazon</span>
                        <span className="logo-suffix">.clone</span>
                    </Link>
                    <p className="footer-copyright">
                        © 2024 Amazon Clone. Demo project for educational purposes.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
