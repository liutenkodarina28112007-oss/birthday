import Persone from './Persone';

const List =({people})=>{
  return(
    <section>
      {people.map((person)=>{
        return <Persone key={person.id} {...person}/>
      }
      )}
    </section>
  )
}
export default List;