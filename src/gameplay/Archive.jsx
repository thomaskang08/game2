import archiveBackground from '../assets/archive.png';
const Archive = () => {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${archiveBackground})`,
          backgroundSize: '100% auto',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'top center',
          zIndex: 0,
        }}
      />
    </div>
  );
};

export default Archive;
