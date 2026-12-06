function About() {
  return (
    <section className="content-page">
      <div className="about-card">
        <p className="eyebrow">ABOUT THE PROJECT</p>
        <h1>About Weather App</h1>

        <p className="page-intro">
          Weather App is a responsive, client-side weather application
          that allows users to check current weather information for
          cities around the world.
        </p>

        <h2>Technologies Used</h2>

        <div className="technology-grid">
          <article className="technology-card">
            <h3>React</h3>
            <p>
              Used to build reusable components and manage application
              state.
            </p>
          </article>

          <article className="technology-card">
            <h3>React Router</h3>
            <p>
              Provides client-side navigation between Home, About,
              and Contact pages.
            </p>
          </article>

          <article className="technology-card">
            <h3>Axios</h3>
            <p>
              Sends asynchronous HTTP requests to retrieve weather data.
            </p>
          </article>

          <article className="technology-card">
            <h3>OpenWeatherMap API</h3>
            <p>
              Provides live weather information, including temperature,
              humidity, wind speed, and conditions.
            </p>
          </article>

          <article className="technology-card">
            <h3>Local Storage</h3>
            <p>
              Saves user preferences so they remain available after
              refreshing the browser.
            </p>
          </article>

          <article className="technology-card">
            <h3>CSS</h3>
            <p>
              Creates a responsive layout and supports light and dark
              themes.
            </p>
          </article>
        </div>

        <h2>Project Objective</h2>

        <p>
          The objective is to demonstrate how React can integrate
          third-party REST APIs, manage asynchronous data, implement
          multi-page client-side routing, and preserve user preferences
          using browser storage.
        </p>
      </div>
    </section>
  );
}

export default About;