import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ProductListItem from './components/ProductListItem'
import { v4 as uuidv4 } from 'uuid';
import StatsCard from './components/StatsCard';
import TextInput from './components/TextInput';


function App() {
  const [products, setProducts] = useState<Array<{
    id: string,
    name: string,
    price: number,
    category: string,
    quantity: number
  }>>([]);

  const [displayProducts, setDisplayProducts] = useState<Array<{
    id: string,
    name: string,
    price: number,
    category: string,
    quantity: number
  }>>([]);

  const [newProduct, setNewProduct] = useState<{
    name: string,
    price: number,
    category: string,
    quantity: number
  }>({
    name: "",
    price: 0,
    category: "",
    quantity: 0
  });

  const [newProductError, setNewProductError] = useState<{
    name: string,
    price: string,
    category: string,
    quantity: string
  }>({
    name: "",
    price: "",
    category: "",
    quantity: ""
  });

  const handleValueChange = (e: any) => {
    const key = e.target.id
    const value = e.target.value

    setNewProduct((p) => { return { ...p, [key]: value } })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const name = newProduct.name.trim();
    const price = Number(newProduct.price);
    const category = newProduct.category.trim().toLowerCase();
    const quantity = Number(newProduct.quantity);
    let error = false;
    setNewProductError({
      name: "",
      price: "",
      category: "",
      quantity: ""
    })
    if (name == "") {
      setNewProductError((error) => { return { ...error, name: "Product name is required" } })
      error = true;
    }
    if (products.find((ps) => ps.name == name)) {
      setNewProductError((error) => { return { ...error, name: "Product with this name already exist" } })
      error = true;
    }
    if (price == 0) {
      setNewProductError((error) => { return { ...error, price: "Product price is required" } })
      error = true;
    }
    if (category == "") {
      setNewProductError((error) => { return { ...error, category: "Product category is required" } })
      error = true;
    }
    if (!error) {
      setProducts((ps) => {
        const newProducts: typeof products = [...ps, { id: uuidv4(), name: name, price: price, category: category, quantity: quantity }]
        localStorage.setItem('products', JSON.stringify(newProducts))
        return newProducts
      })
      setNewProduct({ name: "", price: 0, category: "", quantity: 0 })
      setNewProductError({ name: "", price: "", category: "", quantity: "" })
    }
  }

  const handleSearch = (e: any) => {
    const search = e.target.value.trim().toLowerCase()
    if (search != "") {
      setDisplayProducts([...products.filter((p) => p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search))])
    } else {
      setDisplayProducts([...products])
    }
  }

  const handleFilter = (e: any) => {
    const filter = e.target.value.trim().toLowerCase()
    console.log("filter");
    console.log(filter);

    if (filter != "all" && filter != "") {
      setDisplayProducts([...products.filter((p) => p.category.toLowerCase() == filter)])
    } else {
      setDisplayProducts([...products])
    }
  }

  useEffect(() => {
    const productsList = localStorage.getItem("products")
    if (productsList) {
      setProducts(JSON.parse(productsList));
    }
  }, [])

  useEffect(() => {
    setDisplayProducts([...products])
  }, [products])

  return (
    <>
      <div className='bg-gray-200 h-max'>
        <Navbar />
        {/* <div className="w-full max-w-md mx-auto mt-4">
          <div className="relative flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute w-5 h-5 top-2.5 left-2.5 text-slate-600"
            >
              <path
                fillRule="evenodd"
                d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                clipRule="evenodd"
              />
            </svg>
            <input
              className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
              placeholder="Search Products..."
              onChange={handleSearch}
            />
          </div>
        </div> */}
        <div className="w-full max-w-md mx-auto mt-4">
          <div className="mt-2">
            <div className="flex items-center rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-gray-600 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 ">

              <input
                id="search"
                type="text"
                name="search"
                placeholder="Search Products..."
                onChange={handleSearch}
                className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6"
              />
              <div className="grid shrink-0 grid-cols-1 focus-within:relative">
                <select
                  id="currency"
                  name="currency"
                  aria-label="Currency"
                  className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-gray-700 py-1.5 pr-7 pl-3 text-base text-gray-400 *:bg-gray-800 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                  onChange={handleFilter}
                >
                  <option>All</option>
                  {
                    Array.from(new Set(products.map((product => product.category)))).map((a) =>
                      <option>{a}</option>
                    )
                  }
                </select>
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  data-slot="icon"
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-400 sm:size-4"
                >
                  <path
                    d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                    fillRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 md:grid-cols-2 mt-4 mx-8">
          {
            displayProducts.map((product) => {
              return <ProductListItem name={product.name} price={product.price} quantity={product.quantity} category={product.category} key={product.id} />
            })
          }
        </div>

        <div className='bg-gray-300 mt-8 py-4'>
          <h1 className='text-4xl mx-8 font-bold' >Inventory Stats</h1>
          <div className='grid md:grid-cols-3 gap-4 sm:grid-cols-1 mt-4 pb-4 mx-8'>
            <StatsCard title='Total Products' body={`${products.length}`} />
            <StatsCard title='Total Inventory' body={`${products.length > 0 ? products.reduce((acc, product) => acc + product.quantity, 0) : 0}`} />
            <StatsCard title='Total Inventory value' body={`${products.length > 0 ? products.reduce((acc, product) => acc + (product.quantity * product.price), 0) : 0}`} />
          </div>
        </div>

        <div className="max-w-sm mx-auto py-5">
          <h1 className='text-4xl font-bold'>Product Details</h1>
          <TextInput
            name="name"
            labelText="Name"
            value={newProduct.name}
            type="text"
            error={newProductError.name}
            onChange={handleValueChange}
          />
          <TextInput
            name="price"
            labelText="Price"
            value={newProduct.price}
            type="number"
            error={newProductError.price}
            onChange={handleValueChange}
          />
          <TextInput
            name="category"
            labelText="Category"
            value={newProduct.category}
            type="text"
            error={newProductError.category}
            onChange={handleValueChange}
          />
          <TextInput
            name="quantity"
            labelText="Quantity"
            value={newProduct.quantity}
            type="text"
            error={newProductError.quantity}
            onChange={handleValueChange}
          />
          <button
            type="submit"
            className="text-white bg-gray-800 box-border border border-transparent hover:bg-brand-strong shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none cursor-pointer rounded"
            onClick={handleSubmit}
          >
            Add Product
          </button>
        </div>
      </div>
    </>
  )
}

export default App
