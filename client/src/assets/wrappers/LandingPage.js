import styled from 'styled-components';

const Wrapper = styled.main`
  @import url('https://fonts.googleapis.com/css2?family=Syne+Mono&display=swap');

  .main-img {
    position: fixed;
    left: 0px;
    bottom: 0px;
    z-index: -1;
  }

  .info {
    padding: 20px;
    background-color: rgba(250, 250, 250, 0.3);
    border-radius: 10px;
  }

  .word,
  .definition {
    margin: 0;
    padding: 0;
    font-family: 'Syne Mono', monospace;
    background-image: url('../images/main.svg');
  }

  .definition {
    padding-bottom: 30px;
  }

  .info span {
    margin-left: 100px;
  }
`;

export default Wrapper;
