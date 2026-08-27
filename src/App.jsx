import Header from "./components/Header";
import data from "./components/data";
import Main from "./components/Main";

function App() {
  const entryElements = data.map((entry) => {
    return (
      <Main
        key={entry.id}
        imageSrc={entry.imageSrc}
        marker={entry.marker}
        location={entry.location}
        googleMapsUrl={entry.googleMapsUrl}
        title={entry.title}
        dates={entry.dates}
        description={entry.description}
      />
    );
  });
  return (
    <div className="App">
      <Header />
      {entryElements}
    </div>
  );
}

export default App;
