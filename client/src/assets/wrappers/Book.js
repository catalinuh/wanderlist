import styled from 'styled-components';

const Wrapper = styled.section`
  header h2 {
    text-align: center;
  }
  .instructions {
    text-align: center;
    margin: 0 auto;
  }
  .book-container {
    padding: 0px;
    /* background-color: #ffccff; */
    background-image: url('https://i.imgur.com/0vOua34.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    max-width: 950px;
    margin: 0 auto;
  }
  .book {
    margin: 0 auto;
  }
  .demoPage {
    padding: 40px;
    padding-top: 40px;
  }

  @media (max-width: 675px) {
    .book-container {
      background-image: none;
    }
    .book {
      height: 70%;
      width: 100%;
      font-size: 28px;
      background-color: var(--primary-200);
    }
    .demoPage {
      padding: 0px;
    }
  }
`;

export default Wrapper;
