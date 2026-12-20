const Card = (props ) => {
    return ( 
        <>
        <h1>Name:{props.name}</h1>
        <h1>RollNo:{props.rollno}</h1>
        <h1>Day:{props.day}</h1>
        </>
     );
}
 
export default Card;