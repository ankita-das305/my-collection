import { items } from '../data/items'

function Home() {
  return (
    <div>
      <h1>Welcome to My Recipe Collection</h1>
      <p>Made by Ankita</p>
      <p>Total recipes: {items.length}</p>
    </div>
  )
}

export default Home
