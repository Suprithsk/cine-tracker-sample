import React, { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import { useState } from 'react';
function MovieCard(props) {
    const [containsInWatchList, setContainsInWatchList] = useState(false)
    useEffect(() => {
        const isPresent=props.watchlist.find((movie)=>movie.id===props.movie.id);
        if (isPresent) {
            setContainsInWatchList(true);
        } else {
            setContainsInWatchList(false);
        }
    }, [props.watchlist, props.movie.id])
    const addToWatchList = () => {
        props.addToWatchlist(props.movie.id)
    }
    return (
        <Col md={4}>
            <Card className="mt-3">
                <Card.Img variant="top" src={props.movie.image_link} className="movie-image" />
                <Card.Body>
                    <Card.Title>{props.movie.movie_name}</Card.Title>
                    <Card.Text>
                        {props.movie.cbfc_certification}
                    </Card.Text>
                    <Card.Text>
                        {props.movie.genres.join("/")}
                    </Card.Text>
                    {containsInWatchList && <Card.Text className='watchlist-text'>Added to watchlist</Card.Text>}
                    {!containsInWatchList && <Button onClick={addToWatchList} variant="primary">Add to watchlist</Button>}
                
                </Card.Body>
            </Card>
        </Col>
    )
}

export default MovieCard