import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const categorias = ['Tecnología', 'Oficina', 'Hogar', 'Alimentos', 'Otra']

  const [productos, setProductos] = useState(() => {
    const productosGuardados = localStorage.getItem('productos')

    if (productosGuardados !== null) {
      return JSON.parse(productosGuardados)
    }

    return [
      {
        id: 1,
        nombre: 'Monitor LG 24 pulgadas',
        precio: 185.50,
        categoria: 'Tecnología',
      },
      {
        id: 2,
        nombre: 'Cuaderno universitario',
        precio: 3.25,
        categoria: 'Oficina',
      },
      {
        id: 3,
        nombre: 'Lámpara de mesa',
        precio: 18.90,
        categoria: 'Hogar',
      },
    ]
  })

  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [categoria, setCategoria] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState('Todos')
  const [mensajeError, setMensajeError] = useState('')

  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productos))
  }, [productos])

  function guardarProducto(evento) {
    evento.preventDefault()

    if (nombre.trim() === '') {
      setMensajeError('Ingrese el nombre del producto.')
      return
    }

    if (precio === '' || isNaN(precio)) {
      setMensajeError('Ingrese un precio numérico válido.')
      return
    }

    if (Number(precio) <= 0) {
      setMensajeError('El precio debe ser mayor que cero.')
      return
    }

    if (categoria === '') {
      setMensajeError('Seleccione una categoría.')
      return
    }

    const nuevoProducto = {
      id: Date.now(),
      nombre: nombre.trim(),
      precio: Number(precio),
      categoria: categoria,
    }

    setProductos([...productos, nuevoProducto])
    setNombre('')
    setPrecio('')
    setCategoria('')
    setMensajeError('')
  }

  function eliminarProducto(id) {
    const confirmar = window.confirm('¿Está seguro de eliminar este producto?')

    if (confirmar) {
      const productosActualizados = productos.filter(
        (producto) => producto.id !== id,
      )
      setProductos(productosActualizados)
    }
  }

  const productosFiltrados = productos.filter((producto) => {
    if (filtroCategoria === 'Todos') {
      return true
    }

    return producto.categoria === filtroCategoria
  })

  const costoTotal = productos.reduce((total, producto) => {
    return total + producto.precio
  }, 0)

  return (
    <main className="contenedor">
      <h1>Sistema de Inventario</h1>
      <p className="descripcion">
        Registre, consulte y elimine los productos de la empresa.
      </p>

      <section className="seccion">
        <h2>Registrar producto</h2>

        <form onSubmit={guardarProducto}>
          <div className="campo">
            <label htmlFor="nombre">Nombre del producto</label>
            <input
              id="nombre"
              type="text"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              placeholder="Ejemplo: Teclado"
            />
          </div>

          <div className="campo">
            <label htmlFor="precio">Precio</label>
            <input
              id="precio"
              type="number"
              value={precio}
              onChange={(evento) => setPrecio(evento.target.value)}
              placeholder="Ejemplo: 25.50"
              step="0.01"
            />
          </div>

          <div className="campo">
            <label htmlFor="categoria">Categoría</label>
            <select
              id="categoria"
              value={categoria}
              onChange={(evento) => setCategoria(evento.target.value)}
            >
              <option value="">Seleccione una categoría</option>
              {categorias.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>

          {mensajeError !== '' && (
            <p className="mensaje-error">{mensajeError}</p>
          )}

          <button className="boton-guardar" type="submit">
            Guardar
          </button>
        </form>
      </section>

      <section className="seccion">
        <div className="encabezado-tabla">
          <h2>Productos registrados</h2>

          <div className="filtro">
            <label htmlFor="filtro">Filtrar por categoría</label>
            <select
              id="filtro"
              value={filtroCategoria}
              onChange={(evento) => setFiltroCategoria(evento.target.value)}
            >
              <option value="Todos">Todos</option>
              {categorias.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="tabla-contenedor">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {productosFiltrados.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.nombre}</td>
                  <td>$ {producto.precio.toFixed(2)}</td>
                  <td>{producto.categoria}</td>
                  <td>
                    <button
                      className="boton-eliminar"
                      type="button"
                      onClick={() => eliminarProducto(producto.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {productosFiltrados.length === 0 && (
            <p className="sin-productos">
              No existen productos en esta categoría.
            </p>
          )}
        </div>
      </section>

      <section className="total">
        <p>Costo total del inventario:</p>
        <strong>$ {costoTotal.toFixed(2)}</strong>
      </section>
    </main>
  )
}

export default App
