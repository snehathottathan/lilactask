/**
 * 
 */
import axios from "axios";
import { useEffect, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import './Movies.scss'
export default function Movies() {

    const [listMovies, setListMovies] = useState([])

    useEffect(() => {

        getMovies()

    }, [])

    const onClick = async (id) => {


        let movies = await axios.get(`https://omdbapi.com/?apikeyi=tt3896198&apikey=ab174811&&i=${id}&plot=full`);
        console.log("iddd", movies.data);

    }
    const getMovies = async () => {

        let movies = await axios.get('https://omdbapi.com/?apikeyi=tt3896198&apikey=ab174811&s=avengers&page=1');

        // console.log("movueee",movies.data.Search);


        setListMovies(movies.data.Search)
    }

    return (
        <div className="Movies">

            {listMovies?.map((movie) => {
                return (
                    <>
                        <div className="card">
                            <img src={movie.Poster} className="img" class="card-img-top" alt="..." onClick={() => onClick(movie.imdbID)} />
                         
                        </div>
                    </>
                )
            })}

        </div>
    )
}