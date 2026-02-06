import React from 'react'
import { Container, Row  } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
function WatchList(props) {
    return (
        <Container>
            <Row>
                {props.watchlist.length === 0 && <h2 className="mt-3 text-center">No movies in your watchlist!</h2>}
                {props.watchlist.map((movie) => 
                    <Col md={4}>
                    <Card className="mt-3" >
                        <Card.Img variant="top" src={movie.image_link} className="movie-image"/>
                        <Card.Body>
                            <Card.Title>{movie.movie_name}</Card.Title>
                            <Card.Text>
                                {movie.cbfc_certification}
                            </Card.Text>
                            <Card.Text>
                                {movie.genres.join("/")}
                            </Card.Text>
                            <Button onClick={()=>{props.removeFromWatchlist(movie.id)}} variant="danger">Remove from watchlist</Button>
                        </Card.Body>
                    </Card>
                </Col>
                )}
            </Row>
        </Container>
    )
}

export default WatchList