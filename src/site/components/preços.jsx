export default function Preços(){
    return (
        <section id="preços">
            <div className="container">
                
                <div className="row">
                    <div className="titulo">
                        <h1>Planos Domuns</h1>
                        
                    </div> 
                </div>

                <div className="row text-center">
                    <div className="col-lg-4">
                        <div className="card">
                            <div className="card-header"><h1> Básico</h1></div>
                            <div className="card-body">
                                <h2>$ 4,00</h2>
                                <h5>1 à 50 pessoas</h5>
                                <p>1 mês</p>
                                <button type="button" className="btn btn-primary">Básico</button>
                            </div></div></div>

                        <div className="col-lg-4">
                        <div className="card">
                            <div className="card-header"><h1>Pro</h1></div>
                            <div className="card-body">
                                <h2>$ 3,89</h2>
                                <h5>51 à 199 pessoas</h5>
                                <p>6 meses</p>
                                <button type="button" className="btn btn-primary">Normal</button>
                            </div></div></div>

                        <div className="col-lg-4">
                        <div className="card">
                            <div className="card-header"><h1>Premium</h1></div>
                            <div className="card-body">
                                <h2>$ 3,00</h2>
                                <h5>200 peesoas até o infinito</h5>
                                <p>1 Ano</p>
                                <button type="button" className="btn btn-primary">premium</button>
                            </div></div></div>
                </div>                
            </div>
        </section>
    )
}