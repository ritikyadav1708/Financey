import React from 'react'
import  {NavLink} from 'react-router-dom'
const Header = () => {
return (
<header>
<div>
<h4>
<span>Financey</span>
</h4>
</div>
<div>
<nav>
<NavLink to='/'>Login</NavLink>
<NavLink to='/signup'>Signup</NavLink>
</nav>
</div>
</header>
)
}

export default Header