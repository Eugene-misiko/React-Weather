import { Link } from "react-router-dom"
const Navbar = () => {
    return (
        <div>
        <nav style={{display: 'flex', gap: '1rem', padding: '1rem', background: '#add',backgroundAttachment: 'fixed'}}>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
        <Link to= '/character'>Characters</Link>
        <Link to='/weather'>Weather</Link>
        </nav>
        </div>
    )
}
export default Navbar