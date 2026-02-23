export default function Footer(){

    var ano = new Date().getFullYear();

    return (
        
        <section id="footer">
            <div>
                <ul className="list-unstyled list-inline social">
                    <li className="list-inline-item ">
                        <a href="#"><i className="fa fa-facebook fa-2x"></i></a>
                    </li>
                </ul>
            </div >

            <a href="gelsonmandavela90@gmail.com">gelsonmandavela90@gmail.com</a>
            <p>Desenvolvido por Gelson Mandavela - {ano}</p>
        </section>
    )
}