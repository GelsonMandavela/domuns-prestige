//import { useState } from "react";
import Site from "../site"

export default function Banner(){
//Hooks
    //const [count, setCount] = useState(50);
        //function Sum (){
        //count++;        
        //const [n1, n2, n3] = [19, 29, 39];  -->Desetruturação
        //ChangeCount(70);
        //setCount(count + 1);
    //}
        //function subtract(){
            //setCount(count - 1);
        //}
    return (
        /*Responsividade: LayOutGrid: é um sistema de LayOut que faz com que a minha tela completa tenha por padrão e obrigatoriamente 12 colunas.
        1-none(auto): <576px;
        2-sm->mobile: Small(>=576px)-->container max-width (540px);
        3-md->tablet: Medium(>=768px)-->container max-width (720px);
        4-lg->desktop: Large(>=992px)-->container max-width (960px);
        5-xl->plasma: Extra large(>=1200px)-->container max-width (1140px);
        6-xxl->Extra extra large(>=1400px)-->container max-width (1320px).
        Considerando que estou arquitetando o app para um tabvlet, se o tamanho da tela for grande tenha 4 colunas, mas se a aba atingir o tamanho de um tablet então passa a ocupar/gerar 6 colunas*/

        <section id = "banner">
            <div className="container">
                <div className="row">

                    <h1>Domuns Prestige</h1>
                    
                    <p>A Domuns Prestige é uma empresa de direito angolano com NIF 5002430797 que vem atuando no mercado nacional há mais de 1 ano certificada pelo Sistema de Gestão Integrado: ISO 22.0000 e ISO 9.000. Prestamos serviços de Catering Industrial, Hotelaria, Turismo, , Organização de eventos, casamentos personalizados com bufets especiais e aniversários.</p>     

                    <p>Atualmente a Domuns Prestige destaca-se no setor industrial prestando serviços a um dos maiores projetos de África, "Projeto Refinaria do Lobito" e ao "Porto do Lobito" mantendo a excelência e a manutenibilidade dos seus altos padrões de qualidade do seu bem servir.</p>  
                </div>
            </div>
        </section>
      
       
    )
}