import { IoSearchOutline } from "react-icons/io5";
import './Header.scss'
export default function Header() {

    return (
        <div className="header">
            <div className="left">
                <p>NEW</p> <span>MOVIE</span>
            </div>
            <div className="right">
                <ul className="list">
                    <li>New Movies</li>
                    <li>Genre</li>
                    <li>Country</li>
                    <li>Movie</li>
                    <li>TV Series</li>
                    <IoSearchOutline />
                </ul>
            </div>
        </div>
    )
}