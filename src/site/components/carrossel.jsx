export default function Carrossel(){
    return(
        <section id="carrossel">
            <div className="container">
                <div id="carouselExampleIndicators" className="carousel slide">
                  <div className="carousel-indicators">
            
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
            
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
            
                  </div>
                  <div className="carousel-inner">

                    <center>
                        <div className="carousel-item active">
                            <img src="src/app/img/carrossel_1.png" className="d-block" alt=""/>
                        </div>
                        <div className="carousel-item">
                          <img src="src/app/img/carrossel_2.png" className="d-block" alt=""/>
                        </div>
                        <div className="carousel-item">
                          <img src="src/app/img/carrossel_3.png" className="d-block" alt=""/>
                        </div>
                    </center>

                  </div>
                  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                  </button>

                  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                  </button>
                </div>
            </div>
        </section>
    )
    
}