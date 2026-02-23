function FunçãoCard(props){
    return (<div>
        <p>codigo: {props.codigo}</p>
        <h3>{props.nome}</h3>
        <p>{props.Tel}</p>
        <p>{props.Morada}</p>
        <p>{props.email}</p>
    </div>
    )
}
export default FunçãoCard;