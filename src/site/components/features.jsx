export default function Features() {
    return(
        <section id = "features">
            <div className="container-features">
                <div className="row">

                    <div className="col-lg-4 feature-box" >
                        <img src="src/assets/heart.svg" alt="" width="50px" />                          
                        <h3>Higiene, Segurança e Qualidade</h3>
                        <p>O preço de qualquer coisa é a quantidade de vida que se voçê troca por isso.</p>
                    </div>

                    <div className="col-lg-4 feature-box">
                        <img src="src/assets/java.svg" alt="" width={50} />
                    <h3>A satisfação do cliente é o nosso objetivo</h3>
                    <p>Garantimos o melhor serviço para voçê!</p>
                    </div>               

                <div className="col-lg-4 feature-box">
                    < img src="src/assets/heart-circle-check.svg" alt="" width={50}/>
                    <h3>Obrigado por visitar a nosa Empresa!</h3>
                    <p>Que os seus sonhos se tornem realidade!</p>
                </div>

                </div>
            </div>
        </section>
    )
}