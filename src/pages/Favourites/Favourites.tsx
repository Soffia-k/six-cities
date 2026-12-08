type RatingStyle = React.CSSProperties & {
    '--rating'?: string;
};

const rating60: RatingStyle = {
    '--rating': '60%'
};

const rating80: RatingStyle = {
    '--rating': '80%'
};

const rating100: RatingStyle = {
    '--rating': '100%'
};

export const Favourites = () => {
    return (
        <main className="page__main">
            <div className="container favorites">
                <h1 className="favorites__title">Saved listing</h1>
                <ul className="favorites__list">
                    <li className="favorites__group">
                        <section className="favorites__city" aria-labelledby="fav-amsterdam">
                            <h2 className="favorites__city-title" id="fav-amsterdam">
                                <a className="favorites__city-link" href="main.html">
                                    <svg className="favorites__city-icon" aria-hidden="true"><use href="#icon-pin"></use></svg>
                                    Amsterdam
                                </a>
                            </h2>
                            <div className="favorites__places">
                                <article className="place-card place-card--row">
                                    <div className="place-card__image-wrapper">
                                        <img className="place-card__image" src="img/offers/1.jpg" width="400" height="300" alt="Apartment"/>
                                            <span className="badge place-card__badge">Premium</span>
                                    </div>
                                    <div className="place-card__info">
                                        <p className="place-card__price"><b>&euro;120</b> / night</p>
                                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                                        <h3 className="place-card__title"><a href="offer.html">Beautiful &amp; luxurious apartment at great location</a></h3>
                                        <p className="place-card__type">apartment</p>
                                    </div>
                                    <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                                        <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                        <span className="visually-hidden">Remove from favorites</span>
                                    </button>
                                </article>
                                <article className="place-card place-card--row">
                                    <div className="place-card__image-wrapper">
                                        <img className="place-card__image" src="img/offers/2.jpg" width="400" height="300" alt="Room"/>
                                    </div>
                                    <div className="place-card__info">
                                        <p className="place-card__price"><b>&euro;80</b> / night</p>
                                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                                        <h3 className="place-card__title"><a href="offer.html">Wood and stone place</a></h3>
                                        <p className="place-card__type">room</p>
                                    </div>
                                    <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                                        <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                        <span className="visually-hidden">Remove from favorites</span>
                                    </button>
                                </article>
                            </div>
                        </section>
                    </li>
                    <li className="favorites__group">
                        <section className="favorites__city" aria-labelledby="fav-cologne">
                            <h2 className="favorites__city-title" id="fav-cologne">
                                <a className="favorites__city-link" href="main.html">
                                    <svg className="favorites__city-icon" aria-hidden="true"><use href="#icon-pin"></use></svg>
                                    Cologne
                                </a>
                            </h2>
                            <div className="favorites__places">
                                <article className="place-card place-card--row">
                                    <div className="place-card__image-wrapper">
                                        <img className="place-card__image" src="img/offers/6.jpg" width="400" height="300" alt="Room"/>
                                    </div>
                                    <div className="place-card__info">
                                        <p className="place-card__price"><b>&euro;95</b> / night</p>
                                        <div className="rating" aria-label="Rating 3 of 5"><span className="rating__fill" style={rating60}></span></div>
                                        <h3 className="place-card__title"><a href="offer.html">Bright room with a reading corner</a></h3>
                                        <p className="place-card__type">room</p>
                                    </div>
                                    <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                                        <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                        <span className="visually-hidden">Remove from favorites</span>
                                    </button>
                                </article>
                            </div>
                        </section>
                    </li>
                    <li className="favorites__group">
                        <section className="favorites__city" aria-labelledby="fav-paris">
                            <h2 className="favorites__city-title" id="fav-paris">
                                <a className="favorites__city-link" href="main.html">
                                    <svg className="favorites__city-icon" aria-hidden="true"><use href="#icon-pin"></use></svg>
                                    Paris
                                </a>
                            </h2>
                            <div className="favorites__places">
                                <article className="place-card place-card--row">
                                    <div className="place-card__image-wrapper">
                                        <img className="place-card__image" src="img/offers/10.jpg" width="400" height="300" alt="Apartment"/>
                                            <span className="badge place-card__badge">Premium</span>
                                    </div>
                                    <div className="place-card__info">
                                        <p className="place-card__price"><b>&euro;180</b> / night</p>
                                        <div className="rating" aria-label="Rating 5 of 5"><span className="rating__fill" style={rating100}></span></div>
                                        <h3 className="place-card__title"><a href="offer.html">Nice, cozy, warm big bed apartment</a></h3>
                                        <p className="place-card__type">apartment</p>
                                    </div>
                                    <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                                        <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                        <span className="visually-hidden">Remove from favorites</span>
                                    </button>
                                </article>
                                <article className="place-card place-card--row">
                                    <div className="place-card__image-wrapper">
                                        <img className="place-card__image" src="img/offers/11.jpg" width="400" height="300" alt="Apartment"/>
                                    </div>
                                    <div className="place-card__info">
                                        <p className="place-card__price"><b>&euro;140</b> / night</p>
                                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                                        <h3 className="place-card__title"><a href="offer.html">Blue kitchen flat near the Seine</a></h3>
                                        <p className="place-card__type">apartment</p>
                                    </div>
                                    <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                                        <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                        <span className="visually-hidden">Remove from favorites</span>
                                    </button>
                                </article>
                            </div>
                        </section>
                    </li>
                </ul>
            </div>
        </main>
    )
}