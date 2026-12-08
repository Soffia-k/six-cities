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

export const Offer = () => {
    return (
        <main className="page__main offer">
            <div className="container">
                <ul className="gallery" aria-label="Photos">
                    <li className="gallery__item"><img className="gallery__image" src="img/offers/1.jpg" width="800" height="600" alt="Living room with a sofa"/></li>
                    <li className="gallery__item"><img className="gallery__image" src="img/offers/4.jpg" width="800" height="600" alt="Bedroom"/></li>
                    <li className="gallery__item"><img className="gallery__image" src="img/offers/6.jpg" width="800" height="600" alt="Kitchen"/></li>
                    <li className="gallery__item"><img className="gallery__image" src="img/offers/8.jpg" width="800" height="600" alt="Bathroom"/></li>
                    <li className="gallery__item"><img className="gallery__image" src="img/offers/10.jpg" width="800" height="600" alt="Dining area"/></li>
                    <li className="gallery__item"><img className="gallery__image" src="img/offers/12.jpg" width="800" height="600" alt="View from the window"/></li>
                </ul>
            </div>

            <div className="container offer__layout">
                <div className="offer__head">
                    <span className="badge offer__badge">Premium</span>
                    <h1 className="offer__title">Beautiful &amp; luxurious studio at great location</h1>
                    <div className="offer__rating">
                        <div className="rating rating--large" aria-hidden="true"><span className="rating__fill" style={rating100}></span></div>
                        <span className="offer__rating-value"><span className="visually-hidden">Rating </span>4.8</span>
                    </div>
                    <ul className="offer__features">
                        <li className="offer__feature offer__feature--type">Apartment</li>
                        <li className="offer__feature offer__feature--bedrooms">3 Bedrooms</li>
                        <li className="offer__feature offer__feature--adults">Max 4 adults</li>
                    </ul>
                </div>

                <aside className="offer__aside" aria-label="Booking">
                    <div className="offer-summary">
                        <p className="offer-summary__price"><b>&euro;120</b> / night</p>
                        <button className="bookmark offer-summary__bookmark" type="button" aria-pressed="false">
                            <svg aria-hidden="true"><use href="#icon-bookmark"></use></svg>
                            <span className="visually-hidden">Add to favorites</span>
                        </button>
                    </div>
                </aside>

                <div className="offer__details">
                    <section className="offer__section" aria-labelledby="goods-title">
                        <h2 className="offer__section-title" id="goods-title">What&rsquo;s inside</h2>
                        <ul className="goods">
                            <li className="goods__item">Wifi</li>
                            <li className="goods__item">Washing machine</li>
                            <li className="goods__item">Towels</li>
                            <li className="goods__item">Heating</li>
                            <li className="goods__item">Coffee machine</li>
                            <li className="goods__item">Baby seat</li>
                            <li className="goods__item">Kitchen</li>
                            <li className="goods__item">Dishwasher</li>
                            <li className="goods__item">Cable TV</li>
                            <li className="goods__item">Fridge</li>
                        </ul>
                    </section>

                    <section className="offer__section" aria-labelledby="host-title">
                        <h2 className="offer__section-title" id="host-title">Meet the host</h2>
                        <div className="host host--pro">
                            <div className="host__user">
                                <div className="host__avatar-wrapper">
                                    <img className="host__avatar" src="img/avatars/avatar-angelina.svg" width="74" height="74" alt=""/>
                                        <svg className="host__pro-icon" aria-hidden="true"><use href="#icon-star"></use></svg>
                                </div>
                                <div>
                                    <p className="host__name">Angelina</p>
                                    <p className="host__status">Pro</p>
                                </div>
                            </div>
                            <div className="host__description">
                                <p>A quiet cozy and picturesque that hides behind a river by the unique lightness of Amsterdam. The building is green and from 18th century.</p>
                                <p>An independent house, strategically located between Rembrand Square and National Opera, but where the bustle of the city comes to rest in this alley flowery and colorful.</p>
                            </div>
                        </div>
                    </section>

                    <section className="offer__section reviews" aria-labelledby="reviews-title">
                        <h2 className="offer__section-title" id="reviews-title">Reviews &middot; <span className="reviews__amount">12</span></h2>
                        <ul className="reviews__list">
                            <li className="review">
                                <img className="review__avatar" src="img/avatars/user-1.svg" width="54" height="54" alt=""/>
                                    <div className="review__body">
                                        <div className="review__head">
                                            <p className="review__name">Max</p>
                                            <time className="review__date" dateTime="2019-04-24">April 2019</time>
                                        </div>
                                        <div className="rating" aria-label="Rating 4 of 5"><span className="rating__fill" style={rating80}></span></div>
                                        <p className="review__text">A quiet cozy and picturesque that hides behind a river by the unique lightness of Amsterdam. The building is green and from 18th century.</p>
                                    </div>
                            </li>
                            <li className="review">
                                <img className="review__avatar" src="img/avatars/user-2.svg" width="54" height="54" alt=""/>
                                    <div className="review__body">
                                        <div className="review__head">
                                            <p className="review__name">Sophie</p>
                                            <time className="review__date" dateTime="2019-04-12">April 2019</time>
                                        </div>
                                        <div className="rating" aria-label="Rating 5 of 5"><span className="rating__fill" style={rating100}></span></div>
                                        <p className="review__text">Great location, five minutes to the canals. The bed is huge and the kitchen has everything you need for a lazy breakfast.</p>
                                    </div>
                            </li>
                            <li className="review">
                                <img className="review__avatar" src="img/avatars/user-4.svg" width="54" height="54" alt=""/>
                                    <div className="review__body">
                                        <div className="review__head">
                                            <p className="review__name">Christopher</p>
                                            <time className="review__date" dateTime="2019-04-03">April 2019</time>
                                        </div>
                                        <div className="rating" aria-label="Rating 3 of 5"><span className="rating__fill" style={rating60}></span></div>
                                        <p className="review__text">Nice and clean, but the street gets noisy on Friday nights. Angelina answered every question within minutes.</p>
                                    </div>
                            </li>
                        </ul>

                        <form className="review-form" action="#" method="post">
                            <h3 className="review-form__title">Your review</h3>
                            <fieldset className="rating-input">
                                <legend className="rating-input__legend">Your rating</legend>
                                <div className="rating-input__stars">
                                    <label className="rating-input__star">
                                        <input className="rating-input__control" type="radio" name="rating" value="1"/>
                                            <svg aria-hidden="true"><use href="#icon-star"></use></svg>
                                            <span className="visually-hidden">terribly</span>
                                    </label>
                                    <label className="rating-input__star">
                                        <input className="rating-input__control" type="radio" name="rating" value="2"/>
                                            <svg aria-hidden="true"><use href="#icon-star"></use></svg>
                                            <span className="visually-hidden">badly</span>
                                    </label>
                                    <label className="rating-input__star">
                                        <input className="rating-input__control" type="radio" name="rating" value="3"/>
                                            <svg aria-hidden="true"><use href="#icon-star"></use></svg>
                                            <span className="visually-hidden">not bad</span>
                                    </label>
                                    <label className="rating-input__star">
                                        <input className="rating-input__control" type="radio" name="rating" value="4"/>
                                            <svg aria-hidden="true"><use href="#icon-star"></use></svg>
                                            <span className="visually-hidden">good</span>
                                    </label>
                                    <label className="rating-input__star">
                                        <input className="rating-input__control" type="radio" name="rating" value="5"/>
                                            <svg aria-hidden="true"><use href="#icon-star"></use></svg>
                                            <span className="visually-hidden">perfect</span>
                                    </label>
                                </div>
                            </fieldset>
                            <label className="visually-hidden" htmlFor="review-text">Review text</label>
                            <textarea className="field review-form__textarea" id="review-text" name="review" rows={5} minLength={50} maxLength={300} aria-describedby="review-hint" placeholder="Tell how was your stay, what you like and what can be improved"></textarea>
                            <div className="review-form__footer">
                                <p className="review-form__hint" id="review-hint">To submit review please make sure to set rating and describe your stay with at least <b>50 characters</b>.</p>
                                <button className="button review-form__submit" type="submit" disabled>Submit</button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>

            {/* <section className="container offer__map" aria-label="Map of places nearby">
                <div className="map">
                    <span class="map__pin" style="left: 24%; top: 34%;"><svg aria-hidden="true"><use href="#icon-pin"></use></svg></span>
                    <span class="map__pin" style="left: 70%; top: 30%;"><svg aria-hidden="true"><use href="#icon-pin"></use></svg></span>
                    <span class="map__pin" style="left: 36%; top: 76%;"><svg aria-hidden="true"><use href="#icon-pin"></use></svg></span>
                    <span class="map__pin map__pin--active" style="left: 52%; top: 54%;"><svg aria-hidden="true"><use href="#icon-pin"></use></svg></span>
                    <span className="map__note">Здесь - Яндекс Карты</span>
                </div>
            </section> */}

            <section className="container near-places" aria-labelledby="near-title">
                <h2 className="near-places__title" id="near-title">Other places in the neighbourhood</h2>
                <div className="places-grid near-places__list">
                    <article className="place-card">
                        <div className="place-card__image-wrapper">
                            <img className="place-card__image" src="img/offers/2.jpg" width="400" height="300" alt="Room"/>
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
                    <article className="place-card">
                        <div className="place-card__image-wrapper">
                            <img className="place-card__image" src="img/offers/3.jpg" width="400" height="300" alt="Apartment"/>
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
                    </article>
                    <article className="place-card">
                        <div className="place-card__image-wrapper">
                            <img className="place-card__image" src="img/offers/5.jpg" width="400" height="300" alt="Apartment"/>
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
                    </article>
                </div>
            </section>
        </main>
    )
}