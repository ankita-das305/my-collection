import { Link } from 'react-router-dom'

function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>Category: {item.category}</p>
      <p>Time: {item.time} min</p>
      <Link to={`/items/${item.id}`}>View details</Link>
    </div>
  )
}

export default ItemCard
