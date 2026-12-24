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

export function PlacesGrid() {
    return (
        <>
            <div className="places-grid">
                <article className="place-card">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/1.jpg" width="400" height="300" alt="Apartment" />
                        <span className="badge place-card__badge">Premium</span>
                        <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Add to favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;120</b> / night</p>
                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating60}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Beautiful &amp; luxurious apartment at great location</a></h3>
                        <p className="place-card__type">apartment</p>
                    </div>
                </article>
                <article className="place-card">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/2.jpg" width="400" height="300" alt="Room" />
                        <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Remove from favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;80</b> / night</p>
                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Wood and stone place</a></h3>
                        <p className="place-card__type">room</p>
                    </div>
                </article>
                <article className="place-card place-card--active">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/3.jpg" width="400" height="300" alt="Apartment" />
                        <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Add to favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;132</b> / night</p>
                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Canal View Prinsengracht</a></h3>
                        <p className="place-card__type">apartment</p>
                    </div>
                </article >
                <article className="place-card">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/5.jpg" width="400" height="300" alt="Apartment" />
                        <span className="badge place-card__badge">Premium</span>
                        <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Add to favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;180</b> / night</p>
                        <div className="rating" aria-label="Rating 5 of 5"><span className="rating__fill" style={rating100}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Nice, cozy, warm big bed apartment</a></h3>
                        <p className="place-card__type">apartment</p>
                    </div>
                </article >
                <article className="place-card">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/9.jpg" width="400" height="300" alt="Room" />
                        <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Remove from favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;95</b> / night</p>
                        <div className="rating" aria-label="Rating 3 of 5"><span className="rating__fill" style={rating60}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Quiet corner near Vondelpark</a></h3>
                        <p className="place-card__type">room</p>
                    </div>
                </article >
                <article className="place-card">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/13.jpg" width="400" height="300" alt="House" />
                        <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Add to favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;240</b> / night</p>
                        <div className="rating" aria-label="Rating 5 of 5"><span className="rating__fill" style={rating100}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Forest house on the edge of the city</a></h3>
                        <p className="place-card__type">house</p>
                    </div>
                </article >
                <article className="place-card">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/7.jpg" width="400" height="300" alt="Apartment" />
                        <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Add to favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;150</b> / night</p>
                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Warm loft with a dining room</a></h3>
                        <p className="place-card__type">apartment</p>
                    </div>
                </article >
                <article className="place-card">
                    <div className="place-card__image-wrapper">
                        <img className="place-card__image" src="img/offers/14.jpg" width="400" height="300" alt="House" />
                        <span className="badge place-card__badge">Premium</span>
                        <button className="bookmark place-card__bookmark bookmark--active" type="button" aria-pressed="true">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Remove from favorites</span>
                        </button>
                    </div>
                    <div className="place-card__info">
                        <p className="place-card__price"><b>&euro;210</b> / night</p>
                        <div className="rating" aria-label="Rating 3 of 5"><span className="rating__fill" style={rating60}></span></div>
                        <h3 className="place-card__title"><a href="offer.html">Red house with a garden</a></h3>
                        <p className="place-card__type">house</p>
                    </div>
                </article >
            </div >
            <p className="places__more">Прокрутите ниже - подгрузятся ещё предложения</p>

            <section className="recent" aria-labelledby="recent-title">
                <h2 className="recent__title" id="recent-title">Recently viewed</h2>
                <div className="recent__list">
                    <article className="place-card">
                        <div className="place-card__image-wrapper">
                            <img className="place-card__image" src="img/offers/13.jpg" width="400" height="300" alt="House" />
                            <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                                <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                <span className="visually-hidden">Add to favorites</span>
                            </button>
                        </div>
                        <div className="place-card__info">
                            <p className="place-card__price"><b>&euro;240</b> / night</p>
                            <div className="rating" aria-label="Rating 5 of 5"><span className="rating__fill" style={rating100}></span></div>
                            <h3 className="place-card__title"><a href="offer.html">Forest house on the edge of the city</a></h3>
                            <p className="place-card__type">house</p>
                        </div>
                    </article>
                    <article className="place-card">
                        <div className="place-card__image-wrapper">
                            <img className="place-card__image" src="img/offers/1.jpg" width="400" height="300" alt="Apartment" />
                            <span className="badge place-card__badge">Premium</span>
                            <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                                <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                <span className="visually-hidden">Add to favorites</span>
                            </button>
                        </div>
                        <div className="place-card__info">
                            <p className="place-card__price"><b>&euro;120</b> / night</p>
                            <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                            <h3 className="place-card__title"><a href="offer.html">Beautiful &amp; luxurious apartment at great location</a></h3>
                            <p className="place-card__type">apartment</p>
                        </div>
                    </article >
                    <article className="place-card">
                        <div className="place-card__image-wrapper">
                            <img className="place-card__image" src="img/offers/5.jpg" width="400" height="300" alt="Apartment" />
                            <span className="badge place-card__badge">Premium</span>
                            <button className="bookmark place-card__bookmark" type="button" aria-pressed="false">
                                <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                                <span className="visually-hidden">Add to favorites</span>
                            </button>
                        </div>
                        <div className="place-card__info">
                            <p className="place-card__price"><b>&euro;180</b> / night</p>
                            <div className="rating" aria-label="Rating 5 of 5"><span className="rating__fill" style={rating100}></span></div>
                            <h3 className="place-card__title"><a href="offer.html">Nice, cozy, warm big bed apartment</a></h3>
                            <p className="place-card__type">apartment</p>
                        </div>
                    </article >
                </div >
            </section >
        </>
    );
}

