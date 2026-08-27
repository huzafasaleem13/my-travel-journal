import "./Main.css";
function Main(props) {
  return (
    <main className="main">
    <img
        className="main-img"
        src={props.imageSrc}
        alt={props.title}
    />

    <div className="main-content">

        <div className="location">
            <img src={props.marker} alt="" />
            <span className="location-name">{props.location}</span>

            <a
                href={props.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
            >
                View on Google Maps
            </a>
        </div>

        <h2>{props.title}</h2>

        <p className="date">{props.dates}</p>

        <p className="description">
            {props.description}
        </p>

    </div>
</main>
  );
}

export default Main;