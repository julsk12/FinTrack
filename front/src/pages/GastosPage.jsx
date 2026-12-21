const GastosPage = () => {
  const videoId = "PQlG1gznMBE";

  return (
    <>
      <style>{`
        .video-container {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background-color: black;
        }

        .video-background {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 177.78vh;
          height: 100vh;
          min-width: 100%;
          min-height: 56.25vw;
          transform: translate(-50%, -50%);
          border: none;
          pointer-events: none;
        }

        .contenido {
          position: relative;
          z-index: 1;
          color: white;
          padding: 40px;
        }
      `}</style>

      <div className="video-container">
        <iframe
          className="video-background"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&loop=1&playlist=${videoId}&controls=0&rel=0`}
          title="Video de fondo"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>

        <div className="contenido">
          <h1>aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaah</h1>
        </div>
      </div>
    </>
  );
};

export default GastosPage;