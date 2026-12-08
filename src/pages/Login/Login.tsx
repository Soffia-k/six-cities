 export function Login() {
  return (
    <main className="page__main">
    <div className="container login">
      <section className="login__panel" aria-labelledby="login-title">
        <h1 className="login__title" id="login-title">Sign in</h1>

        <form className="login__form" action="#" method="post" noValidate>
          <div className="login__group">
            <label className="login__label" htmlFor="login-email">E-mail</label>
            <input className="field" id="login-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" required/>
          </div>

          <div className="login__group">
            <label className="login__label" htmlFor="login-password">Password</label>
            <input className="field field--error" id="login-password" type="password" name="password" placeholder="Password" autoComplete="current-password" required aria-invalid="true" aria-describedby="login-password-hint login-password-error" value="password"/>
            <p className="login__hint" id="login-password-hint">Password must contain at least one letter and one digit</p>
            <p className="form-error" id="login-password-error">The password has no digits. Add at least one digit.</p>
          </div>

          <button className="button login__submit" type="submit">Sign in</button>
        </form>
      </section>

      <a className="login__city" href="main.html">
        <img className="login__city-image" src="img/offers/15.jpg" width="800" height="600" alt=""/>
        <span className="login__city-text">
          <span className="login__city-caption">Explore</span>
          <span className="login__city-name">Amsterdam</span>
        </span>
      </a>
    </div>
  </main>
  );
}