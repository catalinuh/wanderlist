import styled from 'styled-components';

const Wrapper = styled.main`
  @import url('https://fonts.googleapis.com/css2?family=Syne+Mono&display=swap');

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
