const element = (
  <div className='bg-ground'>
    <h1 class='heading'>Congratulations</h1>
    <div className='bg-card'>
      <div>
        <img
          src='https://assets.ccbp.in/frontend/react-js/congrats-card-profile-img.png'
          className='image'
        />
      </div>
      <h1 className='headingi-image'>Kiran V</h1>
      <p className='description-image'>
        Vishnu Instiutite Of Computer Education Of Technology, Bhimavarsam
      </p>
      <div>
        <img
          src='https://assets.ccbp.in/frontend/react-js/congrats-card-watch-img.png'
          className='image'
        />
      </div>
    </div>
  </div>
  // Write your code here.
)

ReactDOM.render(element, document.getElementById('root'))
