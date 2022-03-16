const Logo = ({ smaller }) => {
  return (
    <div>
      <h2 className={smaller ? 'title logo smaller' : 'title logo'}>
        Wanderlist
      </h2>
    </div>
  );
};

export default Logo;
