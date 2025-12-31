import products from '../../data/products'

export default function Shop() {
  return (
    <main className="p-10">
      <h2 className="text-3xl font-bold mb-6">Online Shop</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-zinc-900 rounded-2xl p-5 shadow-lg">
            <h3 className="text-xl font-semibold text-cyan-400">{p.name}</h3>
            <p className="text-gray-400 mt-2">{p.description}</p>
            <p className="mt-4 font-bold">{p.price} €</p>
          </div>
        ))}
      </div>
    </main>
  )
}
