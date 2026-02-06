import React from 'react'
import { useEffect } from 'react';
import { Container, Row, ToastContainer } from 'react-bootstrap';

import MovieCard from './MovieCard'
import Toast from 'react-bootstrap/Toast';
import Form from 'react-bootstrap/Form';

function HomePage(props) {
    const filterByGenre = (e) => {
        const genre = e.target.value
        props.filterByGenre(genre)
    }
    useEffect(() => {
        props.resetMovies()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    return (
        <>
            <ToastContainer position='top-center' className='mt-3'>
                <Toast onClose={() => props.setShowToast(false)} show={props.showToast} bg='danger' >
                    <Toast.Header>
                        
                        <strong className="me-auto">Cine Tracker</strong>
                    </Toast.Header>
                    <Toast.Body><b>You can't add more than 4 movies to your watchlist</b></Toast.Body>
                </Toast>
            </ToastContainer>
            <Container>
                <div className='custom-width'>
                    <Form.Select className='mt-3 col-sm-4' onChange={filterByGenre}>
                        <option value=''>All movies</option>
                        <option value="Action">Action</option>
                        <option value="Thriller">Thriller</option>
                        <option value="Adventure">Adventure</option>
                        <option value="Science Fiction">Science Fiction</option>
                        <option value="Comedy">Comedy</option>
                    </Form.Select>
                </div>
                <Row>
                    {props.movies.map((movie) => {
                        return <MovieCard
                            key={movie.id}
                            movie={movie}
                            watchlist={props.watchlist}
                            addToWatchlist={props.addToWatchlist}
                        />
                    })}
                </Row>

            </Container>
        </>
    )
}

export default HomePage