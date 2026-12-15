import "./header.css"

function Header(){
    return(<>
    <header>
        <div className="head_left">
            <div className="profil">D</div>
            <div className="head_text">
                <h3>Hello, Dastan!</h3>
                <p>Today, you have been clicked 340 types</p>
            </div>
        </div>
        <div className="head_rigth">
            <button className="head_button">
                <span></span>
                Silver
            </button>
        </div>
    </header>
    </>)
}

export default Header   