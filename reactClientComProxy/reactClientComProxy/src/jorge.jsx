import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function Jorge(props) {

    const list = props.lista.map( (i) =>
        // eslint-disable-next-line react/jsx-key
        <tr>
            <td>ID {i.id}</td>
            <td>{i.name}</td>
            <td> <button onClick={ ()=> props.callback(i.name) }>MudarNome</button></td>
        </tr>

    )
  return (
    <>
      <div>
         <h1>OLA A TODOS My new App function jorge </h1>

          {props.nome}

          <table>

            <tr>
                <th>
                    ID
                </th>
                <th>
                    nome
                </th>
            </tr>

              {list}
          </table>



      </div>

    </>
  )
}


function Jorge2() {


    return (
        <>
            <div>
                <h1>OLA A TODOS My new App function jorge 2</h1>

            </div>

        </>
    )
}

export { Jorge , Jorge2}

